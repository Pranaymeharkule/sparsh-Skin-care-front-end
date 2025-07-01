import React, { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import CrossCloseIcon from "../icons/bookingIcons/CrossCloseIcon";

export default function VerifyOtp({
  otp,
  onOtpChange,
  onSubmitOtp,
  onResendOtp,
  phoneNumber,
  resendTimer,
  setResendTimer,
}) {
  const { closeAuthModal } = useAuth();
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  return (
    <div className="w-[30rem] h-[32rem] p-12 mx-auto bg-[#FFDBCE] rounded-xl shadow-md relative flex flex-col">
      <button
        className="absolute top-4 right-4 text-black cursor-pointer"
        aria-label="Close"
        onClick={closeAuthModal}
      >
        <CrossCloseIcon color="black" size={24} />
      </button>

      <div className="flex-1 flex flex-col justify-center text-base">
        <h2 className="text-3xl font-bold text-center mb-3">
          Verify Phone Number
        </h2>

        <p className="text-center text-gray-600 mb-6">
          Code sent to <span className="font-bold ">{phoneNumber}</span>. Please
          enter the code below.
        </p>

        <label htmlFor="otp" className="block mb-2 font-medium">
          Enter OTP
        </label>
        <input
          type="text"
          name="otp"
          value={otp}
          onChange={onOtpChange}
          placeholder="Enter OTP"
          className="w-full px-4 py-2 border-none focus:outline-none bg-gray-100 rounded mb-6"
        />

        <button
          onClick={onSubmitOtp}
          className="w-full bg-[#1E1874] cursor-pointer text-white py-2 rounded font-semibold mb-6 transition"
        >
          Continue
        </button>

        <p className="text-center text-sm">
          Didn’t receive code?
          <br />
          {resendTimer > 0 ? (
            <span className="text-gray-600">
              Resend code in 00:{resendTimer.toString().padStart(2, "0")}
            </span>
          ) : (
            <button
              onClick={onResendOtp}
              className="text-[#1E1874] font-bold mx-1 cursor-pointer"
            >
              Resend code
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
