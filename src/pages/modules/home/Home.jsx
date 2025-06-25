import React from "react";
import img1 from "../../../assets/home/img1.png";
import img2 from "../../../assets/home/img2.png";
import img3 from "../../../assets/home/img3.png";
import img4 from "../../../assets/home/img4.png";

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
  return (
    <div className="bg-transparent backdrop-blur-sm min-h-screen p-4 mt-20 px-3 md:px-6 mx-12">
      {/* Hero Section */}
      <section className="relative bg-[#dab6c4] rounded-xl flex flex-col-reverse md:flex-row items-center md:items-stretch justify-between md:min-h-[35rem]  overflow-hidden px-4 lg:px-10">
        {/* Left: Text Content */}
        <div className="w-full md:w-1/2 text-white flex flex-col justify-center px-6 py-10 sm:px-8 md:px-10 text-left">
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
            <button className=" bg-[#1E1874] text-white rounded-2xl px-4 py-2 hover:bg-[#11116c] text-base font-medium cursor-pointer">
              Book Appointment
            </button>
            <button className=" border border-[#1a1787] text-white rounded-xl py-2 px-4 flex items-center justify-center gap-2 text-base cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Hero Image */}
        <div
          className=" 1absolute top-0 right-0 w-1/2 h-full transform -scale-x-100 z-0"
          style={{
            backgroundImage: `url(${img1})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></div>
        {/* <div
          className="hidden md:block absolute top-0 right-0 w-1/2 h-full transform -scale-x-100"
          style={{
            backgroundImage: `url(${img1})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "",
          }}
        ></div> */}
      </section>

      {/* Services Section */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
          Our Specialized Services
        </h2>
        <p className="text-gray-600 mt-2 max-w-85 mx-auto">
          Comprehensive dermatological and cosmetic treatments tailored to your
          unique needs
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#B49190] rounded-2xl overflow-hidden text-white hover:shadow-lg transition-all"
            >
              {/* Title bar */}
              <div className="flex  items-center px-4 py-3">
                <h3 className="text-xl sm:text-2xl font-semibold">
                  {service.title}
                </h3>
                <span className="text-2xl px-3 sm:text-2xl w-bold size-[32px]">
                  ↗
                </span>
              </div>

              <div className="bg-[#FEEBE4] h-64 flex ml-5 mr-5 mb-5 mt-5 rounded-2xl items-center justify-center overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full object-cover mx-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
