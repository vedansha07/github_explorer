export const searchUsers = async (query) => {
  if (!query) return [];
  try {
    const headers = {};
    if (import.meta.env.VITE_GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`;
    }

    const response = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(query)}`, { headers });
    if (!response.ok) {
      if (response.status === 403) throw new Error('API rate limit exceeded. Please try again later.');
      throw new Error('Failed to fetch users.');
    }
    const data = await response.json();
    return data.items || [];
  } catch (error) {
    throw error;
  }
};

export const getUserRepos = async (username) => {
  if (!username) return [];
  try {
    const headers = {};
    if (import.meta.env.VITE_GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`;
    }

    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers });
    if (!response.ok) {
      if (response.status === 403) throw new Error('API rate limit exceeded. Please try again later.');
      throw new Error('Failed to fetch repositories.');
    }
    const data = await response.json();
    return data || [];
  } catch (error) {
    throw error;
  }
};
