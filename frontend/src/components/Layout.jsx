import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./index";
import Background from "./ui/Background";

function Layout() {
  return (
    <div className="w-full bg-[#080d1a]">
      {/* <Background /> */}
      <Navbar />
      <Outlet />
    </div>
  );
}

export default Layout;
