import React from 'react';
import '../styles/Filters.css';

interface FiltersProps {
  searchTerm: string;
  selectedCategory: string;
  sortBy: string;
  onSearch: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
}

const Filters: React.FC<FiltersProps> = ({
  searchTerm,
  selectedCategory,
  sortBy,
  onSearch,
  onCategoryChange,
  onSortChange,
}) => {
  return (
    <div className="filters">
      <div className="filter-item">
        <label>Buscar:</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Digite para buscar..."
        />
      </div>

      <div className="filter-item">
        <label>Categoria:</label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Todas</option>
          <option value="docs">Documentação</option>
          <option value="wiki">Wiki</option>
          <option value="api">API</option>
        </select>
      </div>

      <div className="filter-item">
        <label>Ordenar por:</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="title">Título</option>
          <option value="date">Data</option>
          <option value="author">Autor</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
