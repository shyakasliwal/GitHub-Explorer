function SearchBar({ query, onChange, onReset }) {
  return (
    <section className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search GitHub users (e.g. torvalds)"
        aria-label="Search users"
      />
      <button onClick={onReset} disabled={!query}>
        Clear
      </button>
    </section>
  )
}

export default SearchBar
