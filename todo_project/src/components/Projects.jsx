import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Projects = () => {
  return (
    <div className="w-full h-screen flex justify-center p-5 bg-white text-slate-700  dark:bg-slate-700 dark:text-white">
      <ol className="w-2/3 h-fit grid grid-cols-3 gap-5 mt-5 bg-white  text-slate-700  dark:bg-slate-700 dark:text-white">
        <li className="w-full border border-slate-300 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out">
          <NavLink
            to="/projects/todolist"
            className="block w-full h-full p-3"
          >
            Todo
          </NavLink>
        </li>
        <li className="w-full border border-slate-300 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out">
          <NavLink
            to="/projects/passwordgenerater"
            className="block w-full h-full p-3"
          >
            Password Generater
          </NavLink>
        </li>
        <li className="w-full border border-slate-300 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out">
          <NavLink
            to="/projects/currencyconverter"
            className="block w-full h-full p-3"
          >
            Currency Converter
          </NavLink>
        </li>
        <li className="w-full border border-slate-300 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out">
          <NavLink
            to="/projects/todolist"
            className="block w-full h-full p-3"
          >
            Todo
          </NavLink>
        </li>
        <li className="w-full border border-slate-300 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-200 ease-in-out">
          <NavLink
            to="/projects/todolist"
            className="block w-full h-full p-3"
          >
            Todo
          </NavLink>
        </li>
      </ol>
    </div>
  );
};

export default Projects;
