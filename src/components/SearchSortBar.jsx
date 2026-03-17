function SearchSortBar({ searchInput, onSearchChange, sortBy, onSortChange, resultCount }) {
  return (
    <section className="search-sort-bar" aria-label="Search and sorting controls">
      <label className="search-field" htmlFor="search-input">
        <span>Search jobs</span>
        <input
          id="search-input"
          data-testid="search-input"
          type="text"
          placeholder="Search by title or company..."
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search for jobs by title or company name"
        />
      </label>

      <div className="sort-section">
        <label htmlFor="sort-select">Sort by</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          aria-label="Sort jobs by different criteria"
        >
          <option value="postedDate">Newest First</option>
          <option value="relevance">Relevance</option>
          <option value="salaryAsc">Salary Low to High</option>
          <option value="salaryDesc">Salary High to Low</option>
        </select>
        <button
          type="button"
          data-testid="sort-salary-desc"
          title="Sort by salary in descending order"
          onClick={() => onSortChange("salaryDesc")}
        >
          ↓ High Salary
        </button>
      </div>

      <p className="result-count">{resultCount} job{resultCount !== 1 ? 's' : ''}</p>
    </section>
  );
}

export default SearchSortBar;
