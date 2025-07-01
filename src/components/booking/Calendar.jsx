import React, { useState, useEffect } from "react";

import LeftArrowIcon from "../icons/bookingIcons/LeftArrowIcon";
import RightArrowIcon from "../icons/bookingIcons/RightArrowIcon";
import DownArrowIcon from "../icons/bookingIcons/DownArrowIcon";

export default function Calendar({ onContinue }) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 5)); // June 2025
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCity, setSelectedCity] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const cities = ["Nagpur", "Umred"];

  const unavailableDates = [
    "2025-06-11", "2025-06-16", "2025-06-18", "2025-06-20", // example: off-days
    "2025-06-22", "2025-06-23", "2025-06-28", "2025-07-02"
  ];

  const validWeekdaysPerCity = {
    Nagpur: [3, 5],        // Wed = 3, Fri = 5
    Umred: [1, 2, 4, 6],   // Mon, Tue, Thu, Sat
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const isDateAvailable = (date) => {
    const dateKey = formatDateKey(date);
    const weekday = date.getDay(); // Sunday = 0
    const normalizedWeekday = weekday === 0 ? 7 : weekday; // Treat Sunday as 7

    return (
      !unavailableDates.includes(dateKey) &&
      selectedCity &&
      validWeekdaysPerCity[selectedCity]?.includes(normalizedWeekday)
    );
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
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = (daysInMonth[0].getDay() + 6) % 7;

  useEffect(() => {
    if (selectedDate && selectedCity) {
      onContinue?.();
    }
  }, [selectedDate]);

  return (
    <div className="bg-[#FEE5DB] px-6 py-4  rounded-2xl shadow w-full max-w-xl mx-auto">
      {/* Custom City Dropdown */}
   {/* City Selector as Toggle */}
<div className="mb-6">
  <label className="block mb-2 text-left text-lg md:text-xl font-medium">City</label>
  
  <div
    onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
    className="border border-[#ea4b7c] rounded px-4 py-2 bg-white text-gray-600 cursor-pointer flex justify-between items-center"
  >
    <span>{selectedCity || "Select City"}</span>
    <DownArrowIcon />
  </div>

  {/* Slide-down options */}
  {cityDropdownOpen && (
    <div className="flex-col  flex ">
      {cities.map((city) => (
        <button
          key={city}
          onClick={() => {
            setSelectedCity(city);
            setCityDropdownOpen(false);
            setSelectedDate(null); // reset
          }}
          className={`flex-1 px-4 py-2 my-2  rounded-lg border  text-center text-sm md:text-base font-medium
            ${
              selectedCity === city
                ? "bg-[#ea4b7c] text-white border-[#ea4b7c]"
                : "bg-white text-gray-600 border-[#ea4b7c]   text-left md:text-base  hover:bg-pink-100"
            }`}
        >
          <h1 className=" font-semibold">{city}</h1>
        </button>
      ))}
    </div>
  )}
</div>

      {/* Calendar */}
      <div className="border bg-white border-[#ea4b7c] rounded-2xl p-4 w-fit mx-auto">
        <label className="text-left block mb-2 font-medium text-lg">Select Date</label>

        <div className="border border-[#ea4b7c] rounded-[10px] px-4 py-2 flex justify-between items-center mb-4">
          <button onClick={() => changeMonth(-1)}>
            <LeftArrowIcon className="h-5 w-5" />
          </button>
          <span className="font-medium">
            {currentDate.toLocaleString("default", { month: "long" })} {currentDate.getFullYear()}
          </span>
          <button onClick={() => changeMonth(1)}>
            <RightArrowIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Weekday headers */}
     <div className="grid grid-cols-7 gap-2 text-xs mb-2">
  {days.map((day, index) => {
    const weekdayIndex = index + 1; // Mon = 1, ..., Sun = 7
    const isAvailableDay =
      selectedCity && validWeekdaysPerCity[selectedCity]?.includes(weekdayIndex);

    return (
      <div
        key={day}
        className={`rounded-xl p-2 aspect-square flex items-center justify-center border border-[#C2A2AC] text-center text-xs font-medium ${
          isAvailableDay
            ? "bg-white text-black"
            : "bg-[#CFCFCF] text-gray-500"
        }`}
      >
        {day}
      </div>
    );
  })}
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
    ? "bg-[#CFCFCF] cursor-not-allowed text-gray-400"
    : isSelected
    ? "bg-[#ea4b7c] text-white border cursor-pointer"
    : "bg-white text-black hover:bg-[#fde7ee] border-[#C2A2AC   ] cursor-pointer"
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
