import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import CircleBackground from "../../../components/icons/CircleBackground";
import Calendar from "../../../components/booking/Calendar";
import Details from "../../../components/booking/Details";
import AppointmentSlots from "../../../components/booking/AppointmentSlot";
import Preview from "../../../components/booking/Preveiw";
import Payment from "../../../components/booking/Payment";

export default function BookAppointment() {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const steps = [
    <Calendar key="calendar" onContinue={goNext} />,
    <Details key="details" onBack={goBack} onContinue={goNext} />,
    <AppointmentSlots key="slots" onBack={goBack} onContinue={goNext} />,
    <Preview key="preview" onBack={goBack} onContinue={goNext} />,
    <Payment key="payment" onBack={goBack} />,
  ];

  return (
    <div className="relative py-4 mb-20 mx-4 lg:mx-10">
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
          <StepProgress currentStep={currentStep} />
          {steps[currentStep]}
        </div>
      </div>
    </div>
  );
}

function StepProgress({ currentStep }) {
  const steps = ["Date", "Details", "Time slot", "Preview", "Payment"];

  return (
    <div className="w-full max-w-3xl md:px-4 py-4">
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = index -1< currentStep;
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
              {index !== 0 && (
                <div
                  className={`absolute top-2 md:top-2.5 -left-1/2 w-full h-[2px] ${
                    index - 1 < currentStep ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              )}

              <div
                className={`z-10 w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer ${circleClass}`}
              >
                {isCompleted && (
                  <FaCheck className="md:text-[10px] text-[8px]" />
                )}
              </div>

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
