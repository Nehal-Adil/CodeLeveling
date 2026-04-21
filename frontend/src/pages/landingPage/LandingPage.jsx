import React from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import Background from "../../components/ui/Background";
import Hero from "../../components/ui/Hero";
import ScrollHint from "../../components/ui/ScrollHint";
import Navbar from "./Navbar";

export default function LandingPage() {
  return (
    <>
      {/* <CrosshairCursor /> */}

      <main className="relative min-h-screen w-full overflow-hidden bg-[#080d1a]">
        <Background />

        <Navbar />

        <LandingNavbar />

        <Hero />

        <ScrollHint />

        {/*

      <main
        className="relative min-h-screen overflow-hidden"
        style={{ backgroundColor: "#080d1a" }}
      >
        <Background />
        <Navbar />
        <Hero />
        <TagStrip />
        <ScrollHint />
      </main> */}
      </main>
    </>
  );
}
