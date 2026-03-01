import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import Herosection from "./ui/Herosection";
import CategoryCarousel from "./ui/CategoryCarousel";
import LatestJob from "./ui/LatestJob";
import Footer from "./ui/Footer";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
  useGetAllJobs();
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  useEffect(() => {
    if (user?.role === "recuirter") {
      navigate("/admin/companies");
    }
  }, []);
  return (
    <div>
      <Navbar />
      <Herosection />
      <CategoryCarousel />
      <LatestJob />
      <Footer />
    </div>
  );
};

export default Home;
