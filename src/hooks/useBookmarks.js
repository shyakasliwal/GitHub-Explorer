import { useEffect, useState } from 'react'

const STORAGE_KEY = 'github-explorer-bookmarks'

const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  }, [bookmarks])

  const toggleBookmark = (repo) => {
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.id === repo.id)
      if (exists) {
        return prev.filter((item) => item.id !== repo.id)
      }
      return [
        ...prev,
        {
          id: repo.id,
          full_name: repo.full_name,
          html_url: repo.html_url,
        },
      ]
    })
  }

  const isBookmarked = (repoId) => bookmarks.some((repo) => repo.id === repoId)

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  }
}

export default useBookmarks
