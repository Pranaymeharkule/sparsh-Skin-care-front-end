import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import logo from "../../assets/logo.jpg";
import AccountDropdown from "../AccountDropdown/AccountDropdown";

const pages = ["Home", "Services", "About Us", "Doctors", "Contact", "Gallery"];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-transparent backdrop-blur-sm w-full fixed top-0 z-50 shadow-none mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="Logo" className="h-12 mr-2" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {pages.map((page) => (
            <button
              key={page}
              className={`text-base font-medium ${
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
        <div className="hidden md:flex gap-3 font-medium">
          <button className="bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-sm font-medium">
            Book Appointment
          </button>
          <AccountDropdown/>
          {/* <button className="border-2 border-[#1E1874] rounded-xl px-4 py-2 flex items-center gap-2 text-sm  font-medium">
            <FaUserCircle size={18} />
            Account
          </button> */}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <FaBars size={22} className="text-[#616161]" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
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
      )}
    </nav>
  );
};

export default Navbar;
