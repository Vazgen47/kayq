import React from "react";
import Hero from "./components/Hero";
import Page1 from "./components/Page1";
import Footer from "./components/footer/Footer";
import CardPage from "./components/card/CardPage";
import FormPage from "./components/form/FormPage";
import Solutions from "./components/solution/Solutions";
import Dev from "./components/deve/Dev";
import Latest from "./components/latest/Latest";
import Header from './Header';
import "./index.css";

const Home = () => {
  return (
    <div className="relative overflow-x-hidden">
      {/* Hero Section - Full Screen */}
      <section className="h-screen w-full">
        <Hero />
      </section>

      {/* Main Layout Container */}
      <div className="main mx-auto max-w-[1700px]">
        {/* Navigation Layer */}
        <Header />

        {/* Content Sections */}
        <div className="flex flex-col gap-20 md:gap-32">
          {/* <Page1 /> */}
          <Solutions />
          <Dev />
          <CardPage />
          <Latest />
        </div>
      </div>

      {/* Footer & Contact Section */}
      <div className="w-full mt-20">
        <FormPage />
        <Footer />
      </div>
    </div>
  );
};

export default Home;