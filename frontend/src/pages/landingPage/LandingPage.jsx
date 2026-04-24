import React, { useEffect, useState } from "react";
import Background from "../../components/ui/Background";
import Navbar from "./Navbar";
import Struggle from "./Struggle";
import Home from "./Home";
import Features from "./Features";
import LearningPath from "./LearningPath";
import FAQ from "./FAQ";
import Footer from "./Footer";

const SelectedPageEnum = {
  Home: "home",
  Problems: "problems",
  Features: "features",
  ContactUs: "contactus",
};

export default function LandingPage() {
  const [isTopOfPage, setIsTopOfPage] = useState(true);
  const [selectedPage, setSelectedPage] = useState(SelectedPageEnum.Home);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedPage(SelectedPageEnum.Home);
      }
      if (window.scrollY !== 0) {
        setIsTopOfPage(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* <CrosshairCursor /> */}

      <main className="relative w-full overflow-hidden bg-[#080d1a]">
        <Background />

        <Navbar
          isTopOfPage={isTopOfPage}
          selectedPage={selectedPage}
          setSelectePage={setSelectedPage}
        />

        <Home />

        <Struggle />

        <LearningPath />

        <Features />

        <FAQ />

        <Footer />
      </main>
    </>
  );
}
