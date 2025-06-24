import React, { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { FaBars } from "react-icons/fa";

const MobileDropdown = ({ setMobileMenuOpen, mobileMenuOpen, pages }) => {
  const dropdownRef = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log(event.target)
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setMobileMenuOpen]);

  return (
    <div className="relative md:hidden mr-8" ref={dropdownRef}>
      {/* Hamburger Button */}
      <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        <FaBars size={22} className="text-[#616161]" />
      </button>

      {/* Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute right-0 top-12 bg-white shadow-lg rounded-md w-64 p-6 space-y-4 z-50">
          {/* Navigation Pages */}
          {pages.map((page) => (
            <div
              key={page}
              className={`text-center text-xl font-medium ${
                page === "About Us" ? "text-black font-bold" : "text-[#616161]"
              } hover:text-black transition`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {page}
            </div>
          ))}

          {/* Buttons */}
          <div className="flex flex-col gap-3 mt-4">
            <button className="bg-[#1E1874] text-white rounded-md py-2 hover:bg-[#11116c] text-sm">
              Book Appointment
            </button>
            <button className="border border-[#1a1787] text-[#1a1787] rounded-md py-2 flex items-center justify-center gap-2 hover:bg-[#f2f2ff] text-sm">
              <FaUserCircle size={18} />
              Account
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileDropdown;
