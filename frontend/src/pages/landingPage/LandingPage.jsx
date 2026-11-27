import React, { useEffect, useState } from "react";
import Background from "../../components/ui/Background";
import Navbar from "./Navbar";
import Struggle from "./Struggle";
import Features from "./Features";
import LearningPath from "./LearningPath";
import FAQ from "./FAQ";
import Footer from "./Footer";
import Hero from "./Hero";

export default function LandingPage() {
  return (
    <>
      {/* <CrosshairCursor /> */}

      <main className="relative w-full overflow-hidden bg-[#080d1a]">
        <Background />

        <Hero />

        <Struggle />

        <LearningPath />

        <Features />

        <FAQ />
      </main>
    </>
  );
}
