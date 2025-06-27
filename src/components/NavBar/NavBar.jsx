import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpg";
import AccountDropdown from "../AccountDropdown/AccountDropdown";
import MobileDropdown from "../mobileDropdown/mobileDropdown";
import { useAuth } from "../../context/AuthContext";

// const pages = ["Home", "Services", "About Us", "Doctors", "Contact", "Gallery"];
const pages = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/aboutUs" },
  { name: "Doctors", path: "/doctors" },
  { name: "Contact", path: "/contact" },
  { name: "Gallery", path: "/gallery" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn, openAuthModal } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="bg-transparent backdrop-blur-sm w-full z-50 shadow-none mt-3 ">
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
                key={page.name}
                className={`text-lg font-medium cursor-pointer ${
                  location.pathname === page.path
                    ? "text-black font-semibold"
                    : "text-[#616161] hover:text-black"
                } hover:text-black transition`}
                onClick={() => navigate(page.path)}
              >
                {page.name}
              </button>
            ))}
          </div>

          {/* Buttons */}
          {isLoggedIn ? (
            <div className="flex gap-5  md:gap-3 xl:gap-8 font-medium mr-5 md:mr-10">
              <button className=" bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
                <span className="inline lg:hidden"> Book Now</span>
                <span className="hidden lg:inline">Book Appointment</span>
              </button>
              <AccountDropdown />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:gap-5 xl:gap-8 font-medium mr-5 md:mr-10">
              <button
                className=" bg-[#1E1874] text-white rounded-xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer"
                onClick={() => openAuthModal("login")}
              >
                Login
              </button>
              <button
                className=" border border-[#1a1787] text-black rounded-xl w-full py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer"
                // onClick={() => openAuthModal("verifyOtp")}
                onClick={() => openAuthModal("register")}
              >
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
