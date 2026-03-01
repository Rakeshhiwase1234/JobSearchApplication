import React, { useState } from "react";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "../../redux/jobSlice";
import { useNavigate } from "react-router-dom";
const Herosection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHanlder = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };
  return (
    <section className="text-center px-4 py-12 bg-white">
      <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto">
        <span className="px-5 py-2 rounded-full bg-[#F9F5FF] text-green-600 font-semibold text-sm tracking-wide">
          Your #1 Partner in Career Growth
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Find the Right Opportunity <br />
          <span className="text-green-600">Unlock Your Future Potential</span>
        </h1>

        <p className="text-gray-600 max-w-xl">
          It's more than just a job. It's a path to purpose, a step toward
          personal growth, and a chance to shape the future.
        </p>

        <div className="flex w-full max-w-xl shadow-md border border-gray-200 pl-4 pr-2 py-2 rounded-full items-center bg-white">
          <input
            type="text"
            placeholder="Search for your dream job..."
            onChange={(e) => setQuery(e.target.value)}
            className="flex-grow outline-none text-sm text-gray-800 placeholder-gray-400"
          />
          <Button
            variant="contained"
            onClick={searchJobHanlder}
            sx={{
              borderRadius: "9999px",
              backgroundColor: "#16a34",
              textTransform: "none",
              minWidth: "48px",
              padding: "10px",
              "&:hover": {
                backgroundColor: "#15803d",
              },
            }}
          >
            <SearchIcon />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
