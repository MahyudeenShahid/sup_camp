"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RippedPaper from "./RippedPaper";
import HeroRipple from "./HeroRipple";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const subtitle = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from(title.current, {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      delay: 0.5,
    })
    .from(subtitle.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=1");
    
  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-espresso-950"
    >
      <HeroRipple />
      
      <div className="absolute inset-0 bg-espresso-950/40 z-10"></div>

      {/* Massive Typography Block */}
      <div className="relative z-20 w-full px-6 md:px-12 text-center flex flex-col items-center">
        <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-cream-50/80 mb-6 border border-cream-50/20 px-4 py-2 rounded-full backdrop-blur-md">
          SUP-Boarding
        </p>
        <h1 ref={title} className="font-serif text-5xl md:text-8xl lg:text-[10rem] text-cream-50 leading-[0.9] tracking-tight">
          ACCESSIBLE <br/> <span className="italic font-light">TO EVERYONE</span>
        </h1>
        <p ref={subtitle} className="mt-8 max-w-xl text-cream-50/80 text-sm md:text-base font-medium tracking-wide">
          GET ON A BOARD SOON AND GET UNFORGETTABLE PLEASURE!
          <br/>KAMCHATKA CAMP 10 DAYS / 9 NIGHTS.
        </p>
      </div>

      <RippedPaper position="bottom" />
    </section>
  );
}
