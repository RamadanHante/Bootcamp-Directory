function SearchBar({ search, setSearch }) {
  return (
    <div className="search-section">
      <div className="search-box">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search by student name or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            className="clear-button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
      <span className="search-hint">
        Search our student community
      </span>
    </div>
  );
}
export default SearchBar;