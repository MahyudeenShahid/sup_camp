"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RippedPaper from "./RippedPaper";

gsap.registerPlugin(ScrollTrigger);

export default function Equipment() {
  const container = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax the board image
    gsap.from(boardRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Fade up the text
    gsap.from(textRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: container.current,
        start: "top 60%",
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full py-32 bg-espresso-950 text-cream-50 overflow-hidden">
      <RippedPaper position="top" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16 mt-16">
        
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col gap-6">
          <h2 className="font-serif text-5xl md:text-7xl leading-tight">
            Premium <br/> <span className="italic font-light">Equipment</span>
          </h2>
          <p className="text-cream-50/70 text-lg max-w-md">
            We don't compromise on quality. Our fleet consists of top-tier touring and all-around boards from industry leaders, ensuring maximum stability, glide, and safety on the water.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {['Carbon Fiber Paddles', 'Ultra-Stable Touring Boards', 'Premium Safety Gear', 'Waterproof Dry Bags'].map((item, idx) => (
              <li key={idx} className="flex items-center gap-4 text-cream-50 font-medium uppercase tracking-widest text-sm border-b border-cream-50/10 pb-4">
                <span className="text-espresso-500 text-xs">0{idx + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full md:w-1/2 relative h-[60vh] md:h-[80vh]">
          <img 
            ref={boardRef}
            src="https://images.unsplash.com/photo-1595133668744-2c67d34190b2?q=80&w=1400&auto=format&fit=crop" 
            alt="SUP Board" 
            className="w-full h-full object-cover rounded-3xl shadow-2xl"
          />
        </div>

      </div>
      
    </section>
  );
}
