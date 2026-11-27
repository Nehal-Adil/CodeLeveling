import React from "react";
import { logo_1, instagram, facebook, x, linkedin } from "../../assets/assets";
import {
  CodeXml,
  Contact,
  ExternalLink,
  HomeIcon,
  Link,
  Link2Icon,
  NotebookPen,
  Users2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  const iconStyles =
    "border-cyan-300 border-2 h-10 w-10 rounded-full border bg-transparent text-white p-1.5 hover:border-white";

  const hrStyles = "mx-auto my-4 h-2 w-[90%] text-center text-gray-400";

  return (
    <footer className="bg-black/30 space-y-6 py-4">
      <div className="">
        {/* LOGO + LINKS */}
        <div className="flex flex-col items-center justify-center gap-6 px-12 md:flex-row md:justify-between">
          <div className="flex items-center">
            <img
              alt="logo"
              src={logo_1}
              className="w-56 bg-black/60 backdrop-blur-md hover:rotate-6 transition-all duration-200 rounded-full"
            />
            <div className="ml-6">
              <h1
                className="font-orbitron font-black text-2xl tracking-widest text-cyan-400"
                style={{ textShadow: "0 0 20px rgba(0,245,255,0.35)" }}
              >
                CODE<span className="text-amber-400">//</span>LEVELING
              </h1>
              <p className="font-jetbrains-mono text-md text-slate-100 w-[440px]">
                Level up you coding skills with Code Leveling. Master the art of
                algorithmic thinking and build your coding confidence.
              </p>
            </div>
          </div>

          <div className="mb-6 flex gap-4 pr-8">
            <img src={instagram} alt="" className={`${iconStyles}`} />
            <img src={facebook} alt="" className={`${iconStyles}`} />
            <img src={x} alt="" className={`${iconStyles}`} />
            <img src={linkedin} alt="" className={`${iconStyles}`} />
          </div>
        </div>

        <hr className={`${hrStyles}`} />

        {/* NEWSLETTER */}
        <div className="flex items-center w-[90%] mx-auto justify-between">
          <div className="flex flex-col items-center space-y-2.5 text-white md:items-start md:space-y-4">
            <h2 className="font-dm-sans text-lg capitalize">
              Get the latest news and updates
            </h2>
            <h1 className="font-orbitron text-2xl font-bold uppercase">
              stay updated
            </h1>
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-700 rounded-lg px-4 py-2 focus:outline-1 focus:outline-cyan-400"
            />

            <button className="bg-cyan-500 rounded-md px-10 py-2 font-semibold hover:bg-cyan-600 hover:text-white hover:shadow-xl">
              Subscribe
            </button>
          </div>
          <div className="flex flex-col items-start justify-center gap-4 text-white mr-10">
            <h2 className="font-jetbrains-mono text-xl underline underline-offset-2 decoration-1">
              Quick Links
            </h2>
            <div className="flex flex-col space-y-2.5">
              <a
                href="#home"
                className="flex gap-2 hover:text-cyan-400"
                onClick={() => navigate("/")}
              >
                <HomeIcon size={24} />
                <span>Home</span>
              </a>
              <button className="flex gap-2 hover:text-cyan-400">
                <CodeXml size={24} />
                <span>Problems</span>
              </button>
              <button
                className="flex gap-2 hover:text-cyan-400"
                onClick={() => navigate("/login")}
              >
                <Users2 size={24} />
                <span>Login</span>
              </button>
              <button
                className="flex gap-2 hover:text-cyan-400"
                onClick={() => navigate("/contactus")}
              >
                <Contact size={24} />
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>

        <hr className={`${hrStyles}`} />

        {/* CONTACT US */}
        <div className="flex gap-8 text-white w-[90%] mx-auto">
          <p className="">© Code Leveling All Rights Reserved.</p>
          <h4 className="group flex hover:text-cyan-400/70 uppercase cursor-pointer">
            <span>terms and conditions</span>
            <ExternalLink
              size={20}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            />
          </h4>
          <h4 className="group flex hover:text-cyan-400/60 uppercase cursor-pointer">
            <span>privacy policy</span>
            <ExternalLink
              size={20}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            />
          </h4>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
