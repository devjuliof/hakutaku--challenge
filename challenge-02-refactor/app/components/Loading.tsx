import React from 'react';
import './Loading.css';

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({
  message = "Carregando base de conhecimento..."
}) => {
  return (
    <div className="loading">
      <div className="loading-content">
        <div className="loading-spinner" />
        <div className="loading-message">{message}</div>
      </div>
    </div>
  );
};

export default Loading;