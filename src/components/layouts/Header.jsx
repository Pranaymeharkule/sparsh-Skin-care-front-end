import React from "react";
import { FiMenu } from "react-icons/fi";
import { useNavigate } from "react-router-dom"; // 👈 import this
import { FaRegBell } from "react-icons/fa6";
import { FaRegUserCircle, FaChevronDown, FaUserCircle } from "react-icons/fa";
import Navbar from "../NavBar/NavBar";

export default function Header() {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/profile");
  };

  return (
    <header className="h-16 flex items-center px-6 md:px-6">
 <Navbar/>
    </header>
  );
}

      // <div className="flex space-x-6 text-gray-700 font-medium text-sm">
      //   <a href="#" className="hover:text-blue-800">
      //     Home
      //   </a>
      //   <a href="#" className="hover:text-blue-800">
      //     Services
      //   </a>
      //   <a href="#" className="font-semibold text-black">
      //     About Us
      //   </a>
      //   <a href="#" className="hover:text-blue-800">
      //     Doctors
      //   </a>
      //   <a href="#" className="hover:text-blue-800">
      //     Contact
      //   </a>
      //   <a href="#" className="hover:text-blue-800">
      //     Gallery
      //   </a>
      // </div>

      // {/* Right Buttons */}
      // <div className="flex items-center space-x-4">
      //   <button className="bg-indigo-900 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-800 transition">
      //     Book Appointment
      //   </button>
      //   <button className="flex items-center border border-indigo-900 text-indigo-900 px-3 py-2 rounded-full text-sm font-medium hover:bg-indigo-100 transition">
      //     <FaUserCircle className="mr-2 text-lg" />
      //     Account
      //   </button>
      // </div>