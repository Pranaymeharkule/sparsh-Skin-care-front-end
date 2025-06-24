import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import logo from "../../assets/logo.jpg";
import AccountDropdown from "../AccountDropdown/AccountDropdown";
import MobileDropdown from "../mobileDropdown/mobileDropdown";

const pages = ["Home", "Services", "About Us", "Doctors", "Contact", "Gallery"];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <nav className="bg-transparent backdrop-blur-sm w-full block md:fixed top-0 z-50 shadow-none mt-3 ">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-10 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="mr-7 lg:mr-10 h-16">
          <img src={logo} alt="Logo" className="h-16 w-auto" />
        </div>

        {/* Desktop Menu */}
        <div className="flex flex-1 justify-end gap-3 md:gap-5 xl:gap-8 items-center">
          {/* Navigation Links */}
          <div className="hidden md:flex gap-3 md:gap-5 xl:gap-8">
            {pages.map((page) => (
              <button
                key={page}
                className={`text-lg font-medium cursor-pointer ${
                  page === "About Us"
                    ? "text-black font-semibold"
                    : "text-[#616161]"
                } hover:text-black transition`}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Buttons */}
          {loggedIn ? (
            <div className="flex gap-5  md:gap-3 xl:gap-8 font-medium mr-5 md:mr-10">
              <button className=" bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
                <span className="inline lg:hidden"> Book Now</span>
                <span className="hidden lg:inline">Book Appointment</span>
              </button>
              <AccountDropdown />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:gap-5 xl:gap-8 font-medium mr-5 md:mr-10">
              <button className=" bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
                Login
              </button>
              <button className=" border border-[#1a1787] text-black rounded-xl w-full py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer">
                SignUp
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <MobileDropdown
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          pages={pages}
        />
      </div>
    </nav>
  );
};

export default Navbar;
