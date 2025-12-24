
const CTASection = () => {
  return (
    <section className="relative py-12 md:py-20 lg:py-32 overflow-hidden bg-white" style={{ minHeight: '400px' }}>
 
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-setapp-dark" style={{ width: '50%', left: 0 }}></div>
        <div className="absolute inset-0 bg-white" style={{ width: '50%', right: 0 }}></div>
      </div>
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 xl:p-16 text-center shadow-2xl border-t-xl" style={{ maxWidth: '1200px', margin: '0 auto' }}>

          <div className="mb-6 md:mb-8 lg:mb-10 flex justify-center">
            <div className="bg-setapp-beige rounded-lg p-3 md:p-4">
              <div className="grid grid-cols-2 grid-rows-4 gap-1 w-8 h-16 md:w-12 md:h-24">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-setapp-dark w-3 h-3 md:w-5 md:h-5"></div>
                ))}
              </div>
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 md:mb-4">
            Superpowers starting $9.99/month.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-black mb-6 md:mb-8 lg:mb-10">
            Free for 7 days.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 lg:gap-6">
            <button className="w-full sm:w-auto bg-setapp-dark hover:bg-opacity-90 text-white px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 rounded-lg font-semibold text-sm md:text-base lg:text-lg transition-colors shadow-lg">
              Get started now
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-gray-50 text-setapp-dark px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 rounded-lg font-semibold text-sm md:text-base lg:text-lg border-2 border-setapp-dark transition-colors">
              More about Setapp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
