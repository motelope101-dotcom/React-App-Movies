function FilterBar({ onSortChange }) {
  return (
    <div className="filter-bar">
      <label>Sort by:</label>
      <select onChange={(e) => onSortChange(e.target.value)}>
        <option value="year-desc">Year ↓</option>
        <option value="year-asc">Year ↑</option>
        <option value="title-asc">Title A–Z</option>
        <option value="title-desc">Title Z–A</option>
      </select>
    </div>
  );
}

export default FilterBar;
