import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "../redux/jobSlice";
import { toast } from "react-toastify";
import { Button } from "@mui/material";

const DetailPage = () => {
  const [appData, setAppData] = useState(null);
  const [isApplied, setIsApplied] = useState(false);

  const URL = "http://localhost:3003/api/v1/job";
  const APP_URL = "http://localhost:3003/api/v1/application";
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const { id: jobId } = useParams();

  const fetchApplications = async () => {
    try {
      const response = await fetch(`${APP_URL}/get`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Failed to fetch applications");

      const data = await response.json();
      setAppData(data);

      const hasAppliedToThisJob = data?.application?.some(
        (application) =>
          String(application.applicant) === String(user?._id) &&
          String(application.job) === String(jobId) // ✅ Check job match
      );

      setIsApplied(hasAppliedToThisJob);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  // const fetchApplications = async () => {
  //   try {
  //     const response = await fetch(`${APP_URL}/get`, {
  //       method: "GET",
  //       credentials: "include",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     });

  //     if (!response.ok) throw new Error("Failed to fetch applications");

  //     const data = await response.json();
  //     setAppData(data);

  //     const hasApplied = data?.application?.some(
  //       (application) => String(application.applicant) === String(user?._id)
  //     );
  //     console.log(hasApplied);
  //     setIsApplied(hasApplied);
  //   } catch (error) {
  //     console.error("Error fetching applications:", error);
  //   }
  // };

  // Apply to job
  const applyJobHandler = async () => {
    try {
      const res = await axios.get(`${APP_URL}/apply/${jobId}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        setIsApplied(true);

        const updatedJob = {
          ...singleJob,
          applications: [
            ...(singleJob.applications || []),
            { applicant: user?._id },
          ],
        };

        dispatch(setSingleJob(updatedJob));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error("Apply error:", error);
      toast.error(error?.response?.data?.message || "Application failed");
    }
  };

  // Fetch job details
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${URL}/get/${jobId}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          const hasApplied = res.data.job.applications?.some(
            (application) => String(application.applicant) === String(user?._id)
          );
          setIsApplied(hasApplied);
        }
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    };

    fetchSingleJob();
    fetchApplications();
  }, [jobId, dispatch, user?._id]);

  if (!singleJob) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-10 my-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-xl mb-3">{singleJob.title}</h1>
          <div className="mb-4 flex items-center space-x-3">
            <span className="inline-block border border-green-600 text-green-600 text-sm font-semibold px-4 py-1 rounded-md">
              {singleJob.position} Positions
            </span>
            <span className="inline-block border border-blue-600 text-blue-600 text-sm font-semibold px-4 py-1 rounded-md">
              {singleJob.jobType}
            </span>
            <span className="inline-block border border-red-600 text-red-600 text-sm font-semibold px-4 py-1 rounded-md">
              {singleJob.salary} LPA
            </span>
          </div>
        </div>
        {isApplied ? (
          <Button variant="outlined" disabled>
            Already Applied
          </Button>
        ) : (
          <Button variant="contained" onClick={applyJobHandler}>
            Apply Now
          </Button>
        )}
      </div>

      <h1 className="border-b-2 border-b-gray-300 font-medium py-4">
        Job Description
      </h1>
      <div className="my-4">
        <h1 className="font-bold my-1">
          Role:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.title}
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Location:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.location}
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Description:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.description}
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Experience:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.experienceLevel} yrs
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Salary:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.salary} LPA
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Total Applicants:
          <span className="pl-4 font-normal text-gray-800">
            {singleJob.applications?.length || 0}
          </span>
        </h1>
        <h1 className="font-bold my-1">
          Posted Date:
          <span className="pl-4 font-normal text-gray-800">
            {new Date(singleJob.createdAt).toLocaleDateString()}
          </span>
        </h1>
      </div>
    </div>
  );
};

export default DetailPage;
