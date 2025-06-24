import React from "react";
import img1 from "../../../assets/aboutUs/img1.png";
import img2 from "../../../assets/aboutUs/img2.png";
import ellipse from "../../../assets/ellipse.png";
import { MdOutlineStar } from "react-icons/md";

const aboutUs = () => {
  return (
    <div className="px-2 md:px-6 lg:px-12">
      <section className="grid grid-cols-2 grid-rows-2  md:h-screen md:min-h-[650px] gap-x-2">
        {/* Left - Image with Ellipse */}
        <div className="md:row-span-2 flex items-center justify-center relative md:py-0 ">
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

        <div className="max-w-xl mx-auto text-left md:mt-28 flex flex-col justify-center md:justify-end">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-black">
            Welcome To
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mt-2 leading-tight sm:leading-[1.2]">
            Sparsh Skin Clinic
          </h1>
        </div>

        <div className="col-span-2 md:col-span-1 text-lg sm:text-xl  mt-4 leading-relaxed text-gray-700 flex flex-col items-start justify-start">
          <h2 className="flex md:hidden font-bold">About Us</h2>
          <p className="text-left">
            We are known for the best treatment options for leprosy, veneral
            diseases and various other skin, nail and hair problems. We, at
            Sparsh clinic, aim to treat out with advanced technology at
            affordable prices, thus serve as one stop shop for all your skin,
            hair, cosmetic and ventral concerns.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-rows-2 md:h-screen md:min-h-[650px] gap-x-2 pb-7 md:pb-0">
        <div className="col-span-1 row-span-1 md:col-span-1 md:row-span-1 max-w-xl mx-auto text-left md:mt-28 flex flex-col justify-center md:justify-end">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-black">
            Know Our Team
          </h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mt-2 leading-tight sm:leading-[1.2]">
            Dr. Harsh Rewatkar
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-gray-700">
            (MBBS, DVD)
          </p>
        </div>
 
        <div className="col-span-1 row-span-1 md:row-span-2 flex items-end justify-center relative py-10 md:py-0 ">
          <div className="relative bottom-0 w-full max-w-lg overflow-hidden">
            {/* Foreground image */}
            <img src={img2} alt="Main" className="w-full z-10 max-h-full" />
          </div>
        </div>

        <div className="col-span-2 row-span-1 md:col-span-1 md:row-span-1 flex text-white justify-around md:justify-self-auto gap-4 md:gap-10 mt-2 ">
          <div className=" bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3 h-fit">
            <p className="font-bold">Experience</p>
            <p className="font-semibold text-lg sm:text-2xl">15 Yrs+</p>
          </div>
          <div className="bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3 h-fit">
            <p className="font-bold">Patients</p>
            <p className="font-semibold text-lg sm:text-2xl">20,000+</p>
          </div>
          <div className="relative bg-[#C1A2AC] text-base sm:text-lg flex flex-col items-center justify-center rounded-2xl w-32 py-3 h-fit">
            <div className="absolute sm:-top-8 -top-5 sm:-left-8 -left-5 text-5xl sm:text-7xl text-[#F1FF28]">
              <div className="relative">
                <MdOutlineStar />
                <span className="absolute inset-0 flex items-center justify-center text-black text-base sm:text-xl font-bold ">
                  5
                </span>
              </div>
            </div>

            <p className="font-bold ">Review</p>
            <p className="font-semibold text-lg sm:text-2xl">3000+</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default aboutUs;