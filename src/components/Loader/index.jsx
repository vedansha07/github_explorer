import React from 'react';
import './style.css';

export function Loader() {
  return (
    <div className="loader-container">
      <div className="skeleton title"></div>
      <div className="skeleton line"></div>
      <div className="skeleton line short"></div>
    </div>
  );
}
