import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllAdminJob } from "../redux/jobSlice";
const useGetAllAdmin = () => {
  const URL = "http://localhost:3003/api/v1/job";
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAllAdminJobs = async () => {
      try {
        const res = await axios.get(`${URL}/getadminjobs`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setAllAdminJob(res.data.jobs));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllAdminJobs();
  }, []);
};
export default useGetAllAdmin;
