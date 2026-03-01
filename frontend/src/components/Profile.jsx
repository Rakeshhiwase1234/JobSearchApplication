import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import {
  Box,
  Typography,
  Avatar,
  Paper,
  Grid,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "../hooks/useGetAppliedJob";
const isResume = true;
const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  return (
    <Box>
      <Navbar />

      <Paper
        elevation={3}
        sx={{
          maxWidth: "1120px",
          margin: "40px auto",
          padding: 4,
          borderRadius: 4,
        }}
      >
        <Grid container justifyContent="space-between" alignItems="flex-start">
          <Grid item sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              alt="Cindy Baker"
              src="https://tse3.mm.bing.net/th/id/OIP.Fll7WPtNT6jrz1oBP8GbCgHaHj?w=2003&h=2044&rs=1&pid=ImgDetMain&o=7&rm=3"
              sx={{ width: 96, height: 96, cursor: "pointer" }}
            />
            <Box>
              <Typography variant="h6" fontWeight="medium">
                {user.fullName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.profile?.bio}
              </Typography>
            </Box>
            <Grid item>
              <IconButton
                onClick={() => {
                  setOpen(true);
                }}
              >
                <EditIcon />
              </IconButton>
            </Grid>
          </Grid>
        </Grid>

        <Box mt={4} sx={{ display: "flex", gap: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <EmailIcon sx={{ color: "text.primary", fontWeight: "bold" }} />
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: "bold" }}
            >
              {user.email}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PhoneIcon sx={{ color: "text.primary", fontWeight: "bold" }} />
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: "bold" }}
            >
              {user.phoneNumber}
            </Typography>
          </Box>
        </Box>
        <div className="my-5">
          <h1> Skills </h1>
          <div className="flex items-center gap-1"></div>
          {user?.profile?.skills.length !== 0 ? (
            user?.profile?.skills.map((item, index) => {
              return (
                <span
                  className="inline-block border border-blue-600 text-blue-600 text-sm font-semibold px-4 py-1 rounded-md m-1"
                  key={index}
                >
                  {item}
                </span>
              );
            })
          ) : (
            <span>NA</span>
          )}
        </div>
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <label className="text-md font-bold">Resume</label>
          {isResume ? (
            <a
              target="blank"
              href={user?.profile?.resume}
              className="text-blue-500 w-full hover:underline cursor-pointer"
            >
              {user?.profile?.resumeOriginalName}
            </a>
          ) : (
            <span>NA</span>
          )}
        </div>
      </Paper>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl">
        <h1 className="font-bold text-lg my-5">Applied Jobs</h1>

        <AppliedJobTable />
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </Box>
  );
};

export default Profile;
