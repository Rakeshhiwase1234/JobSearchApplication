import React from "react";
import { useNavigate } from "react-router-dom";

const LatestJobCard = ({ job }) => {
  console.log(job);
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/detail/${job._id}`)}
      className="p-3 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer"
    >
      <div>
        <h1 className="font-medium text-lg">{job?.company?.companyName}</h1>
        <p className="text-sm text-gray-500 ">{job?.location}</p>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <br />
      <div>
        <div className="mb-4 flex items-center space-x-3">
          <span className="inline-block border border-green-600 text-green-600 text-sm font-semibold px-4 py-1 rounded-md">
            {job?.position} position
          </span>
          <span className="inline-block border border-red-600 text-red-600 text-sm font-semibold px-4 py-1 rounded-md">
            {job.jobType}
          </span>
          <span className="inline-block border border-blue-600 text-blue-600 text-sm font-semibold px-4 py-1 rounded-md">
            {job?.salary} LPA
          </span>
        </div>
      </div>
    </div>
  );
};

export default LatestJobCard;
