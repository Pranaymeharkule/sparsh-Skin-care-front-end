import React, { useState, useRef, useEffect } from "react";
import { FaBars } from "react-icons/fa";

const MobileDropdown = ({ setMobileMenuOpen, mobileMenuOpen, pages }) => {
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      console.log(event.target);
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setMobileMenuOpen]);

  return (
    <div className="relative md:hidden" ref={dropdownRef}>
      {/* Hamburger Button */}
      <button
        className="flex items-center justify-center bg-white rounded-xl px-4 py-4 "
        onClick={() => {
          setMobileMenuOpen(!mobileMenuOpen);
        }}
      >
        <FaBars className="text-xl"/>
      </button>

      {/* Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-md z-50 px-2">
          <ul className="py-2 ">
            {/* Navigation Pages */}
            {pages.map((page) => (
              <li
              key={page.name}
                className="px-4 py-1 cursor-pointer bg-[#FEEBE4] hover:bg-[#FFD0D0] mb-1 rounded-md"
                onClick={() => setMobileMenuOpen(false)}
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
