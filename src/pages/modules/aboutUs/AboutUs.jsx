import React from "react";
import img1 from "../../../assets/aboutUs/img1.png";
import img2 from "../../../assets/aboutUs/img2.png";
import ellipse from "../../../assets/ellipse.png";
import { MdOutlineStar } from "react-icons/md";

const aboutUs = () => {
  return (
    <div className="px-4 md:px-6 lg:px-12">
      <section className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-screen md:min-h-[650px]">
        {/* Left - Image with Ellipse */}
        <div className="flex items-center justify-center relative py-10 md:py-0 ">
          <div className="relative w-full max-w-lg overflow-hidden">
            {/* Ellipse background */}
            <img
              src={ellipse}
              alt="Ellipse"
              className="absolute -bottom-10 w-[90%] object-contain z-0"
            />
            {/* Foreground image */}
            <img src={img1} alt="Main" className="relative w-full z-10" />
          </div>
        </div>

        {/* Right - Text Content */}
        <div className="bg-[#FCEBE5] px-4 sm:px-6 md:px-10 py-10 flex items-center">
          <div className="max-w-xl mx-auto text-left md:mt-28">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black">
              Welcome To
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mt-2 leading-tight sm:leading-[1.2]">
              Sparsh Skin Clinic
            </h1>

            <p className="text-lg sm:text-xl mt-4 leading-relaxed text-gray-700">
              We are known for the best treatment options for leprosy, veneral
              diseases and various other skin, nail and hair problems. We, at
              Sparsh clinic, aim to treat out with advanced technology at
              affordable prices, thus serve as one stop shop for all your skin,
              hair, cosmetic and ventral concerns.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-5 h-auto md:h-screen md:min-h-[650px]">
        <div className=" px-4 sm:px-6 md:px-8 py-10 flex items-center col-span-3">
          <div className="  text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black">
              Know Our Team
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mt-2 leading-tight sm:leading-[1.2]">
              Dr. Harsh Rewatkar
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed text-gray-700">
              (MBBS, DVD)
            </p>
            <div className="flex text-white gap-10 mt-2">
              <div className="bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3">
                <p className="font-bold">Experience</p>
                <p className="font-semibold text-lg sm:text-2xl">15 Yrs+</p>
              </div>
              <div className="bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3">
                <p className="font-bold">Patients</p>
                <p className="font-semibold text-lg sm:text-2xl">20,000+</p>
              </div>
              <div className="relative bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3">
                <div className="absolute -top-8 -left-8 text-5xl sm:text-7xl text-[#F1FF28]">
                  <div className="relative">
                    <MdOutlineStar />
                    <span className="absolute inset-0 flex items-center justify-center text-black text-base sm:text-xl font-bold ">
                      5
                    </span>
                  </div>
                </div>

                <p className="font-bold mt-2">Review</p>
                <p className="font-semibold text-lg sm:text-2xl">3000+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Left - Image with Ellipse */}
        <div className="flex items-end-safe relative py-10 md:py-0 col-span-2">
          <div className="relative w-full max-w-lg overflow-hidden">
            {/* Foreground image */}
            <img src={img2} alt="Main" className="w-full z-10 max-h-full" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default aboutUs;
