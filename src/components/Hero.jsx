import Image from "next/image";

const phoneNumber = "8009877517"; // what number should be hide
const message = "नमस्ते, मुझे फिजियोथेरेपी अपॉइंटमेंट बुक करना है।";
const encodedMessage = encodeURIComponent(message);
const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodedMessage}`;

const Hero = () => {
  return (
    <section className="bg-white px-6 md:px-12 py-12 md:py-24 max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-10">
      {/* 1. Content Area (Downside on Mobile, Right side on Desktop) */}
      <div className="text-center lg:text-left lg:w-1/2 order-2 lg:order-1">
        <h1 className="text-3xl md:text-6xl font-extrabold text-[#1a4f8b] leading-tight mb-6">
          Recover Faster with <br />
          <span className="text-blue-500">Expert</span> Physiotherapy Care
        </h1>
        <p className="text-gray-500 text-base md:text-lg mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
          Experience relief from pain, improved mobility, and tailored plans
          designed for your unique needs.
        </p>
        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
          <button className="bg-[#3b82f6] text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-700 transition-all">
            <a href={`tel:+91${phoneNumber}`}>Book Appointment</a> 
          </button>
          <button className="bg-[#e2f2ed] text-[#4a9d80] px-10 py-4 rounded-2xl font-bold hover:bg-[#d4e9e2] transition-all">
            Free Consultation
          </button>
        </div>
      </div>

      {/* 2. Image Area (Upward on Mobile, Left side on Desktop) */}
      <div className="w-full lg:order-2 lg:w-1/2">
        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
          <Image
            src="/image/hero-physiotherapy-varanasi.avif"
            alt="Physiotherapist in Varanasi treating patient"
            // className="w-full h-[300px] md:h-[500px] object-cover"
            width={600}
            height={300}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
