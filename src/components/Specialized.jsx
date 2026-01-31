import React from "react";
import Image from "next/image";

const techniques = [
  {
    name: "Dry Needling Therapy",
    img: "/image/dry-needling-physiotherapy-treatment-varanasi.avif",
    alt: "Dry needling physiotherapy treatment in Varanasi for muscle pain relief",
  },
  {
    name: "Cupping Therapy",
    img: "/image/cupping-therapy-physiotherapy-treatment-varanasi.webp",
    alt: "Cupping therapy physiotherapy treatment in Varanasi for pain management",
  },
  {
    name: "Manual Therapy",
    img: "/image/manual-therapy-physiotherapy-treatment-varanasi.webp",
    alt: "Manual therapy physiotherapy treatment in Varanasi for joint mobility",
  },
  {
    name: "Taping Techniques",
    img: "/image/taping-techniques-physiotherapy-varanasi.jpg",
    alt: "Kinesio taping physiotherapy techniques in Varanasi for injury support",
  },
  {
    name: "IASTM & MFR",
    img: "/image/iastm-myofascial-release-physiotherapy-varanasi.webp",
    alt: "IASTM and myofascial release physiotherapy treatment in Varanasi",
  },
  {
    name: "Electrotherapy",
    img: "/image/electrotherapy-physiotherapy-treatment-varanasi.webp",
    alt: "Electrotherapy physiotherapy treatment in Varanasi for pain relief",
  },
];

const Specialized = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase">
              Premium Care
            </span>
            <h2 className="text-3xl font-bold text-[#1a4f8b] mt-1">
              Specialized Treatment Techniques
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-xs italic border-l-2 border-blue-600 pl-4">
            Advanced healing methods for faster recovery and pain management.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techniques.map((item, i) => (
            <div
              key={i}
              className="group relative rounded-4xl overflow-hidden h-48 shadow-md"
            >
              <img
                src={item.img}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt={item.alt}
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-xs md:text-sm font-bold leading-tight">
                  ✳ {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialized;
