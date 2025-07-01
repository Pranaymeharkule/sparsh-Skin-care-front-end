import { MdKeyboardArrowLeft } from "react-icons/md";
import ProfilePhoto from "../../../assets/ProfilePhoto.jpg";
import { FaPenToSquare } from "react-icons/fa6";
import { authState } from "../../../state/authenticatedState/authenticatedState";
import { useRecoilValue } from "recoil";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/Breadcrumb";

export default function ViewProfile() {
  const user = useRecoilValue(authState).user;
  const navigate = useNavigate();

  return (
    <div className="px-2 md:px-6 lg:px-32 text-lbase md:text-lg mb-8">
      <div className=" mx-auto w-full max-w-4xl ">
        <Breadcrumb label="My Profile" />

        <div className="bg-white rounded-2xl p-6 relative">
          <div className="absolute top-4 right-4">
            <button
              className="p-3 rounded-lg bg-[#1E1874] text-white hover:bg-indigo-800"
              onClick={() => navigate("edit")}
            >
              <FaPenToSquare size={18} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <img
              src={ProfilePhoto}
              alt="Profile"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="flex flex-col text-start">
              <label className="text-gray-500 mb-1">Full Name</label>
              <div className=" font-medium">{user.fullName}</div>
            </div>

            <div className="flex flex-col text-start">
              <label className="text-gray-500 mb-1">Gender</label>
              <div className=" font-medium">{user.gender}</div>
            </div>

            <div className="flex flex-col text-start">
              <label className="text-gray-500 mb-1">Phone Number</label>
              <div className=" font-medium">{user.phoneNumber}</div>
            </div>

            <div className="flex flex-col text-start">
              <label className="text-gray-500 mb-1">City</label>
              <div className=" font-medium">{user.city || "N/A"}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
