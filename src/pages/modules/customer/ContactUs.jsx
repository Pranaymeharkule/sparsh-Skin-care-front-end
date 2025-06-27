import React from 'react';
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { GrLocation } from 'react-icons/gr';
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { IoCallOutline } from 'react-icons/io5';

export default function ContactUs() {
  return (

   <div className="w-full min-h-screen bg-[#fceae8] flex flex-col items-center justify-start   ">
  <div className="w-full    ">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:p-16 p-5 ">
      <div className="order-1 lg:order-2">
        <ContactForm />
      </div>
      <div className="order-2 lg:order-1">
        <Contacts />
      </div>
    </div>

    <div className="md:mt-10  bg-[#C1A2AC] md:p-20 p-6 py-16  w-full grid grid-cols-1 md:grid-cols-2 gap-6">
      <MapCard title="Sparsh Skin Clinic, Nagpur" />
      <MapCard title="Sparsh Skin Clinic, Umred" />
    </div>
  </div>
</div>
  );
}


const MapCard = ({
  title = "Sparsh Skin Clinic, Nagpur"
}) => {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(title)}&output=embed&z=15&disableDefaultUI=true`;

  return (
    <div className="bg-white w-full h-68 rounded-2xl shadow-md overflow-hidden">
      <iframe
        title={title}
        src={mapSrc}
        className="w-full h-full border-0"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

function Contacts() {
  return (
    <div className="rounded-md  md:p-6 w-full md:pb-18">
      <h2 className="text-4xl w-full font-bold text-black m-4 md:mb-6 text-center pb-2">Contact Us</h2>

      <div className="mb-6 text-left text-xl w-full ">
        <h3 className="text-2xl font-bold text-black mb-2">Nagpur Branch</h3>
        <div className="flex items-start mb-1 font-semibold gap-4">
          <IoCallOutline className="mt-1 text-[#000]" />
          <span>7387-380-010</span>
        </div>
        <div className="flex items-start gap-4 font-semibold">
          <GrLocation className="mt-1 text-[#000]" />
          <span>
            Reshim Bagh Chowk, Siraspeth, <br />
            Nagpur, Maharashtra 440024
          </span>
        </div>
      </div>

      <div className="mb-6 text-left text-xl font-semibold">
        <h3 className="text-2xl font-bold text-black mb-2">Umred Branch</h3>
        <div className="flex items-start mb-1 gap-4 text-gray-800">
          <IoCallOutline className="mt-1 text-[#000]" />
          <span>9767-970-112</span>
        </div>
        <div className="flex items-start gap-4 font-semibold">
          <GrLocation className="mt-1 text-[#000]" />
          <span>
            Teachers Colony, Umred, <br />
            Maharashtra 441203
          </span>
        </div>
      </div>

      <div className="mt-4 bg-white rounded-2xl p-4">
        <h4 className="text-2xl font-medium text-left px-2 text-black my-3">WhatsApp Link</h4>
        <a
          href="https://wa.me/000235225"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 mx-2 text-blue-600 text-base md:text-xl underline break-all"
        >
          <FaWhatsapp className="text-2xl text-black shrink-0" />
          <span className="break-all">https://wa.me/000235225</span>
        </a>
      </div>
    </div>
  );
}

function ContactForm() {
  return (
      <div className="w-full">
      <div
        className="bg-[#FEEBE4] rounded-xl p-4 md:p-6 w-full max-w-md mx-auto
                   shadow-[-15px_10px_15px_-5px_rgba(0,0,0,0.3),0_15px_5px_-5px_rgba(0,0,0,0.3)]"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-gray-800 font-medium mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full border border-red-400 bg-white rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-1">Mobile</label>
            <input
              type="text"
              placeholder="Enter Mobile No."
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-1">Mail Id</label>
            <input
              type="email"
              placeholder="Enter Mail"
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-medium mb-1">Noted</label>
            <textarea
              placeholder="Enter Notes"
              rows="3"
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1d0f60] text-xl text-white font-semibold p-2  rounded-lg shadow-md transition"
          >
            Contact Us
          </button>
        </form>
      </div>
    </div>
  );
}
