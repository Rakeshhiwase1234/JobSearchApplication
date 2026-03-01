import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../../redux/authSlice";
const Login = () => {
  const naviagte = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "student",
  });
  const URL = "http://localhost:3003/api/v1/user";
  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${URL}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        naviagte("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log("login error", error);
      console.log(error.response.data.message);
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
          <h1 className="font-bold text-2xl mb-6 text-center">Login</h1>

          <div className="mb-4">
            <TextField
              fullWidth
              id="email"
              label="Email"
              type="email"
              name="email"
              value={input.email}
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
              name="password"
              value={input.password}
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
          {loading ? (
            <Button>Login in .......</Button>
          ) : (
            <Button variant="contained" color="primary" fullWidth type="submit">
              Login
            </Button>
          )}

          <p className="mt-4 text-center">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Signup
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
