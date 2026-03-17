import { useCallback, useEffect, useState } from "react";

const BOOKMARKS_KEY = "bookmarkedJobs";

function parseBookmarks(rawValue) {
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((item) => Number(item)).filter((id) => Number.isFinite(id));
  } catch {
    return [];
  }
}

export default function useBookmarks() {
  const [bookmarkedJobIds, setBookmarkedJobIds] = useState(() =>
    parseBookmarks(window.localStorage.getItem(BOOKMARKS_KEY))
  );

  useEffect(() => {
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedJobIds));
  }, [bookmarkedJobIds]);

  const isBookmarked = useCallback(
    (jobId) => bookmarkedJobIds.includes(jobId),
    [bookmarkedJobIds]
  );

  const toggleBookmark = useCallback((jobId) => {
    setBookmarkedJobIds((prevIds) =>
      prevIds.includes(jobId)
        ? prevIds.filter((id) => id !== jobId)
        : [...prevIds, jobId]
    );
  }, []);

  return {
    bookmarkedJobIds,
    isBookmarked,
    toggleBookmark
  };
}
