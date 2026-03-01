import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSingleJob } from "../redux/jobSlice";
const useGetSingleJob = () => {
  const URL = "http://localhost:3003/api/v1/job";
  const dispatch = useDispatch();
};
export default useGetSingleJob;
