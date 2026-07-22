export default function Footer() {
  return (
    <footer className="relative z-10 bg-espresso-950 text-cream-50 pt-24 pb-12 px-6 md:px-12 w-full flex flex-col items-center sticky bottom-0 h-[60vh] -mt-[60vh]">
      {/* This creates the parallax reveal effect - the previous section scrolls over it */}
      <div className="h-full w-full flex flex-col justify-end max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end pb-12 border-b border-cream-50/10">
          <div className="font-serif text-2xl font-bold tracking-widest uppercase cursor-pointer mb-8 md:mb-0">
            <span className="text-cream-50/50">S</span>
            <span className="text-cream-50">U</span>
            <span className="text-cream-50/50">R</span>
            <span className="text-cream-50">F</span>
          </div>
          
          <div className="flex gap-8 text-xs font-semibold tracking-[0.2em] uppercase text-cream-50/60">
            <a href="#" className="hover:text-cream-50 transition-colors">Telegram</a>
            <a href="#" className="hover:text-cream-50 transition-colors">Instagram</a>
            <a href="#" className="hover:text-cream-50 transition-colors">VK</a>
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-8 text-xs font-semibold tracking-[0.2em] uppercase text-cream-50/30">
          <p>© 2026 SURF BABY SURF</p>
          <p>Kamchatka, Russia</p>
        </div>
      </div>
    </footer>
  );
}
