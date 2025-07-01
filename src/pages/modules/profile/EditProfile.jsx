import { useState } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { FaPenToSquare } from "react-icons/fa6";

import ProfilePhoto from "../../../assets/ProfilePhoto.jpg";
import Breadcrumb from "../../../components/Breadcrumb";
import { useRecoilValue } from "recoil";
import { authState } from "../../../state/authenticatedState/authenticatedState";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  // const { user: recoilUser } = useRecoilValue(authState);
  const navigate = useNavigate();

  const [user, setUser] = useState(useRecoilValue(authState).user);

  console.log(user);

  const handleChange = (field, value) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="px-2 md:px-6 lg:px-32 mb-8 text-left">
      <div className="mx-auto w-full max-w-4xl">
        <Breadcrumb label="Edit My Profile" />

        <div className="bg-white rounded-2xl p-6 relative">
          <div className="mb-6 w-fit flex flex-col">
            <img
              src={ProfilePhoto}
              alt="Profile"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover mb-4"
            />
            <button className="py-2 px-4 mx-auto rounded-lg bg-[#1E1874] text-white hover:bg-indigo-800">
              Edit Photo
            </button>
          </div>

          <button className="absolute top-5 right-5 py-2 px-4 rounded-lg bg-[#1E1874] text-white hover:bg-indigo-800">
            Done
          </button>

          <form className="space-y-4">
            {/* Full Name */}
            <div className="flex w-full flex-col">
              <label className="font-medium mb-1">Full Name</label>
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={user.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <FaPenToSquare
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-[#1E1874]"
                />
              </div>
            </div>

            {/* Gender */}
            <div className="flex flex-col w-full">
              <label className="font-medium mb-1">Gender</label>
              <div className="flex gap-4 flex-wrap mt-2">
                {["Male", "Female"].map((g) => (
                  <label key={g} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={user.gender === g}
                      onChange={(e) => handleChange("gender", e.target.value)}
                      className="accent-[#1E1874]"
                    />
                    {g}
                  </label>
                ))}
              </div>
            </div>

            {/* Phone Number */}
            <div className="flex flex-col w-full">
              <label className="font-medium mb-1">Phone Number</label>
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  value={user.phoneNumber}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <FaPenToSquare
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-[#1E1874]"
                />
              </div>
            </div>

            {/* City */}
            <div className="flex flex-col w-full">
              <label className="font-medium mb-1">City</label>
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Enter your city"
                  value={user.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <FaPenToSquare
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-[#1E1874]"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
