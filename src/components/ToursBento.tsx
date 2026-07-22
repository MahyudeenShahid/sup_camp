"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const tours = [
  {
    title: "City Walks",
    desc: "A completely new perspective on the city. You'll see things you'd never notice walking.",
    image: "https://images.unsplash.com/photo-1506546371569-8e658bb2bd20?q=80&w=2800&auto=format&fit=crop", 
    colSpan: "col-span-1 md:col-span-8",
    rowSpan: "row-span-2",
  },
  {
    title: "Kamchatka Camp",
    desc: "10 days / 9 nights of unforgettable SUP boarding around volcanos.",
    image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1400&auto=format&fit=crop",
    colSpan: "col-span-1 md:col-span-4",
    rowSpan: "row-span-1",
  },
  {
    title: "Sunset Routes",
    desc: "Evening calm waters with glowing horizons.",
    image: "https://images.unsplash.com/photo-1563583695276-2e9ba420d930?q=80&w=1400&auto=format&fit=crop",
    colSpan: "col-span-1 md:col-span-4",
    rowSpan: "row-span-1",
  }
];

export default function ToursBento() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Scroll entry animations using ScrollTrigger batch
    ScrollTrigger.batch(".bento-card", {
      interval: 0.1,
      batchMax: 3,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: "power3.out" }),
      start: "top 85%",
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative z-30 bg-cream-50 pt-24 pb-32 px-4 md:px-12 w-full">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium border border-espresso-900/10 mb-4">
              Breathtaking Routes
            </div>
            <h2 className="font-serif text-5xl md:text-7xl text-espresso-900 leading-tight">Our SUP-Tours</h2>
          </div>
          <p className="max-w-sm text-espresso-900/70 text-sm font-medium">
            We offer routes for both beginners with no experience and advanced riders looking for a challenge.
          </p>
        </div>

        {/* The Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {tours.map((tour, idx) => (
            <div 
              key={idx} 
              className={`bento-card opacity-0 translate-y-16 ${tour.colSpan} ${tour.rowSpan} bezel-outer group cursor-pointer`}
            >
              <div className="bezel-inner w-full h-full min-h-[300px] md:min-h-[400px] relative overflow-hidden flex flex-col justify-end p-8">
                {/* Image Background */}
                <div 
                  className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  style={{ backgroundImage: `url(${tour.image})` }}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-espresso-950/90 via-espresso-950/30 to-transparent" />
                
                {/* Content */}
                <div className="relative z-20 flex justify-between items-end w-full">
                  <div className="max-w-md">
                    <h3 className="font-serif text-3xl md:text-4xl text-cream-50 mb-3">{tour.title}</h3>
                    <p className="text-cream-50/80 text-sm font-medium leading-relaxed">{tour.desc}</p>
                  </div>
                  
                  {/* Button-in-Button Architecture */}
                  <div className="w-12 h-12 rounded-full bg-cream-50/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-cream-50/20 group-hover:bg-cream-50 group-hover:border-transparent transition-colors duration-500">
                    <div className="w-8 h-8 rounded-full bg-cream-50/10 flex items-center justify-center group-hover:bg-espresso-900 transition-colors duration-500">
                      <ArrowUpRight className="w-4 h-4 text-cream-50 group-hover:text-cream-50 transition-transform duration-500 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
