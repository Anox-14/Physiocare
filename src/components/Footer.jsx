  const phoneNumber = "918009877517"; // what number should be hide
  const message = "नमस्ते, मुझे फिजियोथेरेपी अपॉइंटमेंट बुक करना है।";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

const Footer = () => {
  return (
    <footer className="bg-white px-6 md:px-12 py-8 border-t border-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-green-500 font-bold text-sm">
          <a href={whatsappUrl}><span className="text-xl">📞</span> Chat on WhatsApp</a>
          
        </div>
        <h3 className="text-blue-800 font-bold"> <span className="text-xl">📞</span><a href={`tel:+918009877517`}></a> Mobile : 8009877517</h3>
        <div className="flex gap-6 items-center">
          <span className="text-blue-400 text-xl cursor-pointer">🐦</span>
          <span className="text-blue-800 text-xl cursor-pointer font-bold">f</span>
          <div className="bg-[#1a4f8b] rounded-full w-6 h-6 flex items-center justify-center text-white text-[10px] font-bold">
            in
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;