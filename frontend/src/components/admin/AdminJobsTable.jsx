// import React, { useEffect, useState } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
//   Box,
//   IconButton,
//   Popover,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
// } from "@mui/material";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import EditIcon from "@mui/icons-material/Edit";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// const AdminJobsTable = () => {
//   const { allAdminJob = [], searchJobByText } = useSelector(
//     (store) => store.job || {}
//   );
//   const navigate = useNavigate();

//   const [filterJob, setFilterJob] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedJobId, setSelectedJobId] = useState(null);

//   useEffect(() => {
//     const filtered = allAdminJob.filter((job) => {
//       if (!searchJobByText) return true;
//       return (
//         job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
//         job?.company?.companyName
//           .toLowerCase()
//           .includes(searchJobByText.toLowerCase())
//       );
//     });
//     setFilterJob(filtered);
//   }, [allAdminJob, searchJobByText]);

//   const handleOpenPopover = (event, jobId) => {
//     setAnchorEl(event.currentTarget);
//     setSelectedJobId(jobId);
//   };

//   const handleClosePopover = () => {
//     setAnchorEl(null);
//     setSelectedJobId(null);
//   };

//   const open = Boolean(anchorEl);

//   return (
//     <TableContainer component={Paper}>
//       <Box p={2}>
//         <Typography variant="h6" gutterBottom>
//           A list of your recently posted jobs
//         </Typography>

//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>
//                 <strong>Company Name</strong>
//               </TableCell>
//               <TableCell>
//                 <strong>Role</strong>
//               </TableCell>
//               <TableCell>
//                 <strong>Date</strong>
//               </TableCell>
//               <TableCell>
//                 <strong>Action</strong>
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filterJob.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   You haven't posted any jobs yet.
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filterJob.map((job) => (
//                 <TableRow key={job._id}>
//                   <TableCell>{job?.company?.companyName}</TableCell>
//                   <TableCell>{job?.title || "N/A"}</TableCell>
//                   <TableCell>
//                     {job?.company?.createdAt?.split("T")[0] || "N/A"}
//                   </TableCell>
//                   <TableCell>
//                     <IconButton onClick={(e) => handleOpenPopover(e, job._id)}>
//                       <MoreVertIcon />
//                     </IconButton>

//                     {selectedJobId === job._id && (
//                       <Popover
//                         open={open}
//                         anchorEl={anchorEl}
//                         onClose={handleClosePopover}
//                         anchorOrigin={{
//                           vertical: "bottom",
//                           horizontal: "left",
//                         }}
//                       >
//                         <List dense sx={{ width: 160 }}>
//                           <ListItem
//                             button
//                             onClick={() => navigate(`/admin/jobs/${job._id}`)}
//                           >
//                             <ListItemIcon>
//                               <EditIcon fontSize="small" />
//                             </ListItemIcon>
//                             <ListItemText primary="Edit" />
//                           </ListItem>
//                           <ListItem
//                             button
//                             onClick={() => {
//                               navigate(`/admin/jobs/${job._id}`);
//                             }}
//                           >
//                             <ListItemIcon>
//                               <DeleteIcon fontSize="small" color="error" />
//                             </ListItemIcon>
//                             <ListItemText primary="Delete" />
//                           </ListItem>
//                         </List>
//                       </Popover>
//                     )}
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </Box>
//     </TableContainer>
//   );
// };

// export default AdminJobsTable;

import React, { useEffect, useState } from "react";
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
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility"; // ✅ Correct import
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminJobsTable = () => {
  const { allAdminJob = [], searchJobByText } = useSelector(
    (store) => store.job || {}
  );
  const navigate = useNavigate();

  const [filterJob, setFilterJob] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  useEffect(() => {
    const filtered = allAdminJob.filter((job) => {
      if (!searchJobByText) return true;
      return (
        job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
        job?.company?.companyName
          .toLowerCase()
          .includes(searchJobByText.toLowerCase())
      );
    });
    setFilterJob(filtered);
  }, [allAdminJob, searchJobByText]);

  const handleOpenPopover = (event, jobId) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  const handleDelete = (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );
    if (confirmDelete) {
      console.log("Deleting job with ID:", jobId);
      // dispatch(deleteJob(jobId));
    }
    handleClosePopover();
  };

  const open = Boolean(anchorEl);

  return (
    <TableContainer component={Paper}>
      <Box p={2}>
        <Typography variant="h6" gutterBottom>
          A list of your recently posted jobs
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Company Name</strong>
              </TableCell>
              <TableCell>
                <strong>Role</strong>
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
            {filterJob.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  You haven't posted any jobs yet.
                </TableCell>
              </TableRow>
            ) : (
              filterJob.map((job) => (
                <TableRow key={job._id}>
                  <TableCell>{job?.company?.companyName}</TableCell>
                  <TableCell>{job?.title || "N/A"}</TableCell>
                  <TableCell>
                    {job?.company?.createdAt?.split("T")[0] || "N/A"}
                  </TableCell>
                  <TableCell>
                    <IconButton onClick={(e) => handleOpenPopover(e, job._id)}>
                      <MoreVertIcon />
                    </IconButton>

                    {selectedJobId === job._id && (
                      <Popover
                        open={open}
                        anchorEl={anchorEl}
                        onClose={handleClosePopover}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                      >
                        <List dense sx={{ width: 180 }}>
                          {/* Edit */}
                          <ListItem
                            button
                            onClick={() => {
                              navigate(`/admin/companies/${job._id}`);
                              handleClosePopover();
                            }}
                          >
                            <ListItemIcon>
                              <EditIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Edit" />
                          </ListItem>

                          {/* View Applicants */}
                          <ListItem
                            button
                            onClick={() => {
                              navigate(`/admin/jobs/${job._id}/applicants`);
                              handleClosePopover();
                            }}
                          >
                            <ListItemIcon>
                              <VisibilityIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Applicants" />
                          </ListItem>
                        </List>
                      </Popover>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>
    </TableContainer>
  );
};

export default AdminJobsTable;
