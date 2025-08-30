export type SortOption = 'title' | 'date' | 'author'

export interface FilterOptions {
	searchTerm: string
	selectedCategory: string
	selectedTags: string[]
	sortBy: SortOption
}

export interface FilterActions {
	onSearch: (value: string) => void
	onCategoryChange: (category: string) => void
	onSortChange: (sort: SortOption) => void
	onTagToggle: (tag: string) => void
	onClearFilters: () => void
}
