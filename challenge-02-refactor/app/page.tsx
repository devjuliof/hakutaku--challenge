'use client'

import React from 'react'
import Header from './components/Header'
import FiltersAndTags from './components/FiltersAndTags'
import Card from './components/Card'
import { useDocuments } from './hooks/useDocument'
import { useFilters } from './hooks/useFilter'
import { formatDate, getAllTags, getCategoryColor as utilsGetCategoryColor } from './utils'
import './styles/KnowledgeBase.css'
import Loading from './components/Loading'

export default function KnowledgeBase() {
	const { documents, loading } = useDocuments()
	const {
		filteredDocuments: filteredDocs,
		searchTerm,
		selectedCategory,
		selectedTags,
		sortBy,
		setSearchTerm,
		setSelectedCategory,
		setSortBy,
		handleTagToggle,
	} = useFilters(documents)

	if (loading) {
		return <Loading />
	}

	return (
		<div
			style={{
				padding: '20px',
				fontFamily: 'Arial, sans-serif',
				maxWidth: '1200px',
				margin: '0 auto',
			}}
		>
			<Header />
			<FiltersAndTags
				searchTerm={searchTerm}
				selectedCategory={selectedCategory}
				sortBy={sortBy}
				selectedTags={selectedTags}
				tags={getAllTags(documents)}
				onSearch={setSearchTerm}
				onCategoryChange={setSelectedCategory}
				onSortChange={(sort) => setSortBy(sort as any)}
				onTagToggle={handleTagToggle}
			/>
			<div className="documents-grid">
				{filteredDocs.map((doc) => (
					<Card
						key={doc.id}
						title={doc.title}
						content={doc.content}
						category={doc.category}
						tags={doc.tags}
						author={doc.author}
						createdAt={doc.createdAt}
						getCategoryColor={(category) => utilsGetCategoryColor(category as any)}
						formatDate={formatDate}
					/>
				))}
			</div>
		</div>
	)
}
