function UserList({ users, loading, error, query, selectedUser, onSelectUser }) {
  if (loading) {
    return <p className="state-message">Loading users...</p>
  }

  if (error) {
    return <p className="state-message error">{error}</p>
  }

  if (!query.trim()) {
    return <p className="state-message">Start typing to search GitHub users.</p>
  }

  if (users.length === 0) {
    return <p className="state-message">No users found.</p>
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id}>
          <button
            className={`user-item ${selectedUser === user.login ? 'active' : ''}`}
            onClick={() => onSelectUser(user.login)}
          >
            <img src={user.avatar_url} alt={`${user.login} avatar`} />
            <span>{user.login}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default UserList
