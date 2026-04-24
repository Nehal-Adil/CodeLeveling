import React from "react";

function Link({ page, selectedPage, setSelectedPage }) {
  const lowerCasePage = page.toLowerCase().replace(/ /g, "");

  return (
    <a
      href={`#${lowerCasePage}`}
      onClick={() => setSelectedPage(lowerCasePage)}
      className={`${selectedPage === lowerCasePage ? "text-cyan-500" : ""} hover:text-cyan-300 transition duration-500`}
    >
      {page}
    </a>
  );
}

export default Link;
