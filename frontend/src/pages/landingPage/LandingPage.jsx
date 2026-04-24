import React from "react";
import Background from "../../components/ui/Background";
import Navbar from "./Navbar";
import Struggle from "./Struggle";
import Hero from "./Hero";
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

        <Navbar />

        <Hero />

        <Struggle />

        <LearningPath />

        <Features />

        <FAQ />

        <Footer />
      </main>
    </>
  );
}
