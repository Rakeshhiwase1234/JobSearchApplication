import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setAllJobs } from "../redux/jobSlice";
import { setCompanies, setSingleCompany } from "../redux/companySlice";
const useGetAllCompanies = (companyId) => {
  const URL = "http://localhost:3003/api/v1/company";
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get(`${URL}/get`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setCompanies(res.data.companies));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchCompanies();
  }, [dispatch]);
};
export default useGetAllCompanies;
