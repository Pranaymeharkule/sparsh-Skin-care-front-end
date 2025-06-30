import React, { useState, useRef, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MobileDropdown = ({ setMobileMenuOpen, mobileMenuOpen, pages }) => {
  const dropdownRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setMobileMenuOpen]);

  return (
    <div className="relative md:hidden ml-3 z-100 " ref={dropdownRef}>
      {/* Hamburger Button */}

      <button
        className="flex items-center justify-center bg-white rounded-xl px-4 py-4"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <div className="relative w-5 h-5">
          <span
            className={`absolute h-[0.2rem] w-full bg-black transition-all duration-300 ease-in-out right-0 rounded-full ${
              mobileMenuOpen ? "rotate-45 top-2.5" : "top-0"
            }`}
          />
          <span
            className={`absolute h-[0.2rem] w-full bg-black transition-all duration-300 ease-in-out right-0 rounded-full ${
              mobileMenuOpen ? "opacity-0" : "top-2"
            }`}
          />
          <span
            className={`absolute h-[0.2rem] w-full bg-black transition-all duration-300 ease-in-out right-0 rounded-full ${
              mobileMenuOpen ? "-rotate-45 top-2.5" : "top-4"
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-md z-100 px-2">
          <ul className="py-2 ">
            {/* Navigation Pages */}
            {pages.map((page) => (
              <li
                key={page.name}
                className="px-4 py-2 cursor-pointer bg-[#FEEBE4] hover:bg-[#FFD0D0] mb-1 rounded-md"
                onClick={() => {
                  navigate(page.path);
                  setMobileMenuOpen(false);
                }}
              >
                {page.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MobileDropdown;
