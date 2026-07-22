export default function Footer() {
  return (
    <footer className="relative z-0 bg-espresso-950 text-cream-50 pt-32 pb-8 px-6 md:px-12 w-full flex flex-col justify-end sticky bottom-0 h-screen -mt-[100vh]">
      <div className="w-full flex flex-col justify-end max-w-[1400px] mx-auto h-full pt-48">
        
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
            className="hover:text-cream-50 transition-colors flex items-center gap-2 group"
          >
            DESIGNED & DEVELOPED BY <span className="text-cream-50/60 group-hover:text-cream-50 transition-colors">MAHYUDEEN SHAHID</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
