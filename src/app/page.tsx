import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoutePath from "@/components/RoutePath";
import ToursBento from "@/components/ToursBento";
import Equipment from "@/components/Equipment";
import Marquee from "@/components/Marquee";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-50 overflow-x-hidden selection:bg-espresso-900 selection:text-cream-50 relative">
      <Navbar />
      <Hero />
      <RoutePath />
      <ToursBento />
      <Equipment />
      <Marquee />
      <Testimonials />
      <FAQ />
      <Booking />
      <Footer />
    </main>
  );
}
