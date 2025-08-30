import React from 'react';
import Filters from './Filters';
import Tags from './Tags';
import '../styles/FiltersAndTags.css';

interface FiltersAndTagsProps {
  searchTerm: string;
  selectedCategory: string;
  sortBy: string;
  selectedTags: string[];
  tags: string[];
  onSearch: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
  onTagToggle: (tag: string) => void;
}

const FiltersAndTags: React.FC<FiltersAndTagsProps> = ({
  searchTerm,
  selectedCategory,
  sortBy,
  selectedTags,
  tags,
  onSearch,
  onCategoryChange,
  onSortChange,
  onTagToggle,
}) => {
  return (
    <div className="filters-and-tags">
      <Filters
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        sortBy={sortBy}
        onSearch={onSearch}
        onCategoryChange={onCategoryChange}
        onSortChange={onSortChange}
      />
      <Tags tags={tags} selectedTags={selectedTags} onTagToggle={onTagToggle} />
    </div>
  );
};

export default FiltersAndTags;
