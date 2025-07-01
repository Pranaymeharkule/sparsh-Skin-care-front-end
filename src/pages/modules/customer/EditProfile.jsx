
import { MdKeyboardArrowLeft } from "react-icons/md";


import ProfilePhoto from "../../../assets/ProfilePhoto.jpg";
import TextEditIcon from "../../../components/icons/profile/TextEditIcon";

export default function EditProfile() {
  return (
    <div className=" w-full  flex-col  flex justify-center items-center px-4 py-8">
      <div className="w-full max-w-4xl">
        <div className="flex w-full items-center justify-start mb-6">
          <MdKeyboardArrowLeft size={40} />
          <h2 className="text-2xl my-1 mx-4 font-semibold text-center">My Profile</h2>
        </div>
      </div>

      <div className="bg-white w-full max-w-4xl rounded-2xl  p-6 relative">
       <div className="flex flex-col flex-start sm:items-start gap-4 mb-6">
  <img
    src={ProfilePhoto}
    alt="Profile"
    className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover"
  />
 <button className="p-1 px-4 rounded-sm bg-indigo-900 text-white hover:bg-indigo-800">
           <h1 className="text-xl w-full px-3 m-1">Edit Photo</h1>
          </button>
          
</div>


        <div className="absolute top-4 right-4">
          <button className="p-1 px-4 rounded-sm bg-indigo-900 text-white hover:bg-indigo-800">
           <h1 className="text-xl">Done</h1>
          </button>
        </div>

        <form className="space-y-4">
          <div className="flex text-start w-full flex-col">
            <label className="text-sm font-medium mb-1">Full Name</label>
          <div className="relative w-full">
  <input
    type="text"
    defaultValue="Yuvraj Shelke"
    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
  />
  <TextEditIcon
    size={16}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-indigo-600"
  />
</div>
          </div>

          <div className="flex flex-col w-full text-start">
            <label className="text-sm font-medium mb-1">Gender</label>
            <div className="flex gap-4 flex-wrap mt-2">
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="gender" defaultChecked className="accent-indigo-600" />
                Male
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="radio" name="gender" className="accent-indigo-600" />
                Female
              </label>
            </div>
          </div>

          <div className="flex flex-col w-full text-start">
            <label className="text-sm font-medium mb-1">Phone Number</label>
           
            <div className="relative w-full">
  <input
    type="text"
    defaultValue="+91 8421-262-265"
    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
  />
  <TextEditIcon
    size={16}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-indigo-600"
  />
</div>
          </div>

          <div className="flex flex-col w-full text-start">
            <label className="text-sm font-medium mb-1">City</label>
          <div className="relative w-full">
  <input
    type="text"
    defaultValue="Nagpur"
    className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
  />
  <TextEditIcon
    size={16}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-indigo-600"
  />
</div>
          </div>
        </form>
      </div>
    </div>
  );
}
