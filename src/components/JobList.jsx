import JobCard from "./JobCard";

function JobList({ jobs, page, pageSize, viewMode, isBookmarked, onToggleBookmark }) {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const currentPageJobs = jobs.slice(startIndex, endIndex);
  const currentPageIds = new Set(currentPageJobs.map((job) => job.id));
  const hiddenJobs = jobs.filter((job) => !currentPageIds.has(job.id));
  const orderedJobs = [...currentPageJobs, ...hiddenJobs];

  return (
    <section
      data-testid="job-list-container"
      data-view-mode={viewMode}
      className={`job-list-container ${viewMode === "grid" ? "grid-view" : "list-view"}`}
    >
      {orderedJobs.map((job) => {
        const isVisible = currentPageIds.has(job.id);

        return (
          <div key={job.id} hidden={!isVisible} aria-hidden={!isVisible}>
            <JobCard
              job={job}
              viewMode={viewMode}
              isBookmarked={isBookmarked(job.id)}
              onToggleBookmark={onToggleBookmark}
            />
          </div>
        );
      })}
    </section>
  );
}

export default JobList;
