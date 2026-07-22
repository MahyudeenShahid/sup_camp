"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Marquee() {
  const container = useRef<HTMLDivElement>(null);
  const text1 = useRef<HTMLDivElement>(null);
  const text2 = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });

    // Move text1 left, text2 right
    tl.to(text1.current, { xPercent: -20, ease: "none" }, 0)
      .to(text2.current, { xPercent: 20, ease: "none" }, 0);

  }, { scope: container });

  return (
    <section ref={container} className="w-full py-24 bg-cream-50 overflow-hidden flex flex-col gap-4 z-20 relative">
      <div 
        ref={text1} 
        className="flex whitespace-nowrap font-serif text-[12vw] leading-none text-espresso-900 uppercase tracking-tighter w-[200%]"
        style={{ transform: "translateX(0%)" }}
      >
        <span className="pr-12 italic font-light">Breathe.</span>
        <span className="pr-12">Paddle.</span>
        <span className="pr-12 italic font-light">Explore.</span>
        <span className="pr-12">Connect.</span>
        <span className="pr-12 italic font-light">Breathe.</span>
        <span className="pr-12">Paddle.</span>
        <span className="pr-12 italic font-light">Explore.</span>
      </div>
      <div 
        ref={text2} 
        className="flex whitespace-nowrap font-serif text-[12vw] leading-none text-espresso-900/10 uppercase tracking-tighter w-[200%]"
        style={{ transform: "translateX(-20%)" }}
      >
        <span className="pr-12">Adventure.</span>
        <span className="pr-12 italic font-light">Nature.</span>
        <span className="pr-12">Freedom.</span>
        <span className="pr-12 italic font-light">Balance.</span>
        <span className="pr-12">Adventure.</span>
        <span className="pr-12 italic font-light">Nature.</span>
        <span className="pr-12">Freedom.</span>
      </div>
    </section>
  );
}
