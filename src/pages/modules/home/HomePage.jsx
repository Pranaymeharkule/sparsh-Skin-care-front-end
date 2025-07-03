import React from "react";
import img1 from "../../../assets/home/img1.png";
import img2 from "../../../assets/home/img2.png";
import img3 from "../../../assets/home/img3.png";
import img4 from "../../../assets/home/img4.png";
import { useNavigate } from "react-router-dom";
import HomeArrowIcon from "../../../components/icons/HomeArrowIcon";


const services = [
  {
    title: "Skin Treatment",
    image: img2, // Ensure this is placed inside public/ folder
  },
  {
    title: "Hair Treatment",
    image: img4,
  },
  {
    title: "Cosmetic Procedures",
    image: img3,
  },
];

export default function SkincareClinicPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen py-4 mb-20 md:mx-4 lg:mx-10">
      {/* Hero Section */}
      <section className="relative bg-[#dab6c4] min-h-80  rounded-xl flex flex-col-reverse md:flex-row items-center md:items-stretch justify-between md:min-h-[35rem] overflow-hidden lg:px-10">
        {/* Left: Text Content */}
        <div className="hidden relative z-20 w-full text-white sm:flex flex-col justify-center px-6 py-10 sm:px-8 md:px-10 text-left">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#1E1874]">
            Aspects Defines Good
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white">
            Skincare Clinic
          </h1>
          <ul className="list-disc list-inside space-y-1 text-lg sm:text-xl text-white text-left">
            <li>Skin Treatment</li>
            <li>Antiaging & Cosmetic Services</li>
            <li>Hair Treatment</li>
            <li>Nail Treatment</li>
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full font-semibold">
            <button className=" bg-[#1E1874] text-white rounded-2xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer" onClick={() => navigate("/book-appoinment")}>
              Book Appointment
            </button>
            <button
              className=" border border-[#1a1787] text-white rounded-xl py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-left z-0 transform -scale-x-100"
          style={{
            backgroundImage: `url(${img1})`,
          }}
        ></div>
      </section>

      <div className="flex sm:hidden relative z-20 w-full text-black flex-col justify-center px-3 mt-12 text-left">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#1E1874]">
          Aspects Defines Good
        </h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 ">
          Skincare Clinic
        </h1>
        <ul className="list-disc list-inside space-y-1 text-lg sm:text-xl text-left">
          <li>Skin Treatment</li>
          <li>Antiaging & Cosmetic Services</li>
          <li>Hair Treatment</li>
          <li>Nail Treatment</li>
        </ul>

        <div className="mt-6 flex gap-4 w-full font-semibold">
          <button
            className=" border border-[#1a1787] rounded-2xl py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer w-fit"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>
          <button
            className=" bg-[#1E1874] text-white rounded-2xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer w-fit"
            onClick={() => navigate("/book-appoinment")}
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* Services Section */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
          Our Specialized Services
        </h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          Comprehensive dermatological and cosmetic treatments tailored to your
          unique needs
        </p>
        <div className=" grid grid-cols-1 md:grid-cols-3 justify-center items-center mt-8 gap-6 lg:gap-10 max-w-6xl mx-auto w-fit">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#B49190] rounded-2xl max-w-80 md:max-w-full overflow-hidden text-white hover:shadow-lg transition-all"
            >
              {/* Title bar */}
              <div className="flex justify-between px-4 pt-7">
                <h1 className=" py-2 sm:text-2xl font-semibold">
                  {service.title}
                </h1>
                <span className="h-9 ">
                  <HomeArrowIcon/>
                </span>
              </div>

              <div className="bg-[#FEEBE4] m-5 rounded-2xl overflow-hidden aspect-square">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full object-cover mx-auto aspect-square"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
