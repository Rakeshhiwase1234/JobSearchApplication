import React, { useRef, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/authSlice";
import { toast } from "react-toastify";
import axios from "axios";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const URL = "http://localhost:3003/api/v1/user";
  const [selectedFile, setSelectedFile] = useState(null);
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills || [],
    file: user?.profile?.resume || null,
  });

  const dispatch = useDispatch();
  const fileInputRef = useRef();

  const handleClose = () => setOpen(false);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setInput((prev) => ({ ...prev, file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    input.skills.forEach((skill, index) =>
      formData.append(`skills[${index}]`, skill)
    );
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      const res = await axios.post(`${URL}/profile/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success("Profile updated successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Update Profile</DialogTitle>
      <DialogContent dividers>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            name="fullName"
            value={input.fullName}
            onChange={changeEventHandler}
            fullWidth
            margin="normal"
            variant="outlined"
            required
          />
          <TextField
            label="Email"
            name="email"
            value={input.email}
            onChange={changeEventHandler}
            fullWidth
            margin="normal"
            variant="outlined"
            required
          />
          <TextField
            label="Phone Number"
            name="phoneNumber"
            value={input.phoneNumber}
            onChange={changeEventHandler}
            fullWidth
            margin="normal"
            variant="outlined"
            required
          />
          <TextField
            label="Bio"
            name="bio"
            value={input.bio}
            onChange={changeEventHandler}
            fullWidth
            margin="normal"
            variant="outlined"
            multiline
            rows={3}
            required
          />
          <TextField
            label="Skills (comma-separated)"
            name="skills"
            value={input.skills.join(", ")}
            onChange={(e) =>
              setInput({
                ...input,
                skills: e.target.value.split(",").map((s) => s.trim()),
              })
            }
            fullWidth
            margin="normal"
            variant="outlined"
            required
          />
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <TextField
            label="Resume (ONLY JPG FILES)"
            value={selectedFile ? selectedFile.name : ""}
            onClick={() => fileInputRef.current.click()}
            fullWidth
            margin="normal"
            variant="outlined"
            InputProps={{ readOnly: true }}
            required
          />

          <DialogActions sx={{ mt: 2 }}>
            <Button onClick={handleClose} color="secondary" disabled={loading}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Save"}
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
