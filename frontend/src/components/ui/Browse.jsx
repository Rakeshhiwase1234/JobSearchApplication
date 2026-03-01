import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import Job from "../Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "../../redux/jobSlice";
import useGetAllJobs from "../../hooks/useGetAllJobs";

// const randomJobs = [1, 2, 3, 4, 5, 6];

const Browse = () => {
  useGetAllJobs();
  const { allJobs } = useSelector((store) => store.job);
  const dispatch = useDispatch();
  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, []);
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl p-4  mx-auto my-10">
        <h1 className="font-bold  text-xl mb-10 ">
          Search Reasult {allJobs.length}
        </h1>
        <div className="grid grid-cols-3 gap-4">
          {allJobs.map((job, index) => {
            return <Job key={index} job={job} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Browse;
