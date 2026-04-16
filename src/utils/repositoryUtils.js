export const sortRepositories = (repos, sortBy) => {
  const copied = [...repos]

  if (sortBy === 'forks') {
    return copied.sort((a, b) => b.forks_count - a.forks_count)
  }

  return copied.sort((a, b) => b.stargazers_count - a.stargazers_count)
}

export const filterRepositoriesByLanguage = (repos, language) => {
  if (language === 'all') {
    return repos
  }
  return repos.filter((repo) => repo.language === language)
}
