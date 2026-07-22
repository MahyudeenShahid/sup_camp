import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ToursBento from "@/components/ToursBento";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-50 overflow-x-hidden selection:bg-espresso-900 selection:text-cream-50 relative">
      <Navbar />
      <Hero />
      
      <ToursBento />
      <Testimonials />
      <Booking />
      <Footer />
    </main>
  );
}
