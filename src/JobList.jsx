import React, { useState, useEffect } from "react";
import "./App.css";

// Child Component - JobCard
function JobCard({ job }) {
  const handleApply = () => {
    alert(`Job "${job.title}" applied successfully!`);
  };
  return (
    <div className="job-card">
      <h2 className="job-title">{job.title}</h2>
      <p className="job-detail">Company: {job.company}</p>
      <p className="job-detail">Location: {job.location}</p>
      <p className="job-detail">Salary: ${job.salary}</p>
      <button
        onClick={handleApply}
        className="mt-4 w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Apply Now
      </button>
    </div>
  );
}

// Parent Component - JobList
export default function JobList() {
  const [jobs, setJobs] = useState([]); // initialize empty array
  const [filter, setFilter] = useState("All"); //Stores the currently selected location filter
  const [sortType, setSortType] = useState(""); //Stores the type of sorting applied ("salary" or "title")

  // Fetch data from API
  useEffect(() => {
    fetch("https://mocki.io/v1/143c99a9-f304-4fa6-a630-8579db82abf6")
      .then((response) => response.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error("Error fetching jobs:", error));
  }, []);

  // Filtering jobs
  const filteredJobs = filter === "All" ? jobs : jobs.filter((job) => job.location === filter);

  // Sorting Logic
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortType === "salary") return b.salary - a.salary;
    if (sortType === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <div className="job-list-container">
      <h1>Job Listings</h1>

      {/* Filter & Sort */}
      <div className="filter-sort">
        <div>
          <label>Filter by Location: </label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Delhi">Delhi</option>
          </select>
        </div>

        <div>
          <button onClick={() => setSortType("salary")}>Sort by Salary</button>
          <button onClick={() => setSortType("title")}>Sort by Title</button>
        </div>
      </div>

      {/* Job Cards */}
      <div className="job-cards">
        {sortedJobs.length > 0 ? (
          sortedJobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p>Loading jobs...</p>
        )}
      </div>
    </div>
  );
}
