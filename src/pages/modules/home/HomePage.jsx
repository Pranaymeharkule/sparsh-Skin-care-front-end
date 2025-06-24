import React from "react";

const services = [
  {
    title: "Skin Treatment",
    image: "image2.png", // Ensure this is placed inside public/ folder
  },
  {
    title: "Hair Treatment",
    image: "image4.png",
  },
  {
    title: "Cosmetic Procedures",
    image: "image3.png",
  },
];

export default function SkincareClinicPage() {
  return (
    <div className="bg-pink-50 min-h-screen font-sans p-4 md:p-10">
      {/* Hero Section */}
    <section className="bg-[#dab6c4] rounded-xl flex flex-col-reverse md:flex-row items-center max-w-6xl mx-auto md:items-stretch justify-between overflow-hidden">
  {/* Left: Text Content */}
  <div className="md:w-1/2 w-full text-white flex flex-col justify-center items-start px-6 py-10 sm:px-8 md:px-10">
    <h2 className="text-base sm:text-lg font-semibold text-blue-900">
      Aspects Defines Good
    </h2>
    <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-white">
      Skincare Clinic
    </h1>
    <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
      <li>Skin Treatment</li>
      <li>Antiaging & Cosmetic Services</li>
      <li>Hair Treatment</li>
      <li>Nail Treatment</li>
    </ul>
    <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
      <button className="bg-blue-900 text-white rounded-full px-5 py-2 text-sm shadow hover:bg-blue-800 transition w-full sm:w-auto">
        Book Appointment
      </button>
      <button className="border border-white text-white rounded-full px-5 py-2 text-sm hover:bg-white hover:text-[#dab6c4] transition w-full sm:w-auto">
        Contact Us
      </button>
    </div>
  </div>

  {/* Right: Hero Image */}
  <div className="md:w-1/2 w-full h-64 sm:h-80 md:h-auto flex justify-center items-center">
    <img
      src="image1c.png"
      alt="Skincare"
      className="w-full max-h-[500px] object-cover rounded-t-xl md:rounded-none md:rounded-tr-xl md:rounded-br-xl transform -scale-x-100"
    />
  </div>
</section>



      {/* Services Section */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Specialized Services</h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          Comprehensive dermatological and cosmetic treatments tailored to your unique needs
        </p>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6  mt-8 max-w-6xl mx-auto">
  {services.map((service, index) => (
    <div
      key={index}
      className="bg-[#EED9D2] p-4 rounded-3xl  mt-10 flex flex-col items-center text-center hover:shadow-md transition-all"
    >
      <img
        src={service.image}
        alt={service.title}
        className="w-40 h-50 object-cover mt-5 rounded-full mb-4"
      />
      <div className="flex items-center justify-center gap-1 text-md font-semibold text-white bg-[#B49190] px-4 py-2 rounded-xl">
        {service.title}
        <span className="ml-1">↗</span>
      </div>
    </div>
  ))}
</div>

      </section>
    </div>
  );
}
