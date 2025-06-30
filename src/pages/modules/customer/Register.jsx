
import { IoIosCloseCircleOutline } from 'react-icons/io';

export default function Register() {
  return (
  <div className="w-full w-lg p-16 mx-auto bg-[#FFDBCE] rounded-xl shadow-md h-[500px] relative">
      <button className="absolute top-4 right-4 text-indigo-900 hover:text-indigo-700" aria-label="Close">
        <IoIosCloseCircleOutline size={28} />
      </button>

      <h2 className="text-2xl font-bold text-center">Register</h2>
      <p className="text-center text-gray-500 mb-6">Please register into your Account</p>

      <label className="block text-sm mb-2">Full Name</label>
      <input
        type="text"
        placeholder="Enter Full Name"
        className="w-full px-4 py-2 focus:outline-none bg-gray-100 rounded mb-4"
      />

      <label className="block text-sm mb-2">Gender</label>
      <div className="flex items-center px-2 mb-4 space-x-6">
        <label className="flex items-center space-x-2">
          <input type="radio" name="gender" value="male" />
          <span>Male</span>
        </label>
        <label className="flex items-center space-x-2">
          <input type="radio" name="gender" value="female" />
          <span>Female</span>
        </label>
      </div>

      <label className="block text-sm mb-2">Phone Number</label>
      <input
        type="text"
        placeholder="Enter phone number"
        className="w-full px-4 py-2 focus:outline-none bg-gray-100 mb-4"
      />

      <button className="w-full bg-indigo-900 text-white py-2 rounded font-semibold mb-4 hover:bg-indigo-800 transition">
        Get OTP
      </button>

      <p className="text-center text-sm">
        Already have an Account?{' '}
        <span className="text-indigo-800 font-bold cursor-pointer">Log In</span>
      </p>
    </div>
  );
}
