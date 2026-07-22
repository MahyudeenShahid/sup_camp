"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Preloader() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Fake loading counter
    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        if (percentRef.current) {
          percentRef.current.innerText = Math.round(counter.val) + "%";
        }
      }
    });

    // Reveal text
    tl.from(textRef.current, {
      yPercent: 100,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    }, "-=1.5");

    // Slide up out of view
    tl.to(container.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "power4.inOut"
    }, "+=0.2");

  }, { scope: container });

  return (
    <div ref={container} className="fixed inset-0 z-[10000] bg-espresso-950 flex flex-col items-center justify-center text-cream-50 overflow-hidden">
      <div className="overflow-hidden">
        <h1 ref={textRef} className="font-serif text-5xl md:text-8xl tracking-widest uppercase flex items-end gap-4">
          <span>SUP CAMP</span>
          <span ref={percentRef} className="text-xl md:text-3xl font-sans tracking-normal font-light opacity-50 mb-2 md:mb-4">0%</span>
        </h1>
      </div>
    </div>
  );
}
