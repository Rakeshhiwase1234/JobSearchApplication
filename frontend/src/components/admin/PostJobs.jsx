import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import {
  TextField,
  Box,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Grid,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const URL = "http://localhost:3003/api/v1/job";

const PostJobs = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    companyId: "",
  });

  const { companies } = useSelector((state) => state.company);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${URL}/post`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: 4,
          maxWidth: "500px",
          margin: "40px auto",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          boxShadow: 2,
        }}
      >
        <Typography variant="h6" mb={2}>
          Post a New Job
        </Typography>

        <Grid container spacing={3}>
          {[
            { name: "title", label: "Title" },
            { name: "description", label: "Description" },
            { name: "requirements", label: "Requirements" },
            { name: "salary", label: "Salary" },
            { name: "location", label: "Location" },
            { name: "jobType", label: "Job Type" },
            { name: "experience", label: "Experience" },
            {
              name: "position",
              label: "No. of Positions",
              type: "number",
            },
          ].map(({ name, label, type = "text" }) => (
            <Grid item xs={12} sm={6} key={name}>
              <TextField
                label={label}
                name={name}
                type={type}
                size="small"
                fullWidth
                value={input[name]}
                onChange={changeEventHandler}
              />
            </Grid>
          ))}

          {companies.length > 0 && (
            <Grid item xs={12}>
              <FormControl fullWidth size="small">
                <InputLabel id="company-select-label">Company</InputLabel>
                <Select
                  labelId="company-select-label"
                  name="companyId"
                  value={input.companyId}
                  label="Company"
                  onChange={changeEventHandler}
                >
                  {companies.map((company) => (
                    <MenuItem key={company._id} value={company._id}>
                      {company.companyName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          )}
        </Grid>

        <Box mt={4} display="flex" justifyContent="center">
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={loading}
          >
            {loading ? "Please Wait..." : "Post New Job"}
          </Button>
        </Box>

        {companies.length === 0 && (
          <Typography
            variant="body2"
            color="error"
            textAlign="center"
            mt={2}
            fontWeight="bold"
          >
            * Please register a company first before posting jobs.
          </Typography>
        )}
      </Box>
    </div>
  );
};

export default PostJobs;
