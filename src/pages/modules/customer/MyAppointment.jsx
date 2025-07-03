import LeftArrowIcon from "../../../components/icons/bookingIcons/LeftArrowIcon";
import CrossCloseIcon from "../../../components/icons/CrossCloseIcon";

export default function MyAppoinment() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-[#FEEDE6] px-4 py-8">
      <div className="w-full max-w-4xl">
        <div className="flex items-center mb-6">
          <LeftArrowIcon size={40} />
          <h2 className="text-2xl mx-4 font-semibold">My Appointment</h2>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md w-full max-w-4xl p-6 md:p-10">
        <div className="bg-[#FDD9CA] rounded-md p-4 flex justify-between items-center relative text-sm md:text-base">
          <span className="font-semibold">Appointment Details</span>
          <CrossCloseIcon className="absolute right-4  cursor-pointer" />
        </div>

        <div className="mt-6 w-full flex justify-center">
        <div className="w-full max-w-md flex flex-col md:flex-row justify-between gap-4 text-sm md:text-base text-center md:text-left">
  <p>
    <span className="font-medium">Patient Name :</span>{" "}
    <span className="font-semibold">Nitin Kumar</span>
  </p>
  <p>
    <span className="font-medium">Payment Status :</span>{" "}
    <span className="text-[#00E000] font-semibold">Done</span>
  </p>
</div>

        </div>

<div className="mt-6 w-full flex justify-center ">
  <div className="w-full max-w-md border-2 border-[#FC2C6D] rounded-md overflow-hidden">
    <table className="table-auto w-full text-center text-sm md:text-base">
      <thead>
        <tr className="bg-white text-gray-700 font-semibold border-b border-gray-200">
          <th className="py-2 px-2 sm:px-4 break-words">Patient Name</th>
          <th className="py-2 px-2 sm:px-4 break-words">Gender</th>
          <th className="py-2 px-2 sm:px-4 break-words">Age</th>
          <th className="py-2 px-2 sm:px-4 break-words">Time</th>
        </tr>
      </thead>
      <tbody className="bg-white">
        {[
          { name: "Nitin Kumar", gender: "Male", age: 52, time: "10:00Am" },
          { name: "Mira Kumar", gender: "Female", age: 48, time: "10:06Am" },
          { name: "Sejal Kumar", gender: "Female", age: 24, time: "10:12 Am" },
          { name: "Anha Kumar", gender: "Female", age: 20, time: "07:18Pm" },
        ].map((patient, idx) => (
          <tr key={idx} className="border-t border-gray-200">
            <td className="py-2 px-2 sm:px-4 break-words">{patient.name}</td>
            <td className="py-2 px-2 sm:px-4">{patient.gender}</td>
            <td className="py-2 px-2 sm:px-4">{patient.age}</td>
            <td className="py-2 px-2 sm:px-4">{patient.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


      </div>
    </div>
  );
}
