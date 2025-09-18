import React from "react";
import { BsCart3 } from "react-icons/bs";

import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <div className="bg-green-100 mx-auto flex justify-between items-center px-6 py-3 fixed top-0 z-20 w-full border border-gray-400 shadow-xl lg:px-[180px]">
        {/* Logo section */}
        <img src={logo} alt="" className="md:w-52 w-40" />
        <nav className="flex gap-5">
          <ul className="text-xl font-semibold md:flex items-center gap-7 hidden">
            <Link to={"/"}>
              <li>Home</li>
            </Link>
            <Link to={"/shop"}>
              <li>Shop</li>
            </Link>
            <Link to={"/about"}>
              <li>About</li>
            </Link>
            <Link to={"/contact"}>
              <li>Contact</li>
            </Link>
          </ul>
          <BsCart3 className="w-6 h-6" />
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
