import React from "react";

const images = [
  "/image2.png",
  "/image2.png",
  "/image3.png",
  "/image4.png",
  "/image2.png",
  "/image2.png",
  "/image3.png",
  "/image4.png",
];

const testimonials = [
  { name: "Arun Mehta", role: "Derma Patient" },
  { name: "Vitthal Rao", role: "Derma Patient" },
  { name: "Neha Kadam", role: "Derma Patient" },
  { name: "Prajakta Gore", role: "Derma Patient" },
];

const GalleryPage = () => {
  return (
    <div className="  p-4 mb-20 px-3 md:px-6 mx-12">
      {/* Gallery */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-white p-2 rounded-tl-4xl  rounded-br-4xl py-3 px-5 ">
          {images.map((src, index) => (
            <div
              key={index}
              className="bg-white p-2   rounded-tl-4xl  rounded-br-4xl"
            >
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-52 object-cover bg-[#C1A2AB]  rounded-tl-4xl  rounded-br-4xl"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mt-25 mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>
        <div className="grid  grid-cols-1 sm:grid-cols-2  mt-20 mb-20  md:grid-cols-4 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 h-58 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-sm text-gray-700 mb-4 italic">
                “Skin care isn’t luxury; it’s your daily commitment to nurturing
                your unique beauty.”
              </p>
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-gray-500">{t.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
