import React from 'react';
import '../styles/Card.css';

interface CardProps {
  title: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  createdAt: string;
  getCategoryColor: (category: string) => string;
  formatDate: (dateString: string) => string;
}

const Card: React.FC<CardProps> = ({
  title,
  content,
  category,
  tags,
  author,
  createdAt,
  getCategoryColor,
  formatDate,
}) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{title}</h3>
        <span
          className="card-category"
          style={{ backgroundColor: getCategoryColor(category) }}
        >
          {category.toUpperCase()}
        </span>
      </div>
      <p>{content}</p>
      <div className="card-tags">
        {tags.map((tag) => (
          <span key={tag} className="card-tag">
            #{tag}
          </span>
        ))}
      </div>
      <div className="card-footer">
        <span>Por: {author}</span>
        <span>{formatDate(createdAt)}</span>
      </div>
    </div>
  );
};

export default Card;
