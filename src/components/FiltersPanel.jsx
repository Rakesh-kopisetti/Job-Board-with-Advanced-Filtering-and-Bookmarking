import Select from "react-select";
import ReactSlider from "react-slider";

function formatSalary(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function FiltersPanel({
  jobTypes,
  experienceLevels,
  skills,
  filters,
  activeFilterCount,
  salaryBounds,
  onSetFilter,
  onClearFilters
}) {
  const skillOptions = skills.map((skill) => ({ value: skill, label: skill }));
  const selectedSkillOptions = filters.skills.map((skill) => ({
    value: skill,
    label: skill
  }));

  return (
    <aside className="filters-panel" aria-label="Filter jobs">
      <div className="filters-header">
        <h3>
          Filters {activeFilterCount > 0 && <span className="filter-badge">{activeFilterCount}</span>}
        </h3>
        {activeFilterCount > 0 && (
          <button
            type="button"
            data-testid="clear-filters-btn"
            aria-label={`Clear ${activeFilterCount} active filter${activeFilterCount !== 1 ? 's' : ''}`}
            onClick={onClearFilters}
            title="Reset all filters to default"
          >
            Clear All
          </button>
        )}
      </div>

      <fieldset>
        <legend>Job Type</legend>
        <label>
          <input
            type="radio"
            name="job-type"
            checked={!filters.jobType}
            onChange={() => onSetFilter("jobType", "")}
            aria-label="Show all job types"
          />
          <span>All Types</span>
        </label>
        {jobTypes.map((jobType) => (
          <label key={jobType}>
            <input
              type="radio"
              name="job-type"
              data-testid={`filter-job-type-${jobType.toLowerCase()}`}
              checked={filters.jobType === jobType}
              onChange={() => onSetFilter("jobType", jobType)}
              aria-label={`Filter by ${jobType} jobs`}
            />
            <span>{jobType}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Experience Level</legend>
        <label>
          <input
            type="radio"
            name="experience-level"
            checked={!filters.experienceLevel}
            onChange={() => onSetFilter("experienceLevel", "")}
            aria-label="Show all experience levels"
          />
          <span>All Levels</span>
        </label>
        {experienceLevels.map((level) => (
          <label key={level}>
            <input
              type="radio"
              name="experience-level"
              checked={filters.experienceLevel === level}
              onChange={() => onSetFilter("experienceLevel", level)}
              aria-label={`Filter by ${level} positions`}
            />
            <span>{level}</span>
          </label>
        ))}
      </fieldset>

      <section>
        <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "0.95rem" }}>Skills</h4>
        <div data-testid="filter-skills">
          <Select
            isMulti
            isClearable
            inputId="skills-filter"
            classNamePrefix="skills-select"
            options={skillOptions}
            value={selectedSkillOptions}
            onChange={(nextSelection) =>
              onSetFilter(
                "skills",
                (nextSelection || []).map((option) => option.value)
              )
            }
            placeholder="Select skills..."
            noOptionsMessage={() => "No skills available"}
            aria-label="Filter jobs by required skills"
          />
        </div>
        {selectedSkillOptions.length > 0 && (
          <p style={{ fontSize: "0.8rem", marginTop: "0.5rem", color: "var(--text-tertiary)" }}>
            Showing jobs with all {selectedSkillOptions.length} selected skill{selectedSkillOptions.length !== 1 ? 's' : ''}
          </p>
        )}
      </section>

      <section>
        <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "0.95rem" }}>Salary Range</h4>
        <p className="salary-preview">
          {formatSalary(filters.salaryRange[0])} – {formatSalary(filters.salaryRange[1])}
        </p>
        <div data-testid="filter-salary-slider" className="slider-wrap">
          <ReactSlider
            className="salary-slider"
            thumbClassName="salary-thumb"
            trackClassName="salary-track"
            value={filters.salaryRange}
            min={salaryBounds[0]}
            max={salaryBounds[1]}
            pearling
            minDistance={5000}
            onChange={(value) => onSetFilter("salaryRange", value)}
            ariaLabel={["Minimum salary", "Maximum salary"]}
          />
        </div>
      </section>
    </aside>
  );
}

export default FiltersPanel;
