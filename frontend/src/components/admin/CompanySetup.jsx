import React, { useEffect, useState } from "react";
import {
  Button,
  Container,
  Typography,
  Grid,
  TextField,
  Box,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Navbar from "../shared/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import store from "../../redux/store";
import useGetCompanyById from "../../hooks/useGetCompanyById";
const URL = "http://localhost:3003/api/v1/company";
const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    companyName: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  const { singleCompany } = useSelector((store) => store.company);
  const changeEventHandler = (e) => {
    const { name, value, files } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: name === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("companyName", input.companyName);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.put(`${URL}/update/${params.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("Company updated successfully!");
        navigate("/admin/companies");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while updating.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setInput({
      companyName: singleCompany.companyName || "",
      description: singleCompany.description || "",
      website: singleCompany.website || "",
      location: singleCompany.location || "",
      file: singleCompany.file || null,
    });
  }, [singleCompany]);

  return (
    <div>
      <Navbar />
      <Container maxWidth="sm" sx={{ my: 10 }}>
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Button
            variant="outlined"
            onClick={() => navigate("/admin/companies")}
            startIcon={<ArrowBackIcon />}
            sx={{ color: "gray", fontWeight: 600 }}
          >
            Back
          </Button>
          <Typography variant="h5" fontWeight="bold">
            Company Setup
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Company Name"
                name="companyName"
                value={input.companyName}
                onChange={changeEventHandler}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Website"
                name="website"
                value={input.website}
                onChange={changeEventHandler}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
              />
            </Grid>
            <Grid item xs={12}>
              <Button variant="outlined" component="label" fullWidth>
                Upload Logo
                <input
                  type="file"
                  name="file"
                  hidden
                  onChange={changeEventHandler}
                />
              </Button>
              {input.file && (
                <Typography variant="caption" display="block" mt={1}>
                  Selected file: {input.file.name}
                </Typography>
              )}
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={loading}
              >
                {loading ? "Updating..." : "Update"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Container>
    </div>
  );
};

export default CompanySetup;
