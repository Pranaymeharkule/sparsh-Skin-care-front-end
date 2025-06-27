  import React, { useState } from 'react';
  import { FaCheck } from 'react-icons/fa';
  import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
  import BGImage  from '../../../assets/background.jpeg'

  export default function BookAnAppoinment(){
    return (
      <div  className=" w-screen bg-cover   py-10 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6 text-center">Book An Appointment</h1>

        <div className="w-full max-w-5xl grid gap-16 grid-cols-1  lg:grid-cols-2 items-stretch p-4">
          <div className="space-y-4 w-full md:my-22">
            <div className="bg-white text-md p-4 rounded-lg shadow md:text-2xl font-medium text-left">
              <p>
                <strong>Doctors Availability:</strong><br />
                Nagpur Clinic: Wed & Fri<br />
                Umred Clinic: Mon, Tue, Thu & Sat.
              </p>
              <p className="font-semibold md:text-3xl text-md my-3 text-black">*Clinic Remains Closed on Sundays.</p>
            </div>
            <div className="bg-white p-4 md:flex hidden rounded-lg shadow text-2xl text-center font-medium">
              <p>**Appointments are non-refundable & non-transferable.</p>
            </div>
          </div>

          <div className="p-2  ">
            <StepProgress />
            <Calendar />
          </div>
        </div>
      </div>
    );
  };
  function StepProgress() {
    const currentStep = 2;
    const steps = ['Date', 'Details', 'Time slot', 'Preview', 'Payment'];

    return (
      <div className="w-full max-w-3xl md:px-4 py-4">
        <div className="flex items-center justify-between relative">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;

            const circleClass = isCompleted
              ? 'bg-blue-600 text-white'
              : isCurrent
              ? 'bg-white border border-blue-600 text-blue-600'
              : 'bg-white border border-blue-600 text-blue-600';

            return (
              <div key={index} className="relative flex-1 flex flex-col items-center text-center">
                {/* Connector line */}
                {index !== 0 && (
                  <div
                    className={`absolute top-2.5 -left-1/2 w-full h-[2px] z-0 ${
                      index - 1 < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}

                {/* Step circle */}
                <div
                  className={`z-10 w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer ${circleClass}`}
                >
                  {isCompleted && <FaCheck className="md:text-[10px] text-[8px]" />}
                </div>

                {/* Step label */}
                <div className="mt-2 text-[12px] font-medium text-gray-800 whitespace-nowrap">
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

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    const availableDates = [
      '2025-06-24',
      '2025-06-25',
      '2025-06-27',
      '2025-06-29', 
      '2025-06-30',
      '2025-06-14',
      '2025-06-15',
      '2025-06-17',
      '2025-06-19', 
      '2025-06-10',
      '2025-07-01'
    ];

    const formatDateKey = (date) => {
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, '0');
      const day = `${date.getDate()}`.padStart(2, '0');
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
      const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + offset);
      setCurrentDate(newDate);
    };

    const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
    const firstDay = (daysInMonth[0].getDay() + 6) % 7;  

    return (
      <div className="bg-[#FEEBE4] p-6 shadow-[-15px_10px_15px_-5px_rgba(0,0,0,0.3),0_15px_5px_-5px_rgba(0,0,0,0.3)] rounded-xl  w-full">
        <label className="block mb-2 text-left text-xl font-semibold text-gray-700">City</label>
        <select className="w-full mb-6 border border-[#ea4b7c] rounded px-3 py-2 text-md text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-[#ea4b7c]">
          <option>Select City</option>
          <option>Nagpur</option>
          <option>Umred</option>
        </select>

        <div className="border bg-white border-[#ea4b7c] rounded-[20px] p-4">
          <label className="text-left block mb-2 font-semibold text-xl text-gray-700">Select Date</label>

          <div className="border border-[#ea4b7c] rounded-[10px] px-4 py-2 flex justify-between items-center mb-4">
            <button onClick={() => changeMonth(-1)}>
              <MdKeyboardArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <span className="font-semibold text-gray-800">
              {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
            </span>
            <button onClick={() => changeMonth(1)}>
              <MdKeyboardArrowRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-2 text-sm font-medium text-center mb-2">
            {days.map(day => (
              <div key={day} className="bg-[#d9d9d9] text-gray-700 rounded-md md:py-3 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Dates */}
          <div className="grid grid-cols-7 gap-2 text-sm text-center">
            {[...Array(firstDay)].map((_, i) => <div key={`blank-${i}`} />)}

            {daysInMonth.map((date) => {
              const dayNum = date.getDate();
              const dateKey = formatDateKey(date);
              const available = isDateAvailable(date);
              const isSelected = selectedDate === dateKey;

              return (
              <div
    key={dateKey}
    onClick={() => available && setSelectedDate(dateKey)}
    className={`
      rounded-lg transition-all duration-200 md:p-3 p-2
      ${
        !available
          ? 'bg-gray-300  cursor-not-allowed '
          : isSelected
          ? 'bg-[#ea4b7c] text-white border border-[#ea4b7c] cursor-pointer'
          : 'bg-white text-black border border-black hover:bg-[#fcd6de] cursor-pointer'
      }
    `}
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

