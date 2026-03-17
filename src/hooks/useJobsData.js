import { useQuery } from "@tanstack/react-query";
import mockData from "../data/mock-data.json";

function getUniqueValues(list) {
  return [...new Set(list)].sort((a, b) => a.localeCompare(b));
}

async function loadMockData() {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 120);
  });

  return mockData;
}

export default function useJobsData() {
  const query = useQuery({
    queryKey: ["jobs-data"],
    queryFn: loadMockData
  });

  const jobs = query.data?.jobs ?? [];
  const companies = query.data?.companies ?? [];

  const companyById = companies.reduce((acc, company) => {
    acc[company.id] = company;
    return acc;
  }, {});

  const enrichedJobs = jobs.map((job) => ({
    ...job,
    companyName: companyById[job.companyId]?.name ?? "Unknown Company"
  }));

  const salaries = enrichedJobs.map((job) => job.salary);
  const minSalary = salaries.length ? Math.min(...salaries) : 0;
  const maxSalary = salaries.length ? Math.max(...salaries) : 0;

  return {
    ...query,
    jobs: enrichedJobs,
    companies,
    jobTypes: getUniqueValues(enrichedJobs.map((job) => job.jobType)),
    experienceLevels: getUniqueValues(enrichedJobs.map((job) => job.experienceLevel)),
    skills: getUniqueValues(enrichedJobs.flatMap((job) => job.skills)),
    salaryRangeBounds: [minSalary, maxSalary]
  };
}
