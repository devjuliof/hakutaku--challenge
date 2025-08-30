import { useState, useMemo } from 'react'
import { Document } from '../types/document'
import { SortOption } from '../types/filterTypes'

export const useFilters = (documents: Document[]) => {
	const [searchTerm, setSearchTerm] = useState('')
	const [selectedCategory, setSelectedCategory] = useState<string>('all')
	const [selectedTags, setSelectedTags] = useState<string[]>([])
	const [sortBy, setSortBy] = useState<SortOption>('title')

	const filteredDocuments = useMemo(() => {
		let filtered = [...documents]

		if (searchTerm.trim()) {
			const term = searchTerm.toLowerCase()
			filtered = filtered.filter(
				(doc) =>
					doc.title.toLowerCase().includes(term) ||
					doc.content.toLowerCase().includes(term) ||
					doc.author.toLowerCase().includes(term) ||
					doc.tags.some((tag) => tag.toLowerCase().includes(term)),
			)
		}

		if (selectedCategory !== 'all') {
			filtered = filtered.filter((doc) => doc.category === selectedCategory)
		}

		if (selectedTags.length > 0) {
			filtered = filtered.filter((doc) => selectedTags.some((tag) => doc.tags.includes(tag)))
		}

		filtered.sort((a, b) => {
			switch (sortBy) {
				case 'title':
					return a.title.localeCompare(b.title)
				case 'date':
					return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
				case 'author':
					return a.author.localeCompare(b.author)
				default:
					return 0
			}
		})

		return filtered
	}, [documents, searchTerm, selectedCategory, selectedTags, sortBy])

	const allTags = useMemo(() => {
		const tags = documents.flatMap((doc) => doc.tags)
		return [...new Set(tags)]
	}, [documents])

	const handleTagToggle = (tag: string) => {
		setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
	}

	const clearFilters = () => {
		setSearchTerm('')
		setSelectedCategory('all')
		setSelectedTags([])
		setSortBy('title')
	}

	return {
		searchTerm,
		selectedCategory,
		selectedTags,
		sortBy,
		filteredDocuments,
		allTags,

		setSearchTerm,
		setSelectedCategory,
		setSortBy,
		handleTagToggle,
		clearFilters,

		hasActiveFilters: searchTerm || selectedCategory !== 'all' || selectedTags.length > 0,
	}
}
