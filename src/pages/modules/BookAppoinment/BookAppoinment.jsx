import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import CircleBackground from "../../../components/icons/CircleBackground";

export default function BookAppoinment() {
  return (
    <div
      //   style={{ backgroundImage: `url(${BGImage})` }}
      className="relative py-4 mb-20 mx-4 lg:mx-10"
    >
      <CircleBackground className="absolute -top-32 -right-36" />
      <h2 className="relative text-3xl font-bold text-center mb-10 md:mb-6">
        Book An Appointment
      </h2>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-2 lg:gap-x-10 md:px-8 lg:px-14 xl:px-24 w-full">
        <div className="space-y-4 w-full md:my-21">
          <div className="bg-white text-md p-4 rounded-2xl shadow md:text-2xl font-medium text-left">
            <p className="text-lg md:text-xl font-medium">
              <strong className="text-2xl font-semibold mb-2">
                Doctors Availability:
              </strong>
              <br />
              Nagpur Clinic: Wed & Fri
              <br />
              Umred Clinic: Mon, Tue, Thu & Sat.
            </p>
            <p className="text-2xl font-semibold mt-3">
              *Clinic Remains Closed on Sundays.
            </p>
          </div>
          <div className="bg-white p-4 hidden md:flex rounded-2xl shadow text-2xl font-semibold text-center">
            <p>**Appointments are non-refundable & non-transferable.</p>
          </div>
        </div>

        <div className="">
          <StepProgress />
          <Calendar />
        </div>
      </div>
    </div>
  );
}

function StepProgress() {
  const currentStep = 2;
  const steps = ["Date", "Details", "Time slot", "Preview", "Payment"];

  return (
    <div className="w-full max-w-3xl md:px-4 py-4">
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          const circleClass = isCompleted
            ? "bg-blue-600 text-white"
            : isCurrent
            ? "bg-white border border-blue-600 text-blue-600"
            : "bg-white border border-blue-600 text-blue-600";

          return (
            <div
              key={index}
              className="relative flex-1 flex flex-col items-center text-center"
            >
              {/* Connector line */}
              {index !== 0 && (
                <div
                  className={`absolute top-2 md:top-2.5 -left-1/2 w-full h-[2px] ${
                    index - 1 < currentStep ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              )}

              {/* Step circle */}
              <div
                className={`z-10 w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer ${circleClass}`}
              >
                {isCompleted && (
                  <FaCheck className="md:text-[10px] text-[8px]" />
                )}
              </div>

              {/* Step label */}
              <div className="mt-1 text-[12px] font-medium text-gray-800 whitespace-nowrap">
                {step}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 5));
  const [selectedDate, setSelectedDate] = useState(null);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const availableDates = [
    "2025-06-24",
    "2025-06-25",
    "2025-06-27",
    "2025-06-29",
    "2025-06-30",
    "2025-06-14",
    "2025-06-15",
    "2025-06-17",
    "2025-06-19",
    "2025-06-10",
    "2025-07-01",
  ];

  const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const isDateAvailable = (date) => {
    return availableDates.includes(formatDateKey(date));
  };

  const getDaysInMonth = (year, month) => {
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const changeMonth = (offset) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + offset
    );
    setCurrentDate(newDate);
  };

  const daysInMonth = getDaysInMonth(
    currentDate.getFullYear(),
    currentDate.getMonth()
  );
  const firstDay = (daysInMonth[0].getDay() + 6) % 7;

  return (
    <div className="bg-white px-6 py-4 rounded-2xl shadow w-full">
      <label className="block mb-2 text-left text-lg md:text-xl font-medium ">
        City
      </label>
      <select className="w-full mb-6 border border-[#ea4b7c] rounded px-3 py-2 text-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ea4b7c]">
        <option>Select City</option>
        <option>Nagpur</option>
        <option>Umred</option>
      </select>

      <div className="border border-[#ea4b7c] rounded-2xl p-4 w-fit mx-auto">
        <label className="text-left block mb-2 font-medium text-lg  ">
          Select Date
        </label>

        <div className="border border-[#ea4b7c] rounded-[10px] px-4 py-2 flex justify-between items-center mb-4 ">
          <button onClick={() => changeMonth(-1)}>
            <MdKeyboardArrowLeft className="h-5 w-5 " />
          </button>
          <span className="font-medium ">
            {currentDate.toLocaleString("default", { month: "long" })}{" "}
            {currentDate.getFullYear()}
          </span>
          <button onClick={() => changeMonth(1)}>
            <MdKeyboardArrowRight className="h-5 w-5 " />
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-2 text-xs mb-2 ">
          {days.map((day) => (
            <div
              key={day}
              className="bg-[#CFCFCF] rounded-xl p-2 aspect-square flex items-center justify-center border border-[#C2A2AC]"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Dates */}
        <div className="grid grid-cols-7 gap-2 text-sm text-center">
          {[...Array(firstDay)].map((_, i) => (
            <div key={`blank-${i}`} />
          ))}

          {daysInMonth.map((date) => {
            const dayNum = date.getDate();
            const dateKey = formatDateKey(date);
            const available = isDateAvailable(date);
            const isSelected = selectedDate === dateKey;

            return (
              <div
                key={dateKey}
                onClick={() => available && setSelectedDate(dateKey)}
                className={`flex items-center justify-center rounded-xl transition-all duration-200 p-2 aspect-square border border-[#C2A2AC] ${
                  !available
                    ? "bg-[#CFCFCF] cursor-not-allowed "
                    : isSelected
                    ? "bg-[#ea4b7c] text-white border cursor-pointer"
                    : "bg-white text-black hover:bg-[#fcd6de] cursor-pointer"
                }`}
              >
                {dayNum}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
