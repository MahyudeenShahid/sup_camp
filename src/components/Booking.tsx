"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Booking() {
  const container = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useGSAP(() => {
    gsap.from(formRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative z-30 bg-cream-50 pt-32 pb-48 px-6 md:px-12 w-full">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Text Section */}
        <div>
          <h2 className="font-serif text-5xl md:text-7xl text-espresso-900 leading-tight mb-8">
            Don't have a board? <br/>
            <span className="italic font-light">No problem!</span>
          </h2>
          <p className="text-espresso-900/70 text-lg mb-12 max-w-md">
            You can rent a SUP from us. Additional discount when renting two or more.
          </p>

          <div className="flex gap-12 font-serif text-2xl text-espresso-900">
            <div>
              <p className="text-sm font-sans tracking-widest uppercase text-espresso-900/50 mb-2">Mon - Thu</p>
              <p>1 hr / 300₽</p>
              <p>Day / 1500₽</p>
            </div>
            <div>
              <p className="text-sm font-sans tracking-widest uppercase text-espresso-900/50 mb-2">Fri - Sun</p>
              <p>1 hr / 500₽</p>
              <p>Day / 2000₽</p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <form ref={formRef} className="bezel-outer p-4 group">
          <div className="bezel-inner p-10 flex flex-col gap-6">
            <h3 className="font-serif text-3xl text-espresso-900 mb-4">Book your SUP</h3>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-espresso-900/50">Your Name</label>
              <input type="text" className="w-full bg-transparent border-b border-espresso-900/20 py-3 text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:border-espresso-900 transition-colors" placeholder="Ivan Ivanov" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-espresso-900/50">Phone Number</label>
              <input type="tel" className="w-full bg-transparent border-b border-espresso-900/20 py-3 text-espresso-900 placeholder:text-espresso-900/30 focus:outline-none focus:border-espresso-900 transition-colors" placeholder="+7 (999) 000-00-00" />
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-xs tracking-widest uppercase text-espresso-900/50">Number of SUPs</label>
                <select className="w-full bg-transparent border-b border-espresso-900/20 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors appearance-none">
                  <option>1</option>
                  <option>2</option>
                  <option>3+</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-xs tracking-widest uppercase text-espresso-900/50">Date</label>
                <input type="date" className="w-full bg-transparent border-b border-espresso-900/20 py-3 text-espresso-900 focus:outline-none focus:border-espresso-900 transition-colors" />
              </div>
            </div>

            <MagneticButton className="mt-8 w-full block">
              <button className="relative group/btn flex items-center justify-between w-full rounded-full bg-espresso-900 text-cream-50 px-8 py-4 overflow-hidden">
                <span className="relative z-10 font-bold tracking-[0.2em] uppercase text-sm">Send Request</span>
                <div className="relative z-10 w-8 h-8 rounded-full bg-cream-50/10 flex items-center justify-center group-hover/btn:bg-cream-50 transition-colors duration-500">
                  <ArrowUpRight className="w-4 h-4 text-cream-50 group-hover/btn:text-espresso-900 transition-colors duration-500" />
                </div>
                <div className="absolute inset-0 bg-espresso-950 scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"></div>
              </button>
            </MagneticButton>
          </div>
        </form>

      </div>
    </section>
  );
}
