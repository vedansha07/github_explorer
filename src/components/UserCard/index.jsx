import React from 'react';
import './style.css';

export function UserCard({ user, onClick, isSelected }) {
  return (
    <div 
      className={`user-chip ${isSelected ? 'selected' : ''}`} 
      onClick={() => onClick(user.login)}
    >
      <img src={user.avatar_url} alt={`${user.login} avatar`} className="user-chip-avatar" />
      <span className="text-label-sm user-chip-name">{user.login}</span>
    </div>
  );
}
