function Controls({
  sortBy,
  onSortByChange,
  languageFilter,
  onLanguageFilterChange,
  languages,
}) {
  return (
    <section className="controls">
      <label>
        Sort
        <select value={sortBy} onChange={(event) => onSortByChange(event.target.value)}>
          <option value="stars">By stars</option>
          <option value="forks">By forks</option>
        </select>
      </label>

      <label>
        Language
        <select
          value={languageFilter}
          onChange={(event) => onLanguageFilterChange(event.target.value)}
        >
          {languages.map((language) => (
            <option key={language} value={language}>
              {language === 'all' ? 'All languages' : language}
            </option>
          ))}
        </select>
      </label>
    </section>
  )
}

export default Controls
