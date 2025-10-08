import React from "react";
import { NavLink } from "react-router";
import "./Navbar.css";

const Navbar = () => {
  const Link = (
    <>
      <NavLink to="/">
        <li className="m-2">Home</li>
      </NavLink>
      <NavLink to="/wishlist">
        <li className="m-2">Wishlisted Books</li>
      </NavLink>
      <NavLink to="/booklissst">
        <li className="m-2">Pages to Read</li>
      </NavLink>
    </>
  );
  return (
    <div className="work-sans">
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {Link}
            </ul>
          </div>
          <NavLink className="text-2xl font-bold">Book Vibes</NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{Link}</ul>
        </div>
        <div className="navbar-end gap-2">
          <a className="btn bg-[#23BE0A] text-white rounded-[8px]">Sign in</a>
          <a className="btn bg-[#59C6D2] text-white rounded-[8px]">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
