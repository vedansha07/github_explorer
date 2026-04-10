import { useState, useEffect } from 'react';

export function useBookmarks(key = 'github_explorer_bookmarks') {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  const toggleBookmark = (repo) => {
    setBookmarks(prevBookmarks => {
      const isBookmarked = prevBookmarks.some(bk => bk.id === repo.id);
      if (isBookmarked) {
        return prevBookmarks.filter(bk => bk.id !== repo.id);
      } else {
        return [...prevBookmarks, repo];
      }
    });
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Failed to save bookmarks', error);
    }
  }, [bookmarks, key]);

  return { bookmarks, toggleBookmark };
}
