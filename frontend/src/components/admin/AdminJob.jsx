import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdmin from "../../hooks/useGetAllAdmin";
import { setSearchJobByText } from "../../redux/jobSlice";

const AdminJob = () => {
  useGetAllAdmin();
  const [input, setInput] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <TextField
            label="Filter by name,role"
            variant="outlined"
            size="small"
            sx={{ minWidth: 250 }}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={() => navigate("/admin/jobs/create")}
          >
            New Jobs
          </Button>
        </div>
        <br />

        <AdminJobsTable />
      </div>
    </>
  );
};

export default AdminJob;
