import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { RepoCard } from '../RepoCard';
import './style.css';

export function RepoList({ repos, bookmarks, toggleBookmark }) {
  const [languageFilter, setLanguageFilter] = useState('');
  const [sortBy, setSortBy] = useState('stars');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const observer = useRef();
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [repos, languageFilter, sortBy]);

  const lastElementRef = useCallback((node) => {
    if (observer.current) observer.current.disconnect();
    
    // Calculate total pages lazily for the observer
    const currentTotalPages = Math.ceil(repos.length / ITEMS_PER_PAGE);

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && currentPage < currentTotalPages && !isFetchingMore) {
        setIsFetchingMore(true);
        setTimeout(() => {
          setCurrentPage((prev) => prev + 1);
          setIsFetchingMore(false);
        }, 500); // 500ms artificial loading delay for UX
      }
    });
    if (node) observer.current.observe(node);
  }, [currentPage, isFetchingMore, repos.length]);

  const languages = useMemo(() => {
    const langs = new Set();
    repos.forEach(repo => {
      if (repo.language) langs.add(repo.language);
    });
    return Array.from(langs).sort();
  }, [repos]);

  const sortedAndFilteredRepos = useMemo(() => {
    let result = [...repos];

    if (languageFilter && languageFilter !== 'All') {
      result = result.filter(repo => repo.language === languageFilter);
    }

    result.sort((a, b) => {
      if (sortBy === 'stars') {
        return b.stargazers_count - a.stargazers_count;
      }
      if (sortBy === 'forks') {
        return b.forks_count - a.forks_count;
      }
      if (sortBy === 'updated') {
        return new Date(b.updated_at) - new Date(a.updated_at);
      }
      return 0;
    });

    return result;
  }, [repos, languageFilter, sortBy]);

  const totalPages = Math.ceil(sortedAndFilteredRepos.length / ITEMS_PER_PAGE);
  const currentRepos = sortedAndFilteredRepos.slice(0, currentPage * ITEMS_PER_PAGE);

  if (repos.length === 0) {
    return <div className="text-body-md text-center mt-12">No repositories found.</div>;
  }

  return (
    <div className="repo-list-wrapper">
      <div className="repo-controls-bar">
        <div className="repo-controls-group">
          <div className="select-wrapper">
            <select 
              className="custom-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="stars">Sort by: Stars</option>
              <option value="updated">Sort by: Updated</option>
              <option value="forks">Sort by: Forks</option>
            </select>
            <span className="material-symbols-outlined select-icon">expand_more</span>
          </div>

          <div className="select-wrapper">
            <select 
              className="custom-select" 
              value={languageFilter} 
              onChange={(e) => setLanguageFilter(e.target.value)}
            >
              <option value="All">Language: All</option>
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
            <span className="material-symbols-outlined select-icon">expand_more</span>
          </div>
        </div>
      </div>

      <div className="repo-grid">
        {currentRepos.map((repo, index) => {
          const isBookmarked = bookmarks.some(b => b.id === repo.id);
          const isLastElement = index === currentRepos.length - 1;
          
          return (
            <div ref={isLastElement && currentPage < totalPages ? lastElementRef : null} key={repo.id}>
              <RepoCard 
                repo={repo} 
                isBookmarked={isBookmarked} 
                onToggleBookmark={toggleBookmark} 
              />
            </div>
          );
        })}
      </div>

      {isFetchingMore && (
        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
          <div className="loader" style={{ width: '24px', height: '24px', borderWidth: '3px' }}></div>
        </div>
      )}
    </div>
  );
}
