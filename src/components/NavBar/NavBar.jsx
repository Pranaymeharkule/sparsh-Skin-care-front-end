import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import logo from "../../assets/logo.jpg";
import AccountDropdown from "../AccountDropdown/AccountDropdown";
import MobileDropdown from "../mobileDropdown/mobileDropdown";

const pages = ["Home", "Services", "About Us", "Doctors", "Contact", "Gallery"];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-transparent backdrop-blur-sm w-full fixed top-0 z-50 shadow-none mt-3 ">
      <div className="max-w-[90rem] mx-auto px-4 lg:px-10 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="mr-7 lg:mr-10 h-16">
          <img src={logo} alt="Logo" className="h-16 w-auto" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 justify-end gap-5 xl:gap-10 items-center">
          {/* Navigation Links */}
          <div className="flex gap-5 xl:gap-10">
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
          <div className="flex gap-5 xl:gap-10 font-medium">
            <button className="inline lg:hidden bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
              Book Now
            </button>

            <button className="hidden lg:inline bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
              Book Appointment
            </button>
            <AccountDropdown />
          </div>
        </div>

        {/* Mobile menu button */}
        <MobileDropdown setMobileMenuOpen={setMobileMenuOpen} mobileDropdown={mobileMenuOpen} pages={pages} />
        {/* <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <FaBars size={22} className="text-[#616161]" />
          </button>
        </div> */}
      </div>

      {/* Mobile Menu */}
      {/* {mobileMenuOpen && (
        <div className="md:hidden bg-white py-4 px-6 space-y-4">
          {pages.map((page) => (
            <div
              key={page}
              className={`text-center text-3xl font-medium ${
                page === "About Us" ? "text-black font-bold" : "text-[#616161]"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {page}
            </div>
          ))}

          <div className="flex flex-col items-center gap-3 mt-4">
            <button className="bg-[#1E1874] text-white rounded-md w-full py-2 hover:bg-[#11116c] text-sm">
              Book Appointment
            </button>
            <button className="border border-[#1a1787] text-[#1a1787] rounded-md w-full py-2 flex items-center justify-center gap-2 hover:bg-[#f2f2ff] text-sm">
              <FaUserCircle size={18} />
              Account
            </button>
          </div>
        </div>
      )} */}
    </nav>
  );
};

export default Navbar;
