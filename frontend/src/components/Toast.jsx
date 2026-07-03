import React from 'react';

export default function Toast({ open, type, message }) {
  if (!open) return null;
  return (
    <div className={`toast ${type}`}>
      {message}
    </div>
  );
}
