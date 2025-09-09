import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Register = () => {
  return (
    <div className="templete">
      <div className="Register border border-2 h-[80vh] w-[805px]">
        <div className="flex">
          <NavLink to={"login"} className={({isActive})=>{
return isActive ? "border-b-2 border-red-500 shadow-xl" : ""
          }}><button className="p-4 w-100 text-3xl bg-amber-200 cursor-pointer">Login</button></NavLink>
          <NavLink to={"Signup"}  className={({isActive})=>{
return isActive ? "border-b-2 border-red-500 shadow-xl" : ""
          }}><button className="p-4 w-100 text-3xl bg-amber-200 cursor-pointer">Signup</button></NavLink>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default Register;
