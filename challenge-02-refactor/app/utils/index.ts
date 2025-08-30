import { DocumentCategory } from '../types/document'
import { Document } from '../types/document'

export const formatDate = (dateString: string): string => {
	const date = new Date(dateString)
	return date.toLocaleDateString('pt-BR', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
	})
}

export const getCategoryColor = (category: DocumentCategory): string => {
	const colors = {
		docs: '#4CAF50',
		wiki: '#2196F3',
		api: '#FF9800',
	}

	return colors[category] || '#666'
}

export const getCategoryLabel = (category: string): string => {
	const labels = {
		all: 'Todas',
		docs: 'Documentação',
		wiki: 'Wiki',
		api: 'API',
	}

	return labels[category as keyof typeof labels] || category
}

export const getAllTags = (documents: Document[]) => {
	const allTags = documents.flatMap((doc) => doc.tags)
	return [...new Set(allTags)]
}
