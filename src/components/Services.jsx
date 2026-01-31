import React from 'react';
import Image from 'next/image';

const mainServices = [
  {
    title: "ORTHOPAEDIC PHYSIOTHERAPY",
    image: "/image/orthopaedic-physiotherapy-treatment-varanasi.jpg",
    des: "Orthopaedic physiotherapy treatment in Varanasi for back, knee and joint pain",
    items: [
      "Back Pain / Neck Pain", "Slip Disc / Sciatica", "Knee Pain / OA", 
      "Shoulder Pain / Frozen Shoulder", "Sports Injury Rehab", 
      "Fracture Rehabilitation", "Pre & Post Orthopaedic Surgery"
    ]
  },
  {
    title: "NEUROLOGICAL REHABILITATION",
    image: "/image/neurological-rehabilitation-physiotherapy-varanasi.avif",
    des: "Neurological rehabilitation physiotherapy in Varanasi for stroke and spinal cord injury",
    items: [
      "Stroke Rehabilitation", "Spinal Cord Injury", "Parkinson’s Disease", 
      "Facial Palsy", "GBS / Neuropathy", "Balance & Gait Training"
    ]
  },
  {
    title: "ONCOLOGICAL REHABILITATION",
    image: "/image/oncological-physiotherapy-rehabilitation-varanasi.jpg",
    des: "Oncological physiotherapy rehabilitation in Varanasi for cancer recovery",
    items: [
      "Cancer Rehabilitation", "Post Chemo & Radiation Rehab", 
      "Lymphedema Management", "Cancer-related Fatigue", "Post Surgical Onco Rehab"
    ]
  },
  {
    title: "ICU & CRITICAL CARE",
    image: "/image/icu-critical-care-physiotherapy-varanasi.avif",
    des: "ICU and critical care physiotherapy in Varanasi for ventilated and post ICU patients",
    items: [
      "Ventilator Patient Care", "Chest Physiotherapy", "Early Mobilization", 
      "Post ICU Weakness", "Pre-surgical Conditioning", "Post-surgical Recovery"
    ]
  }
];

const Services = () => {
  return (
    <section className="bg-slate-50 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1a4f8b] mb-10 text-center md:text-left tracking-tight">
          Our Physiotherapy Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mainServices.map((service, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100">
              <Image src={service.image} alt={service.des} width={400} height={300} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold text-blue-900 mb-4 h-12 flex items-center">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-blue-500 font-bold">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;