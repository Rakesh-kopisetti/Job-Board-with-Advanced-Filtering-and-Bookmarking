import { useEffect, useMemo, useState } from "react";
import FiltersPanel from "../components/FiltersPanel";
import JobList from "../components/JobList";
import Pagination from "../components/Pagination";
import SearchSortBar from "../components/SearchSortBar";
import ViewToggle from "../components/ViewToggle";
import useBookmarks from "../hooks/useBookmarks";
import useDebounce from "../hooks/useDebounce";
import useJobsData from "../hooks/useJobsData";

const PAGE_SIZE = 10;

function getDefaultFilters(salaryBounds) {
  return {
    jobType: "",
    experienceLevel: "",
    skills: [],
    salaryRange: [...salaryBounds]
  };
}

function calculateRelevance(job, searchTerm) {
  if (!searchTerm) {
    return 0;
  }

  const normalizedTerm = searchTerm.toLowerCase();
  const title = job.title.toLowerCase();
  const company = job.companyName.toLowerCase();

  if (title === normalizedTerm) {
    return 4;
  }

  if (title.includes(normalizedTerm)) {
    return 3;
  }

  if (company.includes(normalizedTerm)) {
    return 2;
  }

  if (job.skills.some((skill) => skill.toLowerCase().includes(normalizedTerm))) {
    return 1;
  }

  return 0;
}

function sortJobs(jobs, sortBy, searchTerm) {
  const jobsCopy = [...jobs];

  if (sortBy === "salaryDesc") {
    return jobsCopy.sort((a, b) => b.salary - a.salary);
  }

  if (sortBy === "salaryAsc") {
    return jobsCopy.sort((a, b) => a.salary - b.salary);
  }

  if (sortBy === "relevance") {
    return jobsCopy.sort((a, b) => {
      const relevanceDifference =
        calculateRelevance(b, searchTerm) - calculateRelevance(a, searchTerm);

      if (relevanceDifference !== 0) {
        return relevanceDifference;
      }

      return Date.parse(b.postedDate) - Date.parse(a.postedDate);
    });
  }

  return jobsCopy.sort((a, b) => Date.parse(b.postedDate) - Date.parse(a.postedDate));
}

function JobsPage() {
  const {
    jobs,
    isLoading,
    isError,
    error,
    jobTypes,
    experienceLevels,
    skills,
    salaryRangeBounds
  } = useJobsData();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const [viewMode, setViewMode] = useState("grid");
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState("postedDate");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(() => getDefaultFilters([0, 0]));

  const debouncedSearch = useDebounce(searchInput, 300);

  useEffect(() => {
    if (salaryRangeBounds[0] !== 0 || salaryRangeBounds[1] !== 0) {
      setFilters((previousFilters) => {
        if (
          previousFilters.salaryRange[0] === 0 &&
          previousFilters.salaryRange[1] === 0
        ) {
          return {
            ...previousFilters,
            salaryRange: [...salaryRangeBounds]
          };
        }

        return previousFilters;
      });
    }
  }, [salaryRangeBounds]);

  const filteredAndSortedJobs = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      if (filters.jobType && job.jobType !== filters.jobType) {
        return false;
      }

      if (filters.experienceLevel && job.experienceLevel !== filters.experienceLevel) {
        return false;
      }

      if (
        filters.skills.length > 0 &&
        !filters.skills.every((skill) => job.skills.includes(skill))
      ) {
        return false;
      }

      if (
        job.salary < filters.salaryRange[0] ||
        job.salary > filters.salaryRange[1]
      ) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      return (
        job.title.toLowerCase().includes(normalizedSearch) ||
        job.companyName.toLowerCase().includes(normalizedSearch)
      );
    });

    return sortJobs(filtered, sortBy, normalizedSearch);
  }, [debouncedSearch, filters, jobs, sortBy]);

  const totalPages = Math.max(Math.ceil(filteredAndSortedJobs.length / PAGE_SIZE), 1);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters, sortBy]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const activeFilterCount =
    Number(Boolean(filters.jobType)) +
    Number(Boolean(filters.experienceLevel)) +
    Number(filters.skills.length > 0) +
    Number(
      filters.salaryRange[0] !== salaryRangeBounds[0] ||
        filters.salaryRange[1] !== salaryRangeBounds[1]
    ) +
    Number(Boolean(searchInput.trim()));

  const handleSetFilter = (name, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters(getDefaultFilters(salaryRangeBounds));
    setSearchInput("");
    setSortBy("postedDate");
  };

  if (isLoading) {
    return <p className="status-message">Loading jobs...</p>;
  }

  if (isError) {
    return <p className="status-message">Unable to load jobs: {error.message}</p>;
  }

  return (
    <div className="jobs-page">
      <FiltersPanel
        jobTypes={jobTypes}
        experienceLevels={experienceLevels}
        skills={skills}
        filters={filters}
        salaryBounds={salaryRangeBounds}
        activeFilterCount={activeFilterCount}
        onSetFilter={handleSetFilter}
        onClearFilters={handleClearFilters}
      />

      <div className="jobs-content">
        <SearchSortBar
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={filteredAndSortedJobs.length}
        />

        <ViewToggle viewMode={viewMode} onChange={setViewMode} />

        <JobList
          jobs={filteredAndSortedJobs}
          page={page}
          pageSize={PAGE_SIZE}
          viewMode={viewMode}
          isBookmarked={isBookmarked}
          onToggleBookmark={toggleBookmark}
        />

        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}

export default JobsPage;
