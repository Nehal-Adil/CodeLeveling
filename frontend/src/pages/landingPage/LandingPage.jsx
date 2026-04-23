import React from "react";
import Background from "../../components/ui/Background";
import Navbar from "./Navbar";
import Struggle from "./Struggle";
import Hero from "../../components/ui/Hero";
import ScrollHint from "../../components/ui/ScrollHint";
import Features from "./Features";

export default function LandingPage() {
  return (
    <>
      {/* <CrosshairCursor /> */}

      <main className="relative w-full overflow-hidden bg-[#080d1a]">
        <Background />

        <Navbar />

        <Hero />

        <ScrollHint />

        <Struggle />

        <Features />
      </main>
    </>
  );
}
