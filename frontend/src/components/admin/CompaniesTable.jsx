import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Button,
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
import { useSelector } from "react-redux";
import store from "../../redux/store";
import Navbar from "../shared/Navbar";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector(
    (store) => store.company
  );
  const navigate = useNavigate();
  const [filterCompany, setFilterCompany] = useState(companies);
  useEffect(() => {
    const filteredCompany =
      companies.length >= 0 &&
      companies.filter((company) => {
        if (!searchCompanyByText) {
          return true;
        }
        return company?.companyName
          ?.toLowerCase()
          .includes(searchCompanyByText.toLowerCase());
      });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);

  const handleOpenPopover = (event, companyId) => {
    setAnchorEl(event.currentTarget);
    setSelectedCompanyId(companyId);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setSelectedCompanyId(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <TableContainer component={Paper}>
        <Box p={2}>
          <Typography variant="h6" gutterBottom>
            A list of your recently registered companies
          </Typography>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Logo</strong>
                </TableCell>
                <TableCell>
                  <strong>Name</strong>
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
              {companies.length <= 0 ? (
                <span>You haven't registered any company yet.</span>
              ) : (
                <>
                  {filterCompany?.map((company) => {
                    return (
                      <TableRow key={company._id}>
                        <TableCell>
                          <Avatar src={company.logo} alt={company.name} />
                        </TableCell>
                        <TableCell>{company.companyName}</TableCell>
                        <TableCell>{company.createdAt.split("T")[0]}</TableCell>
                        <TableCell>
                          <IconButton
                            onClick={(e) => handleOpenPopover(e, company._id)}
                          >
                            <MoreVertIcon />
                          </IconButton>

                          {/* Popover */}
                          {selectedCompanyId === company._id && (
                            <Popover
                              open={open}
                              anchorEl={anchorEl}
                              onClose={handleClosePopover}
                              anchorOrigin={{
                                vertical: "bottom",
                                horizontal: "left",
                              }}
                            >
                              <List dense sx={{ width: 160 }}>
                                <ListItem
                                  button
                                  onClick={() =>
                                    navigate(`/admin/companies/${company._id}`)
                                  }
                                >
                                  <ListItemIcon>
                                    <EditIcon fontSize="small" />
                                  </ListItemIcon>
                                  <ListItemText primary="Edit" />
                                </ListItem>
                              </List>
                            </Popover>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </>
              )}
            </TableBody>
          </Table>
        </Box>
      </TableContainer>
    </>
  );
};

export default CompaniesTable;
