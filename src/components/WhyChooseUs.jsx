const WhyChooseUs = () => {
  const testimonials = [
    { name: "Sailesh Dubey", role: "Physiotherapist", img: "https://i.pravatar.cc/100?u=2" },
    { name: "Ios Aom", role: "Patient", img: "https://i.pravatar.cc/100?u=1" }
  ];

  return (
    <section className="bg-[#f8fafc] px-6 md:px-12 py-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-bold text-gray-800 mb-6 px-2">Why Choose Us</h2>
        <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-sm space-y-8 md:space-y-0 md:grid md:grid-cols-2 md:gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="flex items-center gap-4">
              <img src={t.img} className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-blue-50" alt={t.name} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{t.name}</h4>
                    <p className="text-[10px] md:text-xs text-gray-400">{t.role}</p>
                  </div>
                  <div className="text-yellow-400 text-[10px] md:text-xs">★★★★★</div>
                </div>
                <p className="text-[11px] md:text-sm text-gray-500 italic mt-1">
                  "Native expertise that aligns your journey to unique needs."
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;