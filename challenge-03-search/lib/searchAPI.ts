import mockData from './mockData.json'

export type SearchResult = {
	id: string
	title: string
	content: string
	category: 'documentation' | 'api' | 'wiki' | 'slack' | 'email'
	source: string
	score: number
	snippet: string
	timestamp: string
	author?: string
}

const mockResults: SearchResult[] = mockData as SearchResult[]

function normalizeText(text: string): string {
	return text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.trim()
}

function levenshteinDistance(str1: string, str2: string): number {
	const matrix: number[][] = []

	for (let i = 0; i <= str2.length; i++) {
		matrix[i] = [i]
	}

	for (let j = 0; j <= str1.length; j++) {
		matrix[0][j] = j
	}

	for (let i = 1; i <= str2.length; i++) {
		for (let j = 1; j <= str1.length; j++) {
			if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
				matrix[i][j] = matrix[i - 1][j - 1]
			} else {
				matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
			}
		}
	}

	return matrix[str2.length][str1.length]
}

function isFuzzyMatch(word1: string, word2: string): boolean {
	if (word1.length < 3 || word2.length < 3) {
		return word1 === word2
	}

	const distance = levenshteinDistance(word1, word2)
	const maxDistance = Math.floor(Math.max(word1.length, word2.length) * 0.25)

	return distance <= maxDistance
}

function calculateTermFrequency(text: string, searchTerm: string): number {
	const normalizedText = normalizeText(text)
	const normalizedTerm = normalizeText(searchTerm)

	const exactMatches = (normalizedText.match(new RegExp(normalizedTerm, 'g')) || []).length
	if (exactMatches > 0) {
		return exactMatches
	}

	if (normalizedTerm.length >= 3) {
		const words = normalizedText.split(/\s+/)
		const fuzzyMatches = words.filter((word) => isFuzzyMatch(word, normalizedTerm)).length

		if (fuzzyMatches > 0) {
			return fuzzyMatches * 0.6
		}
	}

	return 0
}

function calculateRelevanceScore(result: SearchResult, query: string, totalDocs: number): number {
	const normalizedQuery = normalizeText(query)
	const terms = normalizedQuery.split(/\s+/).filter((term) => term.length > 0)
	let totalScore = 0

	for (const term of terms) {
		const titleFreq = calculateTermFrequency(result.title, term)
		const contentFreq = calculateTermFrequency(result.content, term)
		const snippetFreq = calculateTermFrequency(result.snippet, term)
		const categoryFreq = calculateTermFrequency(result.category, term)
		const authorFreq = result.author ? calculateTermFrequency(result.author, term) : 0
		const sourceFreq = calculateTermFrequency(result.source, term)

		const weightedFreq = titleFreq * 3.0 + contentFreq * 1.0 + snippetFreq * 1.5 + categoryFreq * 2.0 + authorFreq * 1.2 + sourceFreq * 1.1

		if (weightedFreq > 0) {
			const tf = Math.log(1 + weightedFreq)

			const docsWithTerm = mockResults.filter((doc) => {
				const docText = normalizeText(doc.title + ' ' + doc.content + ' ' + doc.snippet)
				return docText.includes(normalizeText(term))
			}).length

			const idf = Math.log(totalDocs / (docsWithTerm + 1))

			totalScore += tf * idf
		}
	}

	const overallTitleFreq = calculateTermFrequency(result.title, normalizedQuery)
	const overallContentFreq = calculateTermFrequency(result.content, normalizedQuery)
	const overallSnippetFreq = calculateTermFrequency(result.snippet, normalizedQuery)
	const overallCategoryFreq = calculateTermFrequency(result.category, normalizedQuery)

	const fieldsWithMatches = [overallTitleFreq > 0, overallContentFreq > 0, overallSnippetFreq > 0, overallCategoryFreq > 0].filter(Boolean).length

	if (fieldsWithMatches > 1) {
		totalScore *= 1 + fieldsWithMatches * 0.1
	}

	const normalizedScore = Math.min(totalScore / 8, 1)
	return normalizedScore > 0 ? Math.max(normalizedScore, 0.01) : 0
}

export async function searchKnowledge(query: string, limit = 10): Promise<SearchResult[]> {
	if (!query.trim()) {
		return []
	}

	const results: SearchResult[] = []
	const totalDocs = mockResults.length

	for (const result of mockResults) {
		const score = calculateRelevanceScore(result, query, totalDocs)

		if (score > 0) {
			const enhancedResult: SearchResult = {
				...result,
				score,
			}

			results.push(enhancedResult)
		}
	}

	const sortedResults = results.sort((a, b) => b.score - a.score).slice(0, limit)

	return sortedResults
}
