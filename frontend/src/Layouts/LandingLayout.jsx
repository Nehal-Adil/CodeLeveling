import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../pages/landingPage/Navbar";
import Background from "../components/ui/Background";
import Footer from "../pages/landingPage/Footer";
import { useScrollPosition } from "../hooks/useScrollPosition";

function LandingLayout() {
  const { isTopOfPage } = useScrollPosition();

  return (
    <div className="w-full bg-[#080d1a]">
      <Background />

      <Navbar isTopOfPage={isTopOfPage} />
      <main className="">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default LandingLayout;
