import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  Container,
} from "@mui/material";
import Navbar from "../shared/Navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "../../redux/companySlice";
import { toast } from "react-toastify";

const CreateCompany = () => {
  const URL = "http://localhost:3003/api/v1/company";
  const [companyName, setCompanyName] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Company name cannot be empty");
      return;
    }

    try {
      const res = await axios.post(
        `${URL}/register`,
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res.data.company._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create company");
    }
  };

  return (
    <div>
      <Navbar />
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ mt: 6, p: 4 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
            sx={{ textShadow: "1px 1px 2px rgba(0,0,0,0.2)" }}
          >
            Your Company Name
          </Typography>
          <Typography variant="body1" gutterBottom>
            What would you like to give your company name? You can change this
            later.
          </Typography>

          <Box mt={3}>
            <TextField
              label="Your Company Name"
              placeholder="JobHunt, Microsoft, etc."
              variant="outlined"
              fullWidth
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </Box>

          <Box mt={4} display="flex" gap={2}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/admin/companies")}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={registerNewCompany}
            >
              Continue
            </Button>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default CreateCompany;
