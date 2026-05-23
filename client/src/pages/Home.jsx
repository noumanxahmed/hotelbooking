import React from "react";
import Hero from "../Components/Hero";
import FeaturedDestination from "../Components/FeaturedDestination";
import ExclusiveOffers from "../Components/ExclusiveOffers";
import Testimonial from "../Components/Testimonial";
import Newsletter from "../Components/Newsletter";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedDestination />

      <ExclusiveOffers />
      <Testimonial />
      <Newsletter />
    </>
  );
};

export default Home;
