"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RippedPaper from "./RippedPaper";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax background moving slower than scroll
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Massive typography moving slightly faster
    gsap.to(textRef.current, {
      yPercent: 50,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-[120vh] overflow-hidden flex flex-col justify-end">
      {/* Background with placeholder generated image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat w-full h-[140%]"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516104862410-620ee6b2a4ba?q=80&w=2800&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-espresso-950/80"></div>
      </div>

      {/* Massive Typography Block */}
      <div ref={textRef} className="relative z-10 w-full px-6 md:px-12 pb-48 text-center flex flex-col items-center">
        <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-cream-50/80 mb-6 border border-cream-50/20 px-4 py-2 rounded-full backdrop-blur-md">
          SUP-Boarding
        </p>
        <h1 className="font-serif text-5xl md:text-8xl lg:text-[10rem] text-cream-50 leading-[0.9] tracking-tight">
          ACCESSIBLE <br/> <span className="italic font-light">TO EVERYONE</span>
        </h1>
        <p className="mt-8 max-w-xl text-cream-50/80 text-sm md:text-base font-medium tracking-wide">
          GET ON A BOARD SOON AND GET UNFORGETTABLE PLEASURE!
          <br/>KAMCHATKA CAMP 10 DAYS / 9 NIGHTS.
        </p>
      </div>

      <RippedPaper position="bottom" />
    </section>
  );
}
