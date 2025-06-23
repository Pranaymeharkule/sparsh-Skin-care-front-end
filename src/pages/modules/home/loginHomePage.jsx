import React from 'react';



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
const LoginHomePage = () => {


  return (
    <div className="text-xl font-semibold bg-white shadow-md p-6 rounded-lg">
    return (
    <div className="bg-pink-50 min-h-screen font-sans p-4 md:p-10">
      {/* Hero Section */}
      <section className="bg-[#dab6c4] rounded-xl p-6 md:p-10 flex flex-col-reverse md:flex-row items-center md:items-start justify-between">
        {/* Left: Text Content */}
        <div className="md:w-1/2 w-full text-white flex flex-col justify-center md:justify-center items-start">
          <h2 className="text-lg font-semibold text-blue-900">Aspects Defines Good</h2>
          <h1 className="text-4xl font-extrabold mb-4 text-white">Skincare Clinic</h1>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Skin Treatment</li>
            <li>Antiaging & Cosmetic Services</li>
            <li>Hair Treatment</li>
            <li>Nail Treatment</li>
          </ul>
          <div className="mt-6 flex gap-4">
            <button className="bg-blue-900 text-white rounded-full px-5 py-2 text-sm shadow hover:bg-blue-800 transition">
              Book Appointment
            </button>
            <button className="border border-white text-white rounded-full px-5 py-2 text-sm hover:bg-white hover:text-[#dab6c4] transition">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Hero Image */}
        <div className="md:w-1/2 w-full flex justify-center mb-6 md:mb-0">
          <img
            src="image1.png"
            alt="Skincare"
            className="rounded-xl w-full max-w-md object-cover"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="text-center mt-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Specialized Services</h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          Comprehensive dermatological and cosmetic treatments tailored to your unique needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition-all"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover rounded-xl"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
    </div>
  );
};

export default LoginHomePage;
