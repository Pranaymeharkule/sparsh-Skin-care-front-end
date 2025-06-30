import React, { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { GrLocation } from "react-icons/gr";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { IoCallOutline } from "react-icons/io5";
import {
  isValidEmail,
  isValidName,
  isValidPhone,
} from "../../../utils/validator/validator";
import { toast } from "react-toastify";
import useFetch from "../../../hooks/useFetch";
import conf from "../../../config";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [fetchData] = useFetch();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    note: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      toast.error("Please enter a name.");
      return;
    }
    if (!isValidName(formData.name)) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (!formData.email) {
      toast.error("Please enter a email.");
      return;
    }
    if (!isValidEmail(formData.email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    if (!formData.mobile) {
      toast.error("Please enter a mobile number.");
      return;
    }
    if (!isValidPhone(formData.mobile)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!formData.note) {
      toast.error("Please enter a note.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetchData({
        url: `${conf.baseUrl}/v1/contactInquiry`,
        method: "POST",
        data: formData,
      });
      if (res.success) {
        toast.success(res?.message || "Successfull");
      } else {
        toast.error(res.message || "Something went wrong!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#fceae8] flex flex-col items-center justify-start   ">
      <div className="w-full    ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:p-16 p-5 ">
          <div className="order-1 lg:order-2">
            <ContactForm
              formData={formData}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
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

const MapCard = ({ title = "Sparsh Skin Clinic, Nagpur" }) => {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    title
  )}&output=embed&z=15&disableDefaultUI=true`;

  return (
    <div className="bg-white w-full h-48 rounded-2xl shadow-md overflow-hidden">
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
      <h2 className="text-4xl w-full font-bold text-black m-4 md:mb-6 text-center pb-2">
        Contact Us
      </h2>

      <div
        className="mb-
      6 text-left text-xl w-full "
      >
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
        <h4 className="text-2xl font-medium text-left px-2 text-black my-3">
          WhatsApp Link
        </h4>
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

function ContactForm({ formData, onChange, onSubmit }) {
  return (
    <div className="w-full">
      <div
        className="bg-[#FEEBE4] rounded-xl p-4 md:p-6 w-full max-w-md mx-auto
                   shadow-[-5px_0_5px_-5px_rgba(0,0,0,0.3),0_5px_5px_-5px_rgba(0,0,0,0.3)]"
      >
        <form onSubmit={onSubmit} className="space-y-4 text-left">
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData?.name}
              onChange={onChange}
              placeholder="Enter Name"
              className="w-full border border-red-400 bg-white rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={formData?.mobile}
              onChange={onChange}
              placeholder="Enter Mobile No."
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Mail Id</label>
            <input
              type="email"
              name="email"
              value={formData?.email}
              onChange={onChange}
              placeholder="Enter Mail"
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Notes</label>
            <textarea
              name="note"
              value={formData?.note}
              onChange={onChange}
              placeholder="Enter Notes"
              rows="3"
              className="w-full border bg-white border-red-400 rounded-md px-4 py-2 focus:outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1E1874] text-xl text-white font-semibold p-2 rounded-lg shadow-md transition border border-[#6760CA]"
          >
            Contact Us
          </button>
        </form>
      </div>
    </div>
  );
}
