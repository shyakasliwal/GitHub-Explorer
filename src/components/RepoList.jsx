function RepoList({
  repos,
  loading,
  error,
  selectedUser,
  isBookmarked,
  onToggleBookmark,
}) {
  if (!selectedUser) {
    return <p className="state-message">Select a user to view repositories.</p>
  }

  if (loading) {
    return <p className="state-message">Loading repositories...</p>
  }

  if (error) {
    return <p className="state-message error">{error}</p>
  }

  if (repos.length === 0) {
    return <p className="state-message">No repositories to display.</p>
  }

  return (
    <ul className="repo-list">
      {repos.map((repo) => (
        <li className="repo-card" key={repo.id}>
          <div className="repo-main">
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
            <p>{repo.description || 'No description available.'}</p>
          </div>
          <div className="repo-meta">
            <span>Stars: {repo.stargazers_count}</span>
            <span>Forks: {repo.forks_count}</span>
            <span>Language: {repo.language || 'Unknown'}</span>
            <button onClick={() => onToggleBookmark(repo)}>
              {isBookmarked(repo.id) ? 'Bookmarked' : 'Bookmark'}
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default RepoList
