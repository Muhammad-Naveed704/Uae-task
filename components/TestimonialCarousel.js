import Image from 'next/image';
import { useState } from 'react';

const TestimonialCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  const testimonials = [
    {
      quote: "Musicians like Jason use Setapp to push the limits of their creativity, dancing through tasks for more time to play.",
      author: "Jason Staczek",
      image: "/images/jason-saczek.png"
    },
    {
      quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: "Jason Staczek",
      image: "/images/coding.png"
    },
    {
      quote: "Musicians like Jason use Setapp to push the limits of their creativity, dancing through tasks for more time to play.",
      author: "Jason Staczek",
      image: "/images/jason-saczek.png"
    },
    {
      quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: "Jason Staczek",
      image: "/images/hero1.png"
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  };

  return (
    <section className="bg-setapp-dark py-12 md:py-20 relative top-32 overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-24 md:-mt-32 mb-24">
          <div className="rounded-2xl overflow-hidden min-h-[400px] md:min-h-[500px] relative md:sticky md:top-24 z-20">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left - Purple Text Panel */}
              <div className="p-8 md:p-12 bg-[#7b4f66] text-white flex flex-col justify-center">
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 md:mb-6 leading-relaxed">
                  {testimonials[currentSlide].quote}
                </p>
                <p className="text-sm md:text-base lg:text-lg text-gray-200 mb-6 md:mb-8">
                  {testimonials[currentSlide].author}
                </p>
                <div className="mt-4">
                  <button className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg">
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-setapp-dark ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Right - Image Panel */}
              <div className="relative h-[350px] md:h-[480px]">
                <Image
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].author}
                  fill
                  className="object-cover transition-opacity duration-500"
                  priority={currentSlide === 0}
                />
                {/* purple tint so image blends with left panel */}
                <div className="absolute inset-0 bg-[#7b4f66] bg-opacity-45" />

                {/* Navigation buttons inside image panel on top-right */}
                <div className="absolute top-4 md:top-6 lg:top-8 right-4 md:right-6 lg:right-8 z-20 flex flex-row gap-2 md:gap-3">
                  <button 
                    onClick={prevSlide}
                    className="w-8 h-8 md:w-10 md:h-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="w-8 h-8 md:w-10 md:h-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-0 right-0 top-1/2 bottom-[-50vh] bg-white -z-10 rounded-b-2xl" />
        </div>

        <div className="flex justify-center gap-2 mt-6 md:mt-8">
          {[...Array(totalSlides)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === currentSlide ? 'bg-white' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
