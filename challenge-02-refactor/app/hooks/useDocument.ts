import { useState, useEffect } from 'react'
import { Document } from '../types/document'
import { mockDocuments } from '../mocks/mockDocuments'

export const useDocuments = () => {
	const [documents, setDocuments] = useState<Document[]>([])
	const [loading, setLoading] = useState(false)

	const fetchDocuments = async () => {
		setLoading(true)

		await new Promise((resolve) => setTimeout(resolve, 1000))
		setDocuments(mockDocuments)
		setLoading(false)
	}

	useEffect(() => {
		fetchDocuments()
	}, [])

	return {
		documents,
		loading,
		refetch: fetchDocuments,
	}
}
