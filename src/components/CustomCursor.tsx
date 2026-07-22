"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Hide default cursor on body
    document.body.style.cursor = "none";

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    const textSpan = textRef.current;

    if (!cursor || !follower || !textSpan) return;

    // Move cursor and follower
    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });

      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out"
      });
    };

    // Hover effects on links/buttons
    const onMouseEnter = () => {
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.2 });
      gsap.to(follower, {
        scale: 3,
        backgroundColor: "white",
        border: "none",
        duration: 0.4,
        ease: "back.out(1.5)"
      });
      gsap.to(textSpan, { opacity: 1, scale: 1, duration: 0.3, delay: 0.1 });
    };

    const onMouseLeave = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.2 });
      gsap.to(follower, {
        scale: 1,
        backgroundColor: "transparent",
        border: "1px solid rgba(255,255,255,0.5)",
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(textSpan, { opacity: 0, scale: 0.5, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMouseMove);

    // Attach hover effects to all clickable elements
    const clickables = document.querySelectorAll("a, button, input, select");
    clickables.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);
      (el as HTMLElement).style.cursor = "none";
    });

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", onMouseMove);
      clickables.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center mix-blend-difference"
      >
        <span ref={textRef} className="text-black font-bold tracking-widest text-[4px] opacity-0 scale-50"></span>
      </div>
    </>
  );
}
