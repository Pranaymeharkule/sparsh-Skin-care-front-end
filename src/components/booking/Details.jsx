import { useState } from "react";
import MinusIcon from "../icons/bookingIcons/MinusIcon";
import PlusIcon from "../icons/bookingIcons/PlusIcon";
import ArrowDown from "../icons/bookingIcons/ArrowDown";
import LeftArrow from "../icons/bookingIcons/LeftArrowIcon";

export default function Details({onBack, onContinue}) {
  const MAX_PATIENTS = 4;
  const MIN_PATIENTS = 1;

  const [patientCount, setPatientCount] = useState(1);
  const [openPanelIndex, setOpenPanelIndex] = useState(null); // Only one open at a time

  const handleIncrease = () => {
    if (patientCount < MAX_PATIENTS) {
      setPatientCount(prev => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (patientCount > MIN_PATIENTS) {
      setPatientCount(prev => prev - 1);
      if (openPanelIndex >= patientCount - 1) {
        setOpenPanelIndex(null); // Close panel if it's out of range
      }
    }
  };

  return (
    <div className="bg-white px-4 sm:px-6 py-6 rounded-3xl shadow mx-auto">
      <div className="text-black">
        <h1 className="text-lg sm:text-xl font-medium text-left">
          Number Of People <span className="text-sm font-light text-gray-700">(Patients)</span>
        </h1>
      </div>

      <div className="py-4 flex justify-between text-left items-start gap-4 sm:gap-0">
        <div className="flex-1">
          <h2 className="text-base sm:text-lg font-medium">Add People</h2>
          <p className="text-sm text-gray-600 leading-tight text-wrap">Maximum Appointment Limit At Once Is 4</p>
        </div>

        <div className="flex items-center gap-4 space-x-4 text-lg whitespace-nowrap shrink-0">
         
            <MinusIcon onClick={handleDecrease} height={40} width={40} count={patientCount} />
       
          <span className="text-2xl font-medium w-6 text-center text-[#7F7D7D]">{`0${patientCount}`.slice(-2)}</span>
          
            <PlusIcon onClick={handleIncrease}  height={40} width={40} count={patientCount} />

        </div>
      </div>

      <div className="space-y-3">
        <div className="text-left">
          <h1>Enter Patient Details</h1>
        </div>

        {Array.from({ length: patientCount }).map((_, i) => (
          <div
            key={i}
            className="bg-red-100 rounded-lg px-4 py-3 cursor-pointer"
            onClick={() => setOpenPanelIndex(i)} // Always opens that panel
          >
            {/* Show Patient label only if panel is not open */}
           {openPanelIndex !== i && (
  <div className="flex justify-between items-center">
    <span className="font-medium">{`Patient ${i + 1}`}</span>
    <span><ArrowDown/></span>

  </div>
)}


            {openPanelIndex === i && (
              <div className="mt-4  text-left rounded-md bg-[#FEE5DB]space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Name <span className="text-xs font-normal text-gray-600">(As Per Mentioned In Aadharcard)</span>
                  </label>
                  <input
                    type="text"
                    className="w-full border border-[#FC2C6D] bg-white rounded-md px-4 py-2 focus:outline-none"
                    placeholder="Enter full name"
                  />
                </div>

                <div className="space-y-1 py-3">
                  <label className="block text-sm font-semibold">Sex</label>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2">
                      <input type="radio" name={`gender-${i}`} value="male" className="accent-blue-600" defaultChecked />
                      Male
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name={`gender-${i}`} value="female" className="accent-blue-600" />
                      Female
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name={`gender-${i}`} value="other" className="accent-blue-600" />
                      Other
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">Age</label>
                  <input
                    type="number"
                    className="w-full border bg-white border-[#FC2C6D] rounded-md px-4 py-2 focus:outline-none"
                    placeholder="Enter age"
                  />
                </div>

                <div className="text-center">
                  <button className="bg-[#2F2D8D] my-4 text-white px-16 py-2 rounded-md font-medium">
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

     <div className="flex justify-between items-center mt-6">
 <button onClick={onBack} className="flex items-center gap-1 border border-[#2F2D8D] text-[#2F2D8D] px-6 py-2 rounded-md font-medium">
          <LeftArrow className="text-xl" />
          Back
        </button>
  <button
    onClick={onContinue}
    className="bg-[#2F2D8D] text-white px-6 py-2 rounded-md font-medium"
  >
    Continue
  </button>
</div>

    </div>
  );
}
