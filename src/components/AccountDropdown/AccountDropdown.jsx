import React, { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import account_svg from "../../assets/icon/account.svg";

const AccountDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="border-0 lg:border border-[#1a1787] text-black rounded-xl w-full py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer"
      >
        {/* <FaUserCircle size={18} /> */}
        <img src={account_svg} alt="Account Icon" className="" />
        <span className="hidden lg:inline">Account</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white rounded-md z-50 px-2">
          <ul className="py-2 text-gray-700">
            <li className="px-4 py-2 cursor-pointer bg-[#FEEBE4] hover:bg-[#FFD0D0] mb-1 rounded-md">
              Profile
            </li>
            <li className="px-4 py-2 cursor-pointer bg-[#FEEBE4] hover:bg-[#FFD0D0] rounded-md">
              Appointments
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default AccountDropdown;
