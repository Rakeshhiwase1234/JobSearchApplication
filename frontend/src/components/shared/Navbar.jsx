import React from "react";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import { setUser } from "../../redux/authSlice";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const URL = "http://localhost:3003/api/v1/user";

  const { user } = useSelector((store) => store.auth);
  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${URL}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <div className="bg-white shadow">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
        <h1 className="text-2xl font-bold">
          Stack<span className="text-green-600">Jobs</span>
        </h1>

        <div className="flex items-center gap-6">
          <ul className="flex font-medium items-center gap-5">
            {user && user.role === "recuirter" ? (
              <>
                <li>
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li>
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/jobs">Jobs</Link>
                </li>
                <li>
                  <Link to="/browse">Browse</Link>
                </li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex gap-4">
              <Link to="/login">
                <Button variant="outlined">Login</Button>
              </Link>

              <Link to="/signup">
                <Button
                  variant="contained"
                  className="bg-[#6A38C2] hover:bg-[#5b30a6] text-white"
                >
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <Stack
                direction="row"
                spacing={2}
                onClick={handleClick}
                style={{ cursor: "pointer" }}
              >
                <Avatar
                  alt="Cindy Baker"
                  src={user?.profile?.profilePhoto}
                  className="cursor-pointer"
                />
              </Stack>

              <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
              >
                <Typography sx={{ p: 2 }}>
                  <div className="flex gap-4 space-y-2">
                    <Avatar
                      alt="Cindy Baker"
                      src={user?.profile?.profilePhoto}
                      className="cursor-pointer"
                    />
                    <div>
                      <h2 className="font-medium">{user?.fullName}</h2>
                      <p className="text-sm text-gray-600">
                        {user?.profile?.bio}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 text-gray-600">
                    <div className="flex flex-col gap-2 ml-2 mt-2">
                      {user && user.role === "student" && (
                        <Button
                          variant="text"
                          startIcon={<PersonIcon />}
                          className="w-40"
                        >
                          <Link to="/profile">View Profile</Link>
                        </Button>
                      )}

                      <Button
                        variant="text"
                        startIcon={<LogoutIcon />}
                        className="w-40"
                        onClick={logoutHandler}
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                </Typography>
              </Popover>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
