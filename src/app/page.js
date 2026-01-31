
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Specialized from "@/components/Specialized";
// import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import ContactButtons from "@/components/ContactButtons";

export default function Home() {
  return (
    
    
    <main className="relative min-h-screen bg-white">
      {/* 1. Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Services Grid */}
      <section id="service">
        <Services />
      </section>
      
      <Specialized />
      {/* 4. Testimonials / Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Footer */}
      <Footer />

      {/* 6. Floating WhatsApp Button 
          Placing it last ensures it sits on top of all other content
      */}
      {/* <WhatsAppButton /> */}
      <ContactButtons/>
    </main>
  );
}
