import React from "react";
import { useAuth } from "../../context/AuthContext";
import CrossCloseIcon from "../icons/bookingIcons/CrossCloseIcon";

export default function Register({
  formData,
  onChange,
  onSubmit, 
  loading
}) {
  const { closeAuthModal, openAuthModal } = useAuth();

  return (
    <div className="w-[30rem] h-[32rem] p-12 mx-auto bg-[#FFDBCE] rounded-xl shadow-md relative flex flex-col">
      <button
        className="absolute top-4 right-4 text-black cursor-pointer"
        aria-label="Close"
        onClick={closeAuthModal}
      >
        <CrossCloseIcon size={28} />
      </button>

      <form onSubmit={onSubmit} className="flex-1 flex flex-col justify-center text-base">
        <h2 className="text-3xl font-bold text-center mb-2">Register</h2>
        <p className="text-center text-gray-500 mb-6">
          Please register into your Account
        </p>

        <label className="block mb-2 text-left">Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={onChange}
          placeholder="Enter Full Name"
          className="w-full px-4 py-2 focus:outline-none bg-gray-100 rounded mb-4"
        />

        <label className="block mb-2 text-left">Gender</label>
        <div className="flex items-center px-2 mb-4 space-x-6">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={onChange}
            />
            <span>Male</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={onChange}
            />
            <span>Female</span>
          </label>
        </div>

        <label className="block mb-2 text-left">Phone Number</label>
        <input
          type="text"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={onChange}
          placeholder="Enter phone number"
          className="w-full px-4 py-2 focus:outline-none bg-gray-100 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-[#1E1874] text-white py-2 rounded font-semibold mb-4 transition cursor-pointer"
          disabled = {loading}
        >
          Get OTP
        </button>

        <p className="text-center text-sm">
          Already have an Account?{" "}
          <span
            className="text-[#1E1874] font-semibold cursor-pointer"
            onClick={() => openAuthModal("login")}
          >
            Log In
          </span>
        </p>
      </form>
    </div>
  );
}
