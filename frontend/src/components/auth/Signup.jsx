import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import InputLabel from "@mui/material/InputLabel";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";

import { setLoading } from "../../redux/authSlice";
import { useEffect } from "react";

const Signup = () => {
  const URL = "http://localhost:3003/api/v1/user";

  const [input, setInput] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "student",
    file: null,
  });
  const { loading, user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prevInput) => ({
      ...prevInput,
      [name]: value,
    }));
  };

  const changeFileHandler = (e) => {
    setInput((prevInput) => ({
      ...prevInput,
      file: e.target.files?.[0] || null,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullName", input.fullName.trim());
    formData.append("email", input.email.trim());
    formData.append("phoneNumber", input.phoneNumber.trim());
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${URL}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Registration successful!");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Something went wrong!");
      }
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to register. Try again.";
      toast.error(message);
      console.error("Signup Error:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };
  useEffect(() => {
    if (user) {
      naviagte("/");
    }
  }, []);

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center mx-auto">
        <form
          onSubmit={submitHandler}
          className="w-1/2 border border-gray-200 rounded-md p-6 my-10 shadow-md bg-white"
        >
          <h1 className="font-bold text-2xl mb-6 text-center">Sign Up</h1>

          <div className="mb-4">
            <TextField
              fullWidth
              id="fullName"
              label="Full Name"
              value={input.fullName}
              name="fullName"
              onChange={changeEventHandler}
              type="text"
              variant="outlined"
              required
            />
          </div>

          <div className="mb-4">
            <TextField
              fullWidth
              id="email"
              label="Email"
              value={input.email}
              name="email"
              type="email"
              onChange={changeEventHandler}
              variant="outlined"
              required
            />
          </div>

          <div className="mb-4">
            <TextField
              fullWidth
              id="phoneNumber"
              label="Phone Number"
              type="tel"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
              variant="outlined"
              required
            />
          </div>

          <div className="mb-4">
            <TextField
              fullWidth
              id="password"
              label="Password"
              type="password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              variant="outlined"
              required
            />
          </div>

          <div className="mb-6">
            <FormControl component="fieldset">
              <FormLabel component="legend">Role</FormLabel>
              <RadioGroup
                row
                name="role"
                value={input.role}
                onChange={changeEventHandler}
              >
                <FormControlLabel
                  value="student"
                  control={<Radio />}
                  label="Student"
                />
                <FormControlLabel
                  value="recuirter"
                  control={<Radio />}
                  label="Recuirter"
                />
              </RadioGroup>
            </FormControl>
          </div>

          <div className="mb-6">
            <InputLabel shrink htmlFor="file-upload">
              Upload File
            </InputLabel>
            <input
              id="file-upload"
              type="file"
              onChange={changeFileHandler}
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              className="block w-full text-sm text-gray-500
                         file:mr-4 file:py-2 file:px-4
                         file:rounded file:border-0
                         file:text-sm file:font-semibold
                         file:bg-blue-50 file:text-blue-700
                         hover:file:bg-blue-100"
            />
            {input.file && (
              <p className="mt-2 text-sm text-gray-600">
                Selected file: <strong>{input.file.name}</strong>
              </p>
            )}
          </div>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </Button>

          <p className="mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
