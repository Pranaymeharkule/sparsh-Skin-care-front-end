import React from "react";

export default function Payment({onBack}) {
  return (
    <div className="flex flex-col bg-white rounded-2xl items-center justify-center min-h-[60vh] px-4 pt-30 text-center">
      {/* Green Check Icon */}
     

      {/* Main Success Text */}
      <h2 className="text-2xl font-bold mb-1" onClick={onBack}>Payment Successful !</h2>
      <p className="text-gray-500 text-sm mb-2">
        The appointment details are send on your mobile no.
      </p>
      <p className="text-black text-lg font-semibold mb-4">91+ 7865-432-787</p>

      {/* Important Instructions Box */}
      <div className="bg-orange-100 border border-orange-300 rounded-lg px-4 py-3 text-left text-sm w-full max-w-md mb-4">
        <ul className="list-disc pl-5 text-gray-800 space-y-1">
          <li>Show the screenshot of the booking at the clinic</li>
          <li>Carry a government id Aadhaar card or PAN card to verify.</li>
        </ul>
      </div>

      {/* Footer Note */}
      <p className="text-sm font-medium text-gray-700">
        <span className="font-bold">Note :-</span> the appointment is
        non-transferable and non-refundable.
      </p>
    </div>
  );
}

