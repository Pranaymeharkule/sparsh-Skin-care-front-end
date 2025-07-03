import { useState } from "react";

import WatchIcon from "../icons/bookingIcons/WatchIcon";
import LeftArrowIcon from "../icons/bookingIcons/LeftArrowIcon";
import { FaCheck } from "react-icons/fa";


export default function AppointmentSlots({ onBack, onContinue }) {
const [confirmedSlots, setConfirmedSlots] = useState([]);
// Format: [{ slot: "10:06 AM", name: "Nitin Kumar", editing: false }]


  const unavailableSlots = ["10:24 AM", "10:30 AM", "1:12 PM", "4:06 PM", "8:54 PM"];
  const [bookingSlot, setBookingSlot] = useState(null);
  const [patientNames, setPatientNames] = useState({});

  const formatTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const hr = hours % 12 === 0 ? 12 : hours % 12;
    const min = minutes.toString().padStart(2, "0");
    return `${hr}:${min} ${ampm}`;
  };

  const generateSlots = () => {
    const slots = [];
    let start = new Date();
    start.setHours(10, 0, 0, 0);
    const end = new Date();
    end.setHours(22, 0, 0, 0);

    while (start <= end) {
      slots.push(formatTime(new Date(start)));
      start.setMinutes(start.getMinutes() + 6);
    }
    return slots;
  };

  const allSlots = generateSlots();

  return (
    <div className="bg-white px-4 py-4 rounded-2xl shadow-md w-full max-w-xl mx-auto">
      {/* Header */}
      <div className="text-left">
        <h1 className="text-lg sm:text-xl font-semibold">Choose Appointment Slot</h1>
        <p className="text-sm text-gray-600">Choose Maximum 4 Slots Between 10 Am To 10 Pm</p>
      </div>

      {/* Legend */}
      <div className="flex gap-6 items-center text-sm mt-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
          Available
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          Already Booked
        </div>
      </div>

      {/* Slot List */}
      <div className="max-h-[362px]  overflow-y-auto space-y-2 pr-1 scroll-hide">
    {allSlots.map((slot, index) => {
  const isAvailable = !unavailableSlots.includes(slot);
  const confirmed = confirmedSlots.find((s) => s.slot === slot);
  const isEditing = confirmed?.editing;
  const isConfirmed = !!confirmed && !isEditing;

  return (
    <div key={index} className="px-4 py-2 rounded-md bg-red-100">
      <div className="flex items-center gap-3 w-full justify-between">
        {/* Left side: Time */}
        <div className="flex items-center gap-3 w-40">
          <WatchIcon />
          <div className="flex justify-between gap-5 w-25">
            <span className="font-medium text-[15px]">{slot}</span>
            <span
              className={`w-3 h-3 rounded-full ${
                isAvailable ? "bg-green-500" : "bg-red-500"
              }`}
            />
          </div>
        </div>

        {/* Right side: Interaction */}
        {isAvailable ? (
          isConfirmed ? (
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-800 w-40 justify-end">
              <span>{confirmed.name}</span>
              <div className="bg-white rounded-full p-1 cursor-pointer" onClick={() => {
                setConfirmedSlots((prev) =>
                  prev.map((s) =>
                    s.slot === slot ? { ...s, editing: true } : s
                  )
                );
              }}>
                ✏️
              </div>
              <div className="bg-white rounded-full p-1">
                <FaCheck className="text-blue-600 text-xs" />
              </div>
            </div>
          ) : isEditing ? (
            <div className="flex w-40 items-center">
              <input
                type="text"
                value={confirmed?.name || ""}
                onChange={(e) => {
                  const name = e.target.value;
                  setConfirmedSlots((prev) =>
                    prev.map((s) =>
                      s.slot === slot ? { ...s, name } : s
                    )
                  );
                }}
                placeholder="Enter Patient Name"
                className="bg-white outline-none placeholder:text-black p-2 text-sm w-full placeholder:text-[10px] border rounded-xl"
              />
              <button
                onClick={() => {
                  setConfirmedSlots((prev) =>
                    prev.map((s) =>
                      s.slot === slot
                        ? { ...s, editing: false }
                        : s
                    )
                  );
                }}
                className="bg-white rounded-2xl p-2 ml-2"
              >
                <FaCheck className="text-indigo-700 text-sm" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setConfirmedSlots((prev) => [
                  ...prev,
                  { slot, name: "", editing: true },
                ]);
              }}
              className="border border-[black] text-[#1E1874] text-s py-1 rounded-md font-medium h-9 w-20 flex items-center justify-center"
            >
              Book
            </button>
          )
        ) : (
          <div className="text-black text-md font-medium h-9 w-full flex items-center justify-center">
            Not Available
          </div>
        )}
      </div>
    </div>
  );
})}

      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6">
        <button onClick={onBack} className="flex items-center gap-1 border border-[#2F2D8D] text-[#2F2D8D] px-6 py-2 rounded-md font-medium">
          <LeftArrowIcon className="text-xl" />
          Back
        </button>
        <button onClick={onContinue} className="flex items-center gap-1 bg-[#2F2D8D] text-white px-6 py-2 rounded-md font-medium">
          Continue
         
        </button>
      </div>
    </div>
  );
}
