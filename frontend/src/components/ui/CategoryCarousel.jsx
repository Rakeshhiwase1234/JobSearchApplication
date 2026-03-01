import React, { useRef } from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";
import Card from "@mui/joy/Card";
import IconButton from "@mui/joy/IconButton";
import ArrowBack from "@mui/icons-material/ArrowBackIos";
import ArrowForward from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "../../redux/jobSlice";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Mern Stack Developer",
  "Graphic Designer",
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const scrollRef = useRef();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollAmount = 200;
      scrollRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        mt: 4,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
      }}
    >
      {/* Left Arrow */}
      <IconButton
        variant="outlined"
        onClick={() => scroll("left")}
        sx={{
          borderRadius: "50%",
          width: 40,
          height: 40,
          padding: 0,
        }}
      >
        <ArrowBack />
      </IconButton>

      {/* Scrollable Container */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: 2,
          py: 2,
          px: 1,
          maxWidth: 400,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          "& > *": {
            scrollSnapAlign: "center",
            flexShrink: 0,
          },
          "::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {category.map((title, index) => (
          <Card
            key={index}
            variant="soft"
            onClick={() => searchJobHandler(title)} // ✅ Pass title as query
            sx={{
              minWidth: 180,
              padding: 2,
              textAlign: "center",
              backgroundColor: "#f5f5f5",
              cursor: "pointer",
              transition: "transform 0.2s",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          >
            <Typography level="title-md" fontWeight="lg">
              {title}
            </Typography>
          </Card>
        ))}
      </Box>

      {/* Right Arrow */}
      <IconButton
        variant="outlined"
        onClick={() => scroll("right")}
        sx={{
          borderRadius: "50%",
          width: 40,
          height: 40,
          padding: 0,
        }}
      >
        <ArrowForward />
      </IconButton>
    </Box>
  );
};

export default CategoryCarousel;
