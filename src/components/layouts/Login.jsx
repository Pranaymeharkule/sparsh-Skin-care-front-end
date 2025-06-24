
import React from 'react';
import { IoIosCloseCircleOutline } from 'react-icons/io';

export default function Login() {
  return (
    <div className="w-full max-w-lg p-16 mx-auto bg-[#ffdbce] rounded-xl shadow-md min-h-[500px] relative flex flex-col">
    
      <button className="absolute top-4 right-4 text-indigo-900 hover:text-indigo-700" aria-label="Close">
        <IoIosCloseCircleOutline size={28} />
      </button>

      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-center">Log In</h2>
        <p className="text-center text-gray-500 mb-6">Please Log in to your Account</p>

        <label className="block text-sm mb-2">Phone Number</label>
        <input
          type="text"
          placeholder="Enter Phone Number"
          className="w-full px-4 py-2 focus:outline-none bg-gray-100 rounded mb-4"
        />

        <button className="w-full bg-indigo-900 text-white py-2 rounded font-semibold hover:bg-indigo-800 transition">
          Get OTP
        </button>
      </div>
    </div>
  );
}
