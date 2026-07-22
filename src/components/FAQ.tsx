"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Do I need prior experience?",
    answer: "Not at all. Our calm water city walks and intro camps are perfectly designed for absolute beginners. Our guides will have you standing confidently within the first 15 minutes."
  },
  {
    question: "What should I wear?",
    answer: "Comfortable athletic clothing or swimwear depending on the weather. Avoid cotton as it stays wet. We provide all necessary safety equipment including life jackets and leashes."
  },
  {
    question: "What if the weather is bad?",
    answer: "Safety is our priority. If winds or storms make conditions unsafe, we will reschedule your booking free of charge or provide a full refund."
  },
  {
    question: "Can I bring my own board?",
    answer: "Yes! If you join our guided tours with your own board, you receive a 20% discount on the tour price."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-cream-50 py-32 px-6 md:px-12 w-full relative z-20">
      <div className="max-w-[1000px] mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="md:w-1/3">
            <h2 className="font-serif text-5xl md:text-6xl text-espresso-900 leading-tight">
              Got <br/> <span className="italic font-light">Questions?</span>
            </h2>
          </div>

          <div className="md:w-2/3 flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="border-b border-espresso-900/10 cursor-pointer overflow-hidden group"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <div className="py-6 flex justify-between items-center">
                    <h3 className={`font-serif text-2xl transition-colors duration-300 ${isOpen ? 'text-espresso-900' : 'text-espresso-900/60 group-hover:text-espresso-900'}`}>
                      {faq.question}
                    </h3>
                    <div className={`w-8 h-8 rounded-full border border-espresso-900/20 flex items-center justify-center transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}>
                      <Plus className="w-4 h-4 text-espresso-900" />
                    </div>
                  </div>
                  
                  <div 
                    className="grid transition-all duration-500 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-8 text-espresso-900/70 text-lg leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
