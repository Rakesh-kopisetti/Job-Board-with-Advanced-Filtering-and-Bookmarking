function formatSalary(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function JobCard({ job, viewMode, isBookmarked, onToggleBookmark }) {
  return (
    <article
      data-testid={`job-card-${job.id}`}
      className={`job-card ${viewMode === "list" ? "job-card-list" : "job-card-grid"}`}
    >
      <header className="job-card-header">
        <div>
          <h3>{job.title}</h3>
          <p className="company-name">{job.companyName}</p>
        </div>
        <button
          type="button"
          className="bookmark-btn"
          data-testid={`bookmark-btn-${job.id}`}
          data-bookmarked={isBookmarked ? "true" : "false"}
          aria-label={isBookmarked ? "Remove bookmark" : "Bookmark job"}
          onClick={() => onToggleBookmark(job.id)}
        >
          {isBookmarked ? "★" : "☆"}
        </button>
      </header>

      <div className="meta-row">
        <span>{job.location}</span>
        <span>{job.jobType}</span>
        <span>{job.experienceLevel}</span>
      </div>

      <p data-testid="job-salary" className="salary-text">
        {formatSalary(job.salary)}
      </p>

      <ul className="skills-list" aria-label="Job skills">
        {job.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

export default JobCard;
