import React from "react";
import { IoCallOutline } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="bg-white text-black px-6 md:px-24 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 gap-x-28 text-left text-sm md:text-base">
        {/* About Us (2 columns) */}
        <div className=" ">
          <h3 className="font-semibold text-lg mb-2">About us</h3>
          <p>
            Sparsh Skin & Hair clinic is situated in the heart of the city and
            has been providing outstanding services for almost a decade.
          </p>
        </div>

        {/* Services (1 column) */}

        <div className=" ">
          <h3 className="font-semibold text-lg mb-2">Services</h3>
          <ul className="space-y-1">
            {[
              "Home",
              "About Us",
              "Book an Appointment",
              "Our Services",
              "Gallery",
              "Contact Page",
            ].map((item) => (
              <li
                key={item}
                className=" cursor-pointer mb-2"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Our Branches (2 columns) */}
        <div className=" ">
          <h3 className="font-semibold text-lg mb-2">Our Branches</h3>

          {/* Nagpur */}
          <div className="mb-4">
            <h4 className="font-semibold mb-2">• Nagpur Branch</h4>
            <div className="flex items-center gap-2 not-first:mb-2">
              <IoCallOutline className="text-base" />
              <span>7387-380-010</span>
            </div>
            <div className="flex items-start gap-2 mb-2 ">
              <CiLocationOn className="text-xl" />
              <span>
                Reshim Bagh Chowk, Siraspeth, <br />
                Nagpur, Maharashtra 440024
              </span>
            </div>
          </div>

          {/* Umred */}
          <div>
            <h4 className="font-semibold mb-2">• Umred Branch</h4>
            <div className="flex items-center gap-2 mb-2 text-sm">
              <IoCallOutline className="text-base" />
              <span>9767-970-112</span>
            </div>
            <div className="flex items-start gap-2 mb-2 text-sm">
              <CiLocationOn className="text-xl" />
              <span>35, Bypass Square, Vikas Colony, Umred</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
