import React from "react";
import Hero from "../components/Hero";
import Opportunity from "../components/Opportunity";
import GetStarted from "../components/GetStarted";
import Community from "../components/Community";
import Subscribe from "../components/Subscribe";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Hero />
      <GetStarted />
      <Opportunity />
      <Community />
      <Subscribe />
      <Footer />
    </div>
  );
};

export default Home;
