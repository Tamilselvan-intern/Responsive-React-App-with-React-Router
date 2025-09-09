import React, { useState } from "react";
import "./index.css";
import logo1 from "./assets/logo.webp";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  let [menuOpen, setMenuopen] = useState(false);
  return (
    <div className="Nav bg-amber-400 sm:none">
      <img
        src={logo1}
        className="hidden sm:hidden  lg:inline-block w-35"
        alt=""
      />

      <ul className="rounded-xl bg-amber-100">
         <li className="list-item">
        <NavLink to={"/"} className={({isActive})=> isActive ? "border-b-2 border-red-500": "" }>
         Home
        </NavLink>
        </li>

 <li className="list-item">
        <NavLink to={"/contact"} className={({isActive})=> isActive ? "border-b-2 border-red-500": ""}>
         Contact
        </NavLink>

</li>



        <li className="list-item">
        <NavLink to={"/about"} className={({isActive})=> {
          return isActive ? "border-b-2 border-red-500": ""
        }}>
           About
        </NavLink> </li>

        <li className="list-item">
          <NavLink
            to={"/packages"}
            className={({ isActive }) => {
             return isActive ? "border-b-2 border-red-500" : "";
            }}
          >
            Packages
          </NavLink>
        </li>

      </ul>

      <Link to={"/register"}>
        <button className="btn">Register</button>
      </Link>

      <button
        className="amperger"
        onClick={() => {
          setMenuopen(!menuOpen);
        }}
      >
        ☰
      </button>

      {menuOpen && (
        <ul className="absolute top-[100px] left-0 w-full bg-amber-100 flex flex-col items-center gap-4 p-6 lg:hidden shadow-md">
          <li className="px-4 py-2">Home</li>
          <li className="px-4 py-2">Contact</li>
          <li className="px-4 py-2">Packages</li>
          <li className="px-4 py-2">About</li>
          <button className="px-6 py-3 rounded-xl bg-sky-400 text-white text-lg">
            Register
          </button>
        </ul>
      )}
    </div>
  );
};

export default Nav;
