import React from "react";
import { NavLink } from "react-router";

const Navlinks = () => {
  return (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/projects"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          Projects
        </NavLink>
      </li>
      <li>
        <NavLink>Contact Us</NavLink>
      </li>
    </>
  );
};

export default Navlinks;
