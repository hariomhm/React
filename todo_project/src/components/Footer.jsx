import React from "react";
import Navlinks from "./Navlinks";

const Footer = () => {
  return (
    <div className="flex justify-around w-full bg-olive-700 py-3 shadow-md static bottom-0 text-slate-700 dark:bg-slate-700 dark:text-white">
      <div>
        <img src="/vite.svg" alt="logo" className="w-16" />
      </div>
      <div>Copyright © 2025 ToDo Labs Inc. · Trademark Policy</div>
      <ul className="flex flex-col gap-1 ">
        <li className="font-bold">Contact</li>
        <Navlinks />
      </ul>
    </div>
  );
};

export default Footer;
