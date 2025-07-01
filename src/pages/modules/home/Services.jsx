export default function Services() {
  const services = [
    {
      title: "Skin Treatment",
      image: "/image7.png", // Local image
      items: [
        "Psoriasis",
        "Tattoo Removal",
        "Chemical Peeling",
        "Derma roller for acne scar",
        "Vitiligo surgery and skin grafting",
        "Intophoresis for excessive sweating",
      ],
    },
    {
      title: "Hair Treatment",
      image: "/image8.png", // Local image
      items: [
        "PRP",
        "Alopecia",
        "Hair transplant",
        "Hair fall Solutions",
        "Hair thickening Solutions",
        "Permanent hair reduction (Face & Body)",
      ],
    },
    {
      title: "Cosmetic Proced..",
      image: "/image10.png", // Local image
      items: [
        "Laser for wrinkles reduction & skin",
        "Advance Medi facials",
        "Microblading & Micropigmentation",
        "Botox and fillers",
        "Painless ear & Nose piercing",
        "Stretch Mark reduction",
      ],
    },
  ];

  return (
    <div className="py-4 mb-20 mx-4 lg:mx-10">
      <h2 className="text-3xl font-bold text-center mb-10">Our services</h2>
      
      <div className="grid grid-cols-[repeat(auto-fit,_minmax(20rem,_1fr))] gap-7 justify-center">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#C1A2AB] rounded-2xl p-6 shadow-md text-white"
          >
            {service.image && (
              <img
                src={service.image}
                alt={service.title}
                className="rounded-xl mb-4 w-full aspect-video object-cover"
              />
            )}
            <h3 className="text-xl sm:text-2xl font-semibold mb-3">
              {service.title}
            </h3>
            <ul className="space-y-1 text-base">
              {service.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
