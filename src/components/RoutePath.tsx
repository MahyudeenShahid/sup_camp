"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RoutePath() {
  const container = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const block1Ref = useRef<HTMLDivElement>(null);
  const block2Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Draw the dotted line SVG on scroll
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
      
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      });
    }

    // Fade up blocks
    [block1Ref.current, block2Ref.current].forEach((block, idx) => {
      gsap.from(block, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: block,
          start: "top 80%",
        }
      });
    });

  }, { scope: container });

  // A CSS clip-path polygon simulating a ripped paper edge on top and bottom
  const rippedClipPath = "polygon(0% 4%, 2% 0%, 5% 5%, 8% 1%, 11% 5%, 15% 0%, 18% 4%, 22% 1%, 25% 6%, 28% 0%, 32% 4%, 35% 1%, 38% 5%, 42% 0%, 45% 4%, 48% 1%, 52% 5%, 55% 0%, 58% 4%, 62% 1%, 65% 5%, 68% 0%, 72% 4%, 75% 1%, 78% 6%, 82% 0%, 85% 4%, 88% 1%, 92% 5%, 95% 0%, 98% 4%, 100% 0%, 100% 95%, 98% 100%, 95% 95%, 92% 99%, 88% 95%, 85% 100%, 82% 95%, 78% 99%, 75% 95%, 72% 100%, 68% 95%, 65% 99%, 62% 95%, 58% 100%, 55% 95%, 52% 99%, 48% 95%, 45% 100%, 42% 95%, 38% 99%, 35% 95%, 32% 100%, 28% 95%, 25% 99%, 22% 95%, 18% 100%, 15% 95%, 11% 99%, 8% 95%, 5% 100%, 2% 95%, 0% 100%)";

  return (
    <section ref={container} className="relative z-20 bg-cream-50 w-full pt-32 pb-48 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative min-h-[1000px] md:min-h-[800px]">
        
        {/* Absolute SVG for dotted path */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-0" preserveAspectRatio="none" viewBox="0 0 1000 800">
          <path 
            ref={pathRef}
            d="M 350 250 L 600 450 L 450 650 L 700 700" 
            fill="none" 
            stroke="rgba(42,36,33,0.3)" 
            strokeWidth="3" 
            strokeDasharray="10 10" 
            strokeLinecap="round"
          />
        </svg>

        {/* Block 1: Left */}
        <div ref={block1Ref} className="relative z-10 w-full md:w-5/12 mb-24 md:mb-0 mt-12">
          <div 
            className="w-full aspect-video md:aspect-[4/3] bg-cover bg-center mb-8 relative"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1544332578-8386348c3b0d?q=80&w=1200&auto=format&fit=crop')",
              clipPath: rippedClipPath
            }}
          />
          <h3 className="font-serif text-3xl md:text-5xl text-espresso-900 mb-4 leading-tight">
            OUR <br/> <span className="italic font-light">SUP TOURS</span>
          </h3>
          <p className="text-espresso-900/70 text-sm tracking-wide leading-relaxed uppercase">
            Breathtaking and unforgettable. Paddle through calm waters, explore hidden coves, and reconnect with nature.
          </p>
        </div>

        {/* Block 2: Right */}
        <div ref={block2Ref} className="relative z-10 w-full md:w-5/12 md:absolute md:right-0 md:top-[400px]">
          <div className="flex flex-col-reverse md:flex-col">
            <div className="mb-8 mt-8 md:mt-0 md:mb-8 text-left md:text-right">
              <h3 className="font-serif text-3xl md:text-5xl text-espresso-900 mb-4 leading-tight">
                CITY <br/> <span className="italic font-light">WALKS</span>
              </h3>
              <p className="text-espresso-900/70 text-sm tracking-wide leading-relaxed uppercase">
                Amazing and inspiring. Look at familiar city landscapes from a completely new angle and capture the best moments.
              </p>
            </div>
            
            <div 
              className="w-full aspect-video md:aspect-[4/3] bg-cover bg-center"
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1506546371569-8e658bb2bd20?q=80&w=1200&auto=format&fit=crop')",
                clipPath: rippedClipPath
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
