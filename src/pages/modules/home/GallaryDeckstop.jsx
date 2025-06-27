import React, { useEffect, useState } from "react";
import conf from "../../../config";
import useFetch from "../../../hooks/useFetch";
import Testimonials from "../../../components/Testimonials";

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
  const [fetchData] = useFetch();
  const [error, setError] = useState("");
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCabDetail = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchData({
          method: "GET",
          url: `${conf.baseUrl}/v1/gallery`,
        });
        if (res.success && res.data) {
          setGallery(res.data);
        } else {
          setError(res.message || "Something went wrong.");
          setGallery([]); // empty fallback
        }
      } catch (err) {
        setError(err.message || "Something went wrong.");
        setGallery([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCabDetail();
  }, [fetchData]);

  useEffect(() => {
    const fetchCabDetail = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchData({
          method: "GET",
          url: `${conf.baseUrl}/v1/testimonial`,
        }); 
        setTestimonials(res);
        // if (res.success && res.data) {
        // } else {
        //   setError(res.message || "Something went wrong.");
        //   setTestimonials([]); // empty fallback
        // }
      } catch (err) {
        setError(err.message || "Something went wrong.");
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCabDetail();
  }, [fetchData]);
  return (
    <div className="  p-4 mb-20 px-3 md:px-6 mx-12">
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-white p-2 rounded-tl-4xl rounded-br-4xl py-3 px-5 max-w-fit mx-auto">
          {gallery.map((img, index) => (
            <div
              key={index}
              className="bg-white p-2 rounded-tl-4xl  rounded-br-4xl "
            >
              <img
                src={img.image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-52 object-cover bg-[#C1A2AB]  rounded-tl-4xl  rounded-br-4xl"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />
    </div>
  );
};

export default GalleryPage;
