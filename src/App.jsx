import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Controls from './components/Controls'
import RepoList from './components/RepoList'
import SearchBar from './components/SearchBar'
import UserList from './components/UserList'
import { searchUsers, fetchUserRepos } from './services/githubApi'
import { sortRepositories, filterRepositoriesByLanguage } from './utils/repositoryUtils'
import useBookmarks from './hooks/useBookmarks'
import useDebounce from './hooks/useDebounce'
import useTheme from './hooks/useTheme'

function App() {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [languageFilter, setLanguageFilter] = useState('all')
  const [sortBy, setSortBy] = useState('stars')
  const [userPage, setUserPage] = useState(1)
  const [totalUserCount, setTotalUserCount] = useState(0)
  const [isUsersLoading, setIsUsersLoading] = useState(false)
  const [isReposLoading, setIsReposLoading] = useState(false)
  const [usersError, setUsersError] = useState('')
  const [reposError, setReposError] = useState('')
  const debouncedQuery = useDebounce(query, 400)
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks()
  const { theme, toggleTheme } = useTheme()

  const usersPerPage = 10
  const maxUserPages = Math.max(1, Math.ceil(totalUserCount / usersPerPage))

  const languages = useMemo(() => {
    const values = repos
      .map((repo) => repo.language)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))
    return ['all', ...new Set(values)]
  }, [repos])

  const displayedRepos = useMemo(() => {
    const filtered = filterRepositoriesByLanguage(repos, languageFilter)
    return sortRepositories(filtered, sortBy)
  }, [repos, languageFilter, sortBy])

  const loadUsers = async (nextQuery, nextPage = 1) => {
    if (!nextQuery.trim()) {
      setUsers([])
      setUsersError('')
      setTotalUserCount(0)
      setUserPage(1)
      return
    }

    setIsUsersLoading(true)
    setUsersError('')

    try {
      const response = await searchUsers(nextQuery, nextPage, usersPerPage)
      setUsers(response.items)
      setTotalUserCount(Math.min(response.total_count, 1000))
      setUserPage(nextPage)
    } catch (error) {
      setUsers([])
      setTotalUserCount(0)
      setUsersError(error.message || 'Failed to load users.')
    } finally {
      setIsUsersLoading(false)
    }
  }

  const loadReposForUser = async (username) => {
    setSelectedUser(username)
    setRepos([])
    setReposError('')
    setLanguageFilter('all')
    setSortBy('stars')
    setIsReposLoading(true)

    try {
      const response = await fetchUserRepos(username)
      setRepos(response)
    } catch (error) {
      setReposError(error.message || 'Failed to load repositories.')
    } finally {
      setIsReposLoading(false)
    }
  }

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > maxUserPages) {
      return
    }
    loadUsers(debouncedQuery, nextPage)
  }

  const handleResetSearch = () => {
    setQuery('')
    setUsers([])
    setSelectedUser(null)
    setRepos([])
    setUsersError('')
    setReposError('')
    setTotalUserCount(0)
    setUserPage(1)
  }

  useEffect(() => {
    loadUsers(debouncedQuery, 1)
  }, [debouncedQuery])

  return (
    <main className={`app ${theme}`}>
      <header className="header">
        <div>
          <h1>GitHub Explorer</h1>
          <p>Search users and explore repositories with useful filters.</p>
        </div>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <SearchBar
        query={query}
        onChange={setQuery}
        onReset={handleResetSearch}
      />

      <section className="panel-grid">
        <div className="panel">
          <h2>Users</h2>
          <UserList
            users={users}
            loading={isUsersLoading}
            error={usersError}
            query={debouncedQuery}
            selectedUser={selectedUser}
            onSelectUser={loadReposForUser}
          />
          {users.length > 0 && (
            <div className="pagination">
              <button onClick={() => handlePageChange(userPage - 1)} disabled={userPage === 1}>
                Previous
              </button>
              <span>
                Page {userPage} of {maxUserPages}
              </span>
              <button onClick={() => handlePageChange(userPage + 1)} disabled={userPage >= maxUserPages}>
                Next
              </button>
            </div>
          )}
        </div>

        <div className="panel">
          <div className="repos-heading">
            <h2>Repositories</h2>
            {selectedUser && <span className="username-label">@{selectedUser}</span>}
          </div>

          <Controls
            sortBy={sortBy}
            onSortByChange={setSortBy}
            languageFilter={languageFilter}
            onLanguageFilterChange={setLanguageFilter}
            languages={languages}
          />

          <RepoList
            repos={displayedRepos}
            loading={isReposLoading}
            error={reposError}
            selectedUser={selectedUser}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
          />

          {bookmarks.length > 0 && (
            <section className="bookmarks">
              <h3>Bookmarked Repositories</h3>
              <ul>
                {bookmarks.map((repo) => (
                  <li key={repo.id}>
                    <a href={repo.html_url} target="_blank" rel="noreferrer">
                      {repo.full_name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
