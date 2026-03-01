import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./ui/FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState([]);

  useEffect(() => {
    let jobs = [...allJobs];

    // Text-based search
    if (typeof searchedQuery === "string" && searchedQuery.trim() !== "") {
      const lowerQuery = searchedQuery.toLowerCase();
      jobs = jobs.filter((job) =>
        [job.title, job.description, job.location].some((field) =>
          field?.toLowerCase().includes(lowerQuery)
        )
      );
    }

    // FilterCard object-based filtering
    if (typeof searchedQuery === "object" && searchedQuery !== null) {
      const entries = Object.entries(searchedQuery);

      if (entries.length > 0) {
        jobs = jobs.filter((job) =>
          entries.every(([key, value]) => {
            if (!value) return true;

            if (key === "Location") {
              return job.location === value;
            }

            if (key === "Industry") {
              return job.title === value;
            }

            if (key === "Salary") {
              const salary = parseFloat(job.salary); // Assuming salary is in LPA
              if (value === "0-40k") return salary <= 0.4;
              if (value === "42k-1 Lakh") return salary > 0.42 && salary <= 1;
              if (value === "1 Lakh to 50 Lakh") return salary > 1;
            }

            return true;
          })
        );
      }
    }

    setFilterJobs(jobs);
  }, [allJobs, searchedQuery]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto mt-5">
        <div className="flex gap-6">
          <div className="w-[20%] ml-7">
            <FilterCard />
          </div>

          <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
            {filterJobs.length <= 0 ? (
              <span className="text-gray-600 text-lg">Jobs not found</span>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 1 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    key={job._id}
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
