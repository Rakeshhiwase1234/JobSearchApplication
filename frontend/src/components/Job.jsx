import React from "react";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  console.log(job);
  const navigate = useNavigate();
  const daysAgoFunction = (dateString) => {
    const now = new Date();
    const postedDate = new Date(dateString);
    const diffInMs = now - postedDate;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays === 0 ? "Today" : diffInDays;
  };
  return (
    <div className="p-3 rounded-md shadow bg-white border border-gray-200 hover:shadow-lg transition duration-300">
      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
        <p>
          {job?.createdAt === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days ago`}
        </p>

        <Button variant="text" className="!min-w-0">
          <BookmarkIcon fontSize="small" />
        </Button>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <Avatar
          alt="Company Logo"
          src={job?.company?.logo}
          sx={{ width: 40, height: 40 }}
        />
        <div>
          <h2 className="text-sm font-semibold text-gray-800">
            {job?.company?.companyName}
          </h2>
          <p className="text-xs text-gray-500">{job?.location}</p>
        </div>
      </div>

      {/* Title & Description */}
      <div className="mb-2">
        <h3 className="font-semibold text-base text-gray-800 mb-1 leading-tight">
          {job?.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">{job?.description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-3">
        <span className="border border-green-600 text-green-600 text-xs font-medium px-2 py-0.5 rounded">
          {job?.position} position
        </span>
        <span className="border border-red-600 text-red-600 text-xs font-medium px-2 py-0.5 rounded">
          {job?.jobType}
        </span>
        <span className="border border-blue-600 text-blue-600 text-xs font-medium px-2 py-0.5 rounded">
          {job?.salary} LPA
        </span>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2 mt-2">
        <Button
          variant="outlined"
          fullWidth
          size="small"
          sx={{ textTransform: "none", fontSize: "0.75rem", py: 0.5 }}
          onClick={() => navigate(`/detail/${job._id}`)}
        >
          Details
        </Button>
        <Button
          variant="contained"
          fullWidth
          size="small"
          sx={{
            backgroundColor: "#6A38C2",
            textTransform: "none",
            fontSize: "0.75rem",
            py: 0.5,
            "&:hover": {
              backgroundColor: "#5930a6",
            },
          }}
        >
          Save
        </Button>
      </div>
    </div>
  );
};

export default Job;
