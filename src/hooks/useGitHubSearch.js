import { useState, useEffect } from 'react';
import { searchUsers, getUserRepos } from '../utils/api';
import { useDebounce } from './useDebounce';

export function useGitHubSearch() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);

  const [users, setUsers] = useState([]);
  const [isUsersLoading, setIsUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState(null);

  const [selectedUsername, setSelectedUsername] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isReposLoading, setIsReposLoading] = useState(false);
  const [reposError, setReposError] = useState(null);

  useEffect(() => {
    // Instantly clear everything if the search bar is physically empty
    if (!query.trim()) {
      setUsers([]);
      setSelectedUsername(null);
      setRepos([]);
      setUsersError(null);
      setReposError(null);
    }
  }, [query]);

  useEffect(() => {
    // If the debounced value is empty, don't execute a search API call
    if (!debouncedQuery.trim()) {
      return;
    }

    const fetchUsers = async () => {
      setIsUsersLoading(true);
      setUsersError(null);
      try {
        const results = await searchUsers(debouncedQuery);
        setUsers(results);
      } catch (err) {
        setUsersError(err.message);
      } finally {
        setIsUsersLoading(false);
      }
    };

    fetchUsers();
  }, [debouncedQuery]);

  useEffect(() => {
    if (!selectedUsername) {
      setRepos([]);
      setReposError(null);
      return;
    }

    const fetchRepos = async () => {
      setIsReposLoading(true);
      setReposError(null);
      try {
        const results = await getUserRepos(selectedUsername);
        setRepos(results);
      } catch (err) {
        setReposError(err.message);
      } finally {
        setIsReposLoading(false);
      }
    };

    fetchRepos();
  }, [selectedUsername]);

  return {
    query,
    setQuery,
    users,
    isUsersLoading,
    usersError,
    selectedUsername,
    setSelectedUsername,
    repos,
    isReposLoading,
    reposError,
  };
}
