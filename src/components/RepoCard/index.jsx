import React from 'react';
import './style.css';

export function RepoCard({ repo, isBookmarked, onToggleBookmark }) {
  return (
    <div className="repo-card soft-shadow">
      <button 
        className="repo-bookmark-btn"
        onClick={() => onToggleBookmark(repo)}
        aria-label="Toggle Bookmark"
      >
        <span 
          className="material-symbols-outlined" 
          style={isBookmarked ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          bookmark
        </span>
      </button>

      <a 
        href={repo.html_url} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="repo-title"
      >
        {repo.name}
      </a>

      <p className="text-body-md repo-desc">
        {repo.description || 'No description provided.'}
      </p>

      <div className="repo-stats-row">
        {repo.language && (
          <div className="repo-stat-item">
             <span className="lang-dot"></span>
             {repo.language}
          </div>
        )}
        <div className="repo-stat-item">
          <span className="material-symbols-outlined stat-icon">grade</span>
          {repo.stargazers_count > 1000 ? (repo.stargazers_count/1000).toFixed(1) + 'k' : repo.stargazers_count}
        </div>
        <div className="repo-stat-item">
          <span className="material-symbols-outlined stat-icon">fork_right</span>
          {repo.forks_count}
        </div>
      </div>
    </div>
  );
}
