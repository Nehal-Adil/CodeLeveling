import React, { useEffect, useState } from "react";
import Background from "../../components/ui/Background";
import Navbar from "./Navbar";
import Struggle from "./Struggle";
import Home from "./Home";
import Features from "./Features";
import LearningPath from "./LearningPath";
import FAQ from "./FAQ";
import Footer from "./Footer";

export default function LandingPage() {
  return (
    <>
      {/* <CrosshairCursor /> */}

      <main className="relative w-full overflow-hidden bg-[#080d1a]">
        <Background />

        <Home />

        <Struggle />

        <LearningPath />

        <Features />

        <FAQ />
      </main>
    </>
  );
}
