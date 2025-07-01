import React from "react";
import CrossCloseIcon from "../icons/bookingIcons/CrossCloseIcon";

export default function Preview({ onBack, onContinue }) {

  const patients = [
    { name: "Nitin Kumar", gender: "Male", age: 52, time: "10:00Am" },
    { name: "Mira Kumar", gender: "Female", age: 48, time: "10:06Am" },
  ];

  const feePerPatient = 250;
  const totalFees = feePerPatient * patients.length;

  return (
    <div className="w-full mx-auto bg-white rounded-xl shadow-lg p-6 relative">
      {/* Close Icon */}
      <div className="h-8">
        <button onClick={onBack} className="absolute top-5 right-5 text-xl">
        <CrossCloseIcon />
      </button>
      </div>

      {/* Notice */}
      <div className="border border-[#FC437B] text-center text-sm rounded-lg py-3 mb-4 bg-[#FEE5DB] text-black font-medium">
        Appointment is non refundable – Non transferable
      </div>

      {/* Booking Preview */}
      <div className="mb-4 text-left">
        <h2 className="font-semibold mb-2">Booking Preview</h2>
        <p>
          Doctor : <span className="font-semibold">Dr. Harshal Rewatkar</span>
        </p>
        <p>
          Date : <span className="font-semibold">01/06/2025</span>
        </p>
        <p>
          Clinic : <span className="font-semibold">Nagpur</span>
        </p>
        <p className="text-sm text-black mt-2 font-medium cursor-pointer">
          Check the Appointment details
        </p>
      </div>

      {/* Patient List */}
      <div className="border border-[#FC437B] bg-[#FEEBE4] rounded-xl mb-4">
        <div className="grid grid-cols-4 text- font-semibold text-center  border-[#FC437B] py-2">
          <div>Patient Name</div>
          <div>Gender</div>
          <div>Age</div>
          <div>Time</div>
        </div>
        {patients.map((p, idx) => (
          <div
            key={idx}
            className="grid grid-cols-4 text-sm text-center py-2 px-2"
          >
            <div>{p.name}</div>
            <div>{p.gender}</div>
            <div>{p.age}</div>
            <div>{p.time}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center  gap-3">
        <div>
          <div className="border justify-between bg-[#FEE5DB] md:w-full w-40 flex md:gap-9 border-[#2F2D8D] rounded-xl text-left  px-2">
            <div className="text-xs flex-col md:text-base text-black  ">
              <h1 className="text-sm text-black">Total Fees</h1>
                
              <h1>
              ₹{feePerPatient} × {patients.length}
              </h1>
              
            </div>
            <div className="text-[15px] py-2 md:text-2xl text-right font-semibold px-2 ">₹{totalFees}</div>
          </div>
        </div>
        <button onClick={onContinue} className="bg-[#2F2D8D] text-white md:text-[15px] text-[10px] px-3 font-semibold md:px-5 py-3 rounded-xl">
          Book Appointment
        </button>
      </div>
    </div>
  );
}
