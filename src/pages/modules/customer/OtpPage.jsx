import React, { useState, useEffect } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";

export default function OtpPage() {


  return (
   <div className="w-full max-w-lg p-16 mx-auto bg-[#ffdbce] rounded-xl shadow-md min-h-[500px] relative flex flex-col">

      <button className="absolute top-4 right-4 text-indigo-900 hover:text-indigo-700" aria-label="Close">
        <IoIosCloseCircleOutline color="black" size={24} />
      </button>
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-center mb-3">Verify Phone Number</h2>

        <p className="text-center text-gray-600 mb-6">
          Code sent to <span className="font-bold ">7718952144</span>. Please enter the code below.
        </p>

        <label htmlFor="otp" className="block text-sm mb-2 font-medium">
          Enter OTP
        </label>
        <input
          type="text"
         
          placeholder="Enter OTP"
          className="w-full px-4 py-2  border-none focus:outline-none bg-gray-100 rounded mb-6 "
        />

        <button className="w-full bg-indigo-900 text-white py-2 rounded font-semibold mb-6 hover:bg-indigo-800 transition">
          Continue
        </button>

        <p className="text-center text-sm ">
          Didn’t receive code?<br />
         
              Resend code in 00:00 
          
            <button
             
              className="text-indigo-800 font-bold mx-1 cursor-pointer"
            >
              Resend code
            </button>
      
        </p>
      </div>
    </div>
  );
}
