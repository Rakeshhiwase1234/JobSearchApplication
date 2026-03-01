import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { TextField, Button } from "@mui/material";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "../../hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "../../redux/companySlice";

const Companies = () => {
  const [input, setInput] = useState("");
  useGetAllCompanies();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(setSearchCompanyByText(input));
  }, [input]);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <TextField
            label="Filter by name"
            variant="outlined"
            size="small"
            sx={{ minWidth: 250 }}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={() => navigate("/admin/companies/create")}
          >
            New Company
          </Button>
        </div>
        <br />

        <CompaniesTable />
      </div>
    </>
  );
};

export default Companies;
