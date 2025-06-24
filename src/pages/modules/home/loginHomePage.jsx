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
    <div className="bg-transparent backdrop-blur-sm min-h-screen font-sans p-4 mt-20 md:p-10">
      {/* Hero Section */}
   <section className="bg-[#dab6c4] rounded-xl flex flex-col-reverse md:flex-row items-center md:items-stretch justify-between min-h-[500px]  overflow-hidden">
  {/* Left: Text Content */}
  <div className="md:w-1/2 w-full text-white flex flex-col justify-center items-center text-center px-6 py-10 sm:px-8 md:px-10">

    <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
      Aspects Defines Good
    </h2>
    <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 text-white">
      Skincare Clinic
    </h1>
    <ul className="list-disc  space-y-1 sm:text-xl text-white">
      <li>Skin Treatment</li>
      <li>Antiaging Cosmetic</li>
      <li>Hair Treatment</li>
      <li>Nail Treatment</li>
    </ul>
    <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
      <button className="bg-blue-900 text-white rounded-full px-5 py-2 text-sm shadow hover:bg-blue-800 transition w-full sm:w-auto">
        Book Appointment
      </button>
      <button className="border border-blue-900 text-white rounded-full px-5 py-2 text-sm hover:bg-white hover:text-[#dab6c4] transition w-full sm:w-auto">
        Contact Us
      </button>
    </div>
  </div>

  {/* Right: Hero Image */}
  <div className="md:w-full ml-0 w-full h-[300px] md:h-auto md:flex md:justify-end">
    <img
      src="image1.png"
      alt="Skincare"
      className="w-full h-full object-cover  md:w-full md:h-full rounded-t-xl md:rounded-t-none md:rounded-tr-xl md:rounded-br-xl transform -scale-x-100"
    />
  </div>
</section>




      {/* Services Section */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900">Our Specialized Services</h2>
        <p className="text-gray-600 mt-2 max-w-85 mx-auto">
          Comprehensive dermatological and cosmetic treatments tailored to your unique needs
        </p>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-6xl mx-auto">
  {services.map((service, index) => (
    <div
      key={index}
      className="bg-[#B49190] rounded-2xl overflow-hidden text-white hover:shadow-lg transition-all"
    >
      {/* Title bar */}
      <div className="flex  items-center px-4 py-3">
        <h3 className="text-xl sm:text-2xl font-semibold">{service.title}</h3>
<span className="text-2xl px-3 sm:text-2xl w-bold size-[32px]">↗</span>

      </div>

      {/* Image section with visible side gap */}
      <div className="bg-[#FEEBE4] h-64 flex ml-5 mr-5 mb-5 mt-5 rounded-2xl items-center justify-center overflow-hidden">
  <img
    src={service.image}
    alt={service.title}
    className="max-h-56 max-w-full h-auto w-auto object-contain mx-auto"
  />
</div>

    </div>
  ))}
</div>



      </section>
    </div>
  );
}
