export default function Footer() {
  return (
    <footer className="relative z-30 bg-espresso-950 text-cream-50 pt-32 pb-8 px-6 md:px-12 w-full flex flex-col justify-end">
      <div className="w-full flex flex-col justify-end max-w-[1400px] mx-auto pt-16">
        
        {/* Massive Typography */}
        <div className="w-full mb-12">
          <h2 className="text-[12vw] leading-none font-serif text-cream-50/90 tracking-tighter uppercase whitespace-nowrap">
            Let's Paddle
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end pb-8 border-b border-cream-50/10 gap-8">
          <div className="font-serif text-2xl font-bold tracking-widest uppercase cursor-pointer">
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
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 text-xs font-semibold tracking-[0.2em] uppercase text-cream-50/30 gap-4">
          <p>© 2026 SURF BABY SURF. KAMCHATKA.</p>
          <a 
            href="https://mahyudeen.netlify.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative group overflow-hidden rounded-full bg-cream-50/5 border border-cream-50/10 px-6 py-3 flex items-center gap-3 hover:border-cream-50/30 transition-colors duration-500 backdrop-blur-sm"
          >
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cream-50/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
            
            <div className="w-2 h-2 rounded-full bg-cream-50/50 group-hover:bg-cream-50 group-hover:animate-ping transition-colors" />
            <span className="text-cream-50/60 group-hover:text-cream-50 transition-colors duration-300 z-10 relative flex items-center gap-2">
              Designed & Developed by <span className="text-cream-50 font-bold tracking-[0.25em]">Mahyudeen Shahid</span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
