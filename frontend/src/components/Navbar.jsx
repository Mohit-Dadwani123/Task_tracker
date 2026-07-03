import React from 'react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-mark">✓</div>
        <div>
          <strong>Task Tracker</strong>
          <p className="muted">MERN Stack</p>
        </div>
      </div>
    </header>
  );
}
