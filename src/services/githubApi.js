const BASE_URL = 'https://api.github.com'

const handleResponse = async (response) => {
  if (response.ok) {
    return response.json()
  }

  if (response.status === 403) {
    throw new Error('API rate limit reached. Please try again later.')
  }

  throw new Error('GitHub request failed. Please retry.')
}

export const searchUsers = async (query, page = 1, perPage = 10) => {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(perPage),
  })

  const response = await fetch(`${BASE_URL}/search/users?${params.toString()}`)
  return handleResponse(response)
}

export const fetchUserRepos = async (username) => {
  const params = new URLSearchParams({
    per_page: '100',
  })
  const response = await fetch(`${BASE_URL}/users/${username}/repos?${params.toString()}`)
  return handleResponse(response)
}
