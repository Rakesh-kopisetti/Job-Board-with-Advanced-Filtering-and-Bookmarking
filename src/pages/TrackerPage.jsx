import JobCard from "../components/JobCard";
import useBookmarks from "../hooks/useBookmarks";
import useJobsData from "../hooks/useJobsData";

function TrackerPage() {
  const { jobs, isLoading, isError, error } = useJobsData();
  const { bookmarkedJobIds, isBookmarked, toggleBookmark } = useBookmarks();

  if (isLoading) {
    return <p className="status-message">Loading bookmarked jobs...</p>;
  }

  if (isError) {
    return <p className="status-message">Unable to load jobs: {error.message}</p>;
  }

  const bookmarkedJobs = jobs.filter((job) => bookmarkedJobIds.includes(job.id));

  return (
    <section className="tracker-page">
      <header className="tracker-header">
        <h2>Application Tracker</h2>
        <p>{bookmarkedJobs.length} bookmarked jobs</p>
      </header>

      {bookmarkedJobs.length === 0 ? (
        <p className="status-message">
          No jobs bookmarked yet. Go back to the Jobs page and save roles to track.
        </p>
      ) : (
        <div
          data-testid="job-list-container"
          data-view-mode="grid"
          className="job-list-container grid-view"
        >
          {bookmarkedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              viewMode="grid"
              isBookmarked={isBookmarked(job.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TrackerPage;
