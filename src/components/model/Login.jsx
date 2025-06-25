import React from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { closeAuthModal, openAuthModal } = useAuth();

  return (
    <div className="w-[30rem] h-[32rem] p-12 mx-auto bg-[#FFDBCE] rounded-xl shadow-md relative flex flex-col">
      <button
        className="absolute top-4 right-4 text-black cursor-pointer"
        aria-label="Close"
        onClick={closeAuthModal}
      >
        <IoIosCloseCircleOutline size={28} />
      </button>

      <div className="flex-1 flex flex-col justify-center text-base">
        <h2 className="text-3xl font-bold text-center mb-2">Log In</h2>
        <p className="text-center text-gray-500 mb-6">
          Please Log in to your Account
        </p>

        <label className="block mb-2 text-left">Phone Number</label>
        <input
          type="text"
          placeholder="Enter Phone Number"
          className="w-full px-4 py-2 focus:outline-none bg-gray-100 rounded mb-4"
        />

        <button
          className="w-full bg-[#1E1874] cursor-pointer text-white py-2 rounded font-semibold transition mb-4"
          onClick={() => openAuthModal("verifyOtp")}
        >
          Get OTP
        </button>
        <p className="text-center ">
          Don`t have an account?{" "}
          <span
            className="text-[#1E1874] font-bold cursor-pointer"
            onClick={() => openAuthModal("register")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}
