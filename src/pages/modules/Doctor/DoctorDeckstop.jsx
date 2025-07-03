import React from "react";
import img1 from "../../../assets/doctor/img1.png";
const DoctorProfile = () => {
  return (
    <div className="px-2 md:px-6 lg:px-12 mt-16 mb-20 md:min-h-[30rem]">
      <div className=" rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-y-4 gap-x-8 lg:gap-x-14">
        {/* Doctor Image */}
        <div className="col-span-1 lg:col-span-4">
          <img
            src={img1}
            alt="Dr. Harshal Rewatkar"
            className="rounded-2xl w-[90%] mx-auto object-cover aspect-square md:aspect-auto object-top "
          />
        </div>

        {/* Doctor Info */}
        <div className="text-left col-span-1 lg:col-span-6 sm:mx-4 md:mx-0 flex flex-col justify-center">
          {/* Name Row */}
          <div className="flex flex-col lg:flex-row ">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mt-2 leading-tight sm:leading-[1.2]">
              Dr. Harshal Rewatkar
            </h2>
          </div>

          <p className="text-md sm:text-lg md:text-xl font-semibold mt-2">
            MBBS, DVD
          </p>

          <p className="font-medium text-sm sm:text-lg md:text-xl text-[#6b7280] mb-4">
            Specialties in Dermatology & Scalpology
          </p>

          <h3 className="text-md sm:text-xl md:text-2xl font-semibold mb-2 ">
            Bio
          </h3>
          <p className="text-base md:text-lg text-gray-700 max-w-[700px]">
            Dr. Harshal Rewatkar is a renowned skin and hair specialist with
            over 15 years of experience in advanced dermatological care. He has
            successfully treated 20,000+ patients and has performed over 1,000
            hair transplants. Known for his compassionate approach, Dr. Rewatkar
            combines science with personalized care to deliver outstanding
            results.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
