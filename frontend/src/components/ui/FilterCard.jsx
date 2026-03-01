import React, { useEffect, useState } from "react";
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Divider,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "../../redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "Fullstack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42k-1 Lakh", "1 Lakh to 50 Lakh"],
  },
];

const FilterCard = () => {
  const [selectedFilters, setSelectedFilters] = useState({});
  const dispatch = useDispatch();

  const changeHandler = (filterType, value) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedFilters));
    console.log("Selected Filters:", selectedFilters);
  }, [selectedFilters]);

  return (
    <div>
      <Typography variant="h5">Filter Jobs</Typography>
      <Divider sx={{ my: 2 }} />

      {filterData.map((filter, index) => (
        <FormControl component="fieldset" key={index} sx={{ mb: 3 }}>
          <FormLabel
            component="legend"
            sx={{ color: "text.primary", fontWeight: "bold" }}
          >
            {filter.filterType}
          </FormLabel>
          <RadioGroup
            name={filter.filterType.toLowerCase()}
            value={selectedFilters[filter.filterType] || ""}
            onChange={(e) => changeHandler(filter.filterType, e.target.value)}
          >
            {filter.array.map((item, idx) => (
              <FormControlLabel
                key={idx}
                value={item}
                control={<Radio />}
                label={item}
              />
            ))}
          </RadioGroup>
        </FormControl>
      ))}
    </div>
  );
};

export default FilterCard;
