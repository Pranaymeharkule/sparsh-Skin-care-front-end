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
    <header className="flex items-center px-6 md:px-6">
      <Navbar />
    </header>
  );
}
 
