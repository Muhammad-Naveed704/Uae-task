import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative bg-setapp-dark min-h-screen flex items-center justify-center overflow-hidden py-12 md:py-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-4 md:left-10 top-20 w-24 h-24 md:w-32 md:h-32 bg-setapp-orange rounded-2xl md:rounded-3xl transform rotate-12 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">WORK WITH PICS</span>
        </div>
        <div className="absolute left-8 md:left-20 top-48 md:top-60 w-16 h-16 md:w-24 md:h-24 bg-setapp-pink rounded-full"></div>
        <div className="absolute left-12 md:left-32 top-72 md:top-96 w-20 h-20 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center">
          <div className="text-setapp-dark text-[8px] md:text-xs font-bold text-center">
            <div>VPN</div>
            <div>PDF</div>
            <div>AD BLOCKER</div>
          </div>
        </div>
        <div className="absolute left-6 md:left-16 bottom-32 md:bottom-40 w-24 h-24 md:w-32 md:h-32 bg-setapp-blue rounded-2xl md:rounded-3xl transform -rotate-12 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">BOOST TEAMWORK</span>
        </div>
        <div className="absolute left-10 md:left-24 bottom-16 md:bottom-20 w-20 h-20 md:w-28 md:h-28 bg-setapp-teal rounded-2xl md:rounded-3xl transform rotate-6 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">STAY SECURE</span>
        </div>

        <div className="absolute right-6 md:right-16 top-24 md:top-32 w-24 h-24 md:w-32 md:h-32 bg-setapp-yellow rounded-2xl md:rounded-3xl transform -rotate-12 flex items-center justify-center">
          <span className="text-setapp-dark font-bold text-[10px] md:text-xs uppercase px-2 text-center">FIX WIFI</span>
        </div>
        <div className="absolute right-10 md:right-24 top-52 md:top-64 w-20 h-20 md:w-28 md:h-28 bg-setapp-blue rounded-2xl md:rounded-3xl transform rotate-6 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">PLAN YOUR DAY</span>
        </div>
        <div className="absolute right-12 md:right-32 top-72 md:top-96 w-16 h-16 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center">
          <div className="text-setapp-dark text-[8px] md:text-xs font-bold text-center">
            <div>CONVERT</div>
            <div>HEIC TO JPG</div>
          </div>
        </div>
        <div className="absolute right-8 md:right-20 bottom-32 md:bottom-40 w-24 h-24 md:w-32 md:h-32 bg-setapp-pink rounded-2xl md:rounded-3xl transform rotate-12 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">MANAGE YOUR MAC</span>
        </div>
        <div className="absolute right-6 md:right-16 bottom-16 md:bottom-20 w-20 h-20 md:w-28 md:h-28 bg-setapp-orange rounded-2xl md:rounded-3xl transform -rotate-6 flex items-center justify-center">
          <span className="text-white font-bold text-[10px] md:text-xs uppercase px-2 text-center">CODE EASIER</span>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Setapp Logo */}
        <div className="mb-6 md:mb-8 flex justify-center">
          <div className="bg-black rounded-lg p-3 md:p-4">
            <div className="grid grid-cols-2 grid-rows-4 gap-1 w-8 h-16 md:w-12 md:h-24">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white w-3 h-3 md:w-5 md:h-5"></div>
              ))}
            </div>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-6 md:mb-8 leading-tight px-4">
          <div>Dozens of apps.</div>
          <div>One subscription.</div>
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl mt-2">$9.99</div>
        </h1>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-4 md:mb-6 px-4">
          <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-setapp-dark px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-colors shadow-lg">
            Try free for 7 days
          </button>
          <div className="flex gap-2 md:gap-3">
            <div className="bg-black rounded-lg p-2 md:p-3 flex items-center justify-center">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.96-3.24-1.44-2.24-1.01-4.36-1.96-6.23-3.33C1.26 13.84 0 11.75 0 9.65c0-2.22 1.19-4.05 3.29-5.28C4.68 3.25 6.46 2.5 8.38 2.5c1.09 0 2.14.22 3.18.65.38.16.75.35 1.1.57.35-.22.72-.41 1.1-.57 1.04-.43 2.09-.65 3.18-.65 1.92 0 3.7.75 5.09 1.87C23.81 5.6 25 7.43 25 9.65c0 2.1-1.26 4.19-3.4 5.66-1.87 1.37-3.99 2.32-6.23 3.33-1.16.48-2.15.94-3.24 1.44-1.03.48-2.1.55-3.08-.4z"/>
              </svg>
            </div>
            <div className="bg-black rounded-lg p-2 md:p-3 flex items-center justify-center">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Sub-text */}
        <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl px-4">
          Power up your workflow with Setapp, a smart way to get apps.
        </p>
      </div>
    </section>
  );
};

export default Hero;
