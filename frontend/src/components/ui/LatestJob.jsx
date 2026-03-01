import React from "react";
import LatestJobCard from "./LatestJobCard";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const LatestJob = () => {
  const { allJobs } = useSelector((store) => store.job);
  console.log(allJobs);
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto my-20 px-6 md:px-20">
      <h1 className="text-4xl font-bold mb-6">
        <span className="text-green-600">Latest & Top </span>Job Openings
      </h1>

      {allJobs && allJobs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allJobs.slice(0, 6).map((job) => (
            <LatestJobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-lg">
          No jobs available at the moment.
        </p>
      )}
    </div>
  );
};

export default LatestJob;
