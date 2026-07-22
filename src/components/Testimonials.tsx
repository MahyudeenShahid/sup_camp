"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RippedPaper from "./RippedPaper";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    author: "Elena M.",
    rating: 5,
    text: "The Kamchatka SUP tour was breathtaking. Best experience of my life. The guides were professional and the views were out of this world.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    tourImage: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=600&auto=format&fit=crop"
  },
  {
    author: "Dmitry K.",
    rating: 5,
    text: "First time on a SUP board, and I am hooked. The morning city walks are perfectly calm and give you a completely new perspective.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    tourImage: "https://images.unsplash.com/photo-1506546371569-8e658bb2bd20?q=80&w=600&auto=format&fit=crop"
  },
  {
    author: "Sarah J.",
    rating: 5,
    text: "Unbelievable service and majestic scenery. The magnetic energy of the volcanos while paddling is something I will never forget.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    tourImage: "https://images.unsplash.com/photo-1563583695276-2e9ba420d930?q=80&w=600&auto=format&fit=crop"
  },
  {
    author: "Ivan R.",
    rating: 5,
    text: "Highly recommended. The equipment is top-notch and the instructors are incredibly patient and skilled. Will definitely book again.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    tourImage: "https://images.unsplash.com/photo-1516104862410-620ee6b2a4ba?q=80&w=600&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  const container = useRef<HTMLDivElement>(null);
  const scrollWrapper = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const scrollingEl = scrollWrapper.current;
    if (!scrollingEl || !container.current) return;

    // The fake horizontal scroll tween
    const scrollTween = gsap.to(scrollingEl, {
      xPercent: -100 * (reviews.length - 1) / reviews.length, // move left by enough to show all cards
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: "+=2500", // scroll distance
      }
    });

    // Optional: Animate cards in as they scroll horizontally
    gsap.utils.toArray(".review-card").forEach((card: any) => {
      gsap.from(card, {
        opacity: 0,
        y: 50,
        scale: 0.9,
        scrollTrigger: {
          trigger: card,
          containerAnimation: scrollTween,
          start: "left center+=200",
          toggleActions: "play none none reverse"
        }
      });
    });

  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-screen overflow-hidden bg-espresso-900 text-cream-50 flex items-center">
      <RippedPaper position="top" />
      
      <div 
        ref={scrollWrapper} 
        className="flex h-full items-center w-[max-content]"
      >
        <div className="w-[100vw] shrink-0 px-6 md:px-12 flex flex-col justify-center">
          <h2 className="font-serif text-5xl md:text-7xl leading-tight max-w-2xl">
            "SUP - THE BEST <br/> <span className="italic font-light">ADVENTURE OF THIS SUMMER"</span>
          </h2>
          <p className="mt-8 text-cream-50/70 tracking-widest uppercase text-xs">AND OTHER REVIEWS</p>
        </div>
        
        {reviews.map((review, i) => (
          <div key={i} className="review-card w-[85vw] sm:w-[70vw] md:w-[45vw] lg:w-[35vw] shrink-0 px-4 md:px-6">
            <div className="bg-espresso-950 p-6 md:p-10 rounded-[2rem] border border-cream-50/10 shadow-2xl relative overflow-hidden group">
              {/* Paper texture overlay for card */}
              <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none rounded-[2rem]"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                {/* Embedded Tour Image */}
                <div className="w-full md:w-1/3 shrink-0 rounded-2xl overflow-hidden aspect-[4/5] relative shadow-lg">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-110" 
                    style={{ backgroundImage: `url(${review.tourImage})` }} 
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between h-full pt-2">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(review.rating)].map((_, idx) => (
                        <svg key={idx} className="w-4 h-4 text-cream-50" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-base md:text-lg text-cream-50/90 leading-relaxed font-medium mb-8">
                      "{review.text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full object-cover ring-2 ring-cream-50/20" />
                    <div className="text-xs font-bold tracking-wider uppercase text-cream-50/50">
                      {review.author}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="w-[50vw] shrink-0" /> {/* End spacer */}
      </div>
      
      <RippedPaper position="bottom" />
    </section>
  );
}
