import React from 'react';

function Sidebar({ filters, onFilterChange }) {
  const categories = [
    "Chapter 1",
    "Chapter 2",
    "Chapter 3",
    "Chapter 4",
    "Chapter 5",
    "Chapter 6"
  ];

  const difficulties = ["সহজ", "মধ্যম", "কঠিন"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-title">🔍 ফিল্টার করুন</div>

      <div className="filter-group">
        <label className="filter-label">Keyword Search</label>
        <input
          type="text"
          name="search"
          className="search-input"
          placeholder="টপিক বা প্রশ্ন খুঁজুন..."
          value={filters.search}
          onChange={handleInputChange}
        />
      </div>

      <div className="filter-group">
        <label className="filter-label">Chapter</label>
        <select
          name="category"
          className="select-input"
          value={filters.category}
          onChange={handleInputChange}
        >
          <option value="">সকল অধ্যায়</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Difficulty</label>
        <select
          name="difficulty"
          className="select-input"
          value={filters.difficulty}
          onChange={handleInputChange}
        >
          <option value="">সকল স্তর</option>
          {difficulties.map(diff => (
            <option key={diff} value={diff}>{diff}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Exam Year</label>
        <select
          name="year"
          className="select-input"
          value={filters.year}
          onChange={handleInputChange}
        >
          <option value="">সকল সাল</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>
      </div>
    </aside>
  );
}

export default Sidebar;
