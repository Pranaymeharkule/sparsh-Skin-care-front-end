import React, { useRef, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";

const Testimonials = ({ testimonials }) => {
  const scrollRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);

  // Measure card width on mount/responsive change
  useEffect(() => {
    const updateCardWidth = () => {
      if (scrollRef.current?.firstChild) {
        setCardWidth(scrollRef.current.firstChild.offsetWidth + 24); // include gap
      }
    };

    updateCardWidth();
    window.addEventListener("resize", updateCardWidth);
    return () => window.removeEventListener("resize", updateCardWidth);
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "next" ? cardWidth : -cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="max-w-6xl mx-auto mt-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>

      <div className="relative">
        {/* Scrollable container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scroll-px-6 snap-x snap-mandatory pb-4 hide-scrollbar"
        >
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="min-w-[250px] max-w-[300px] snap-start bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition text-left flex-shrink-0"
            >
              <p className="text-base mb-4">
                “Skin care isn’t luxury; it’s your daily commitment to nurturing
                your unique beauty.”
              </p>
              <div className="flex items-center gap-4">
                {t.image ? (
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                    <FaRegUser className="text-lg" />
                  </div>
                )}
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-end mt-4 gap-2 text-white">
          <button
            onClick={() => handleScroll("prev")}
            className="w-8 h-8 flex items-center justify-center bg-[#716FCD] rounded-full hover:bg-[#5d5bb5]"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={() => handleScroll("next")}
            className="w-8 h-8 flex items-center justify-center bg-[#716FCD] rounded-full hover:bg-[#5d5bb5]"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
