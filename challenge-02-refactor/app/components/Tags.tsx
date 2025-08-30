import React from 'react';
import '../styles/Tags.css';

interface TagsProps {
  tags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
}

const Tags: React.FC<TagsProps> = ({ tags, selectedTags, onTagToggle }) => {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagToggle(tag)}
          className={selectedTags.includes(tag) ? 'tag-selected' : 'tag'}
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default Tags;
