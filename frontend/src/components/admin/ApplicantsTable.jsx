import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";

const URL = "http://localhost:3003/api/v1/application/status";

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  console.log(applicants);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedApplicantId, setSelectedApplicantId] = useState(null);

  const open = Boolean(anchorEl);

  const handleStatusClick = (event, applicantId) => {
    setAnchorEl(event.currentTarget);
    setSelectedApplicantId(applicantId);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setSelectedApplicantId(null);
  };

  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${URL}/${id}/update`,
        { status },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        handleClosePopover();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Status update failed.");
    }
  };

  return (
    <TableContainer component={Paper}>
      <Box p={2}>
        <Typography variant="h6" gutterBottom>
          Applicants List
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Full Name</strong>
              </TableCell>
              <TableCell>
                <strong>Email</strong>
              </TableCell>
              <TableCell>
                <strong>Contact</strong>
              </TableCell>
              <TableCell>
                <strong>Resume</strong>
              </TableCell>
              <TableCell>
                <strong>Date</strong>
              </TableCell>
              <TableCell>
                <strong>Action</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {applicants?.applications?.map((app) => {
              const applicant = app?.applicant;

              return (
                <TableRow key={app?._id}>
                  <TableCell>{applicant?.fullName || "NA"}</TableCell>
                  <TableCell>{applicant?.email || "NA"}</TableCell>
                  <TableCell>{applicant?.phoneNumber || "NA"}</TableCell>
                  <TableCell>
                    {applicant?.profile?.resume ? (
                      <a
                        href={applicant.profile.resume}
                        style={{ color: "blue" }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {applicant.profile.resumeOriginalName || "View Resume"}
                      </a>
                    ) : (
                      "NA"
                    )}
                  </TableCell>
                  <TableCell>
                    {applicant?.createdAt?.split("T")[0] || "NA"}
                  </TableCell>
                  <TableCell>
                    <IconButton onClick={(e) => handleStatusClick(e, app?._id)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClosePopover}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <List dense sx={{ width: 140 }}>
            <ListItem
              button
              onClick={() => statusHandler("Accepted", selectedApplicantId)}
            >
              <ListItemText primary="✅ Accept" />
            </ListItem>
            <ListItem
              button
              onClick={() => statusHandler("Rejected", selectedApplicantId)}
            >
              <ListItemText primary="❌ Reject" />
            </ListItem>
          </List>
        </Popover>
      </Box>
    </TableContainer>
  );
};

export default ApplicantsTable;
