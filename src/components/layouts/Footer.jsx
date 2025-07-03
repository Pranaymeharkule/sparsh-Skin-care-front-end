import React from "react";

import { Link } from "react-router-dom";
import DialIcon from "../icons/footerIcons/DialIcon";
import LocationIcon from "../icons/footerIcons/LocationIcon";

const Footer = () => {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/aboutUs" },
    { label: "Book an Appointment", path: "/appointment" },
    { label: "Our Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact Page", path: "/contact" },
  ];
  return (
    <footer className="bg-white text-black px-6 md:px-16 lg:px-24 pt-10 md:pb-10 z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 gap-x-16 lg:gap-x-28 text-left  md:text-base">
        {/* About Us (2 columns) */}
        <div className="flex flex-col justify-center ">
          <h3 className="font-semibold text-lg mb-4">About us</h3>
          <p>
            Sparsh Skin & Hair clinic is situated in the heart of the city and
            has been providing outstanding services for almost a decade.
          </p>
        </div>

        {/* Services (1 column) */}

        <div className=" ">
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <ul className="md:space-y-1 flex md:block gap-x-4 md:gap-x-8 flex-wrap">
            {navItems.map((item) => (
              <li key={item.label} className="mb-3">
                <Link
                  to={item.path}
                  className="cursor-pointer hover:underline text-black"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Branches (2 columns) */}
        <div className=" ">
          <h3 className="font-semibold text-lg mb-2">Our Branches</h3>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-x-8 md:gap-x-0">
            {/* Nagpur */}
            <div className="mb-4">
              <h4 className="font-semibold mb-2">• Nagpur Branch</h4>
              <div className="flex items-center gap-2 not-first:mb-2">
                <DialIcon className="text-base mr-1" />
                <span>7387-380-010</span>
              </div>
              <div className="flex items-start gap-2 mb-2 ">
                <LocationIcon className="text-xl" />
                <span>
                  Reshim Bagh Chowk, Siraspeth, <br />
                  Nagpur, Maharashtra 440024
                </span>
              </div>
            </div>

            {/* Umred */}
            <div>
              <h4 className="font-semibold mb-2">• Umred Branch</h4>
              <div className="flex items-center gap-2 mb-2 ">
                <DialIcon className="text-xs mr-1" />
                <span>9767-970-112</span>
              </div>
              <div className="flex items-start gap-2 mb-2 text-base">
                <LocationIcon className="text-xl" />
                <span>35, Bypass Square, Vikas Colony, Umred</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
