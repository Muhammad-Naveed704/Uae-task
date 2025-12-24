import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-setapp-dark sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between  items-center h-20">

          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="grid grid-cols-2 grid-rows-4 gap-0.5 w-8 h-16">
                {[...Array(7)].map((_, i) => (
                  <div key={i} style={{ backgroundColor: "#E6C3A5" }} className="w-3 h-3"></div>
                ))}
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/how-it-works" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              How it works
            </Link>
            <Link href="/all-apps" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              All apps
            </Link>
            <Link href="/pricing" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Pricing
            </Link>
            <Link href="/for-teams" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              For Teams
            </Link>
            <Link href="/blog" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Blog
            </Link>
            <Link href="/podcast" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Podcast
            </Link>
             <div className="hidden md:flex items-center space-x-6">
            <div className="h-6 w-px bg-white"></div>
              

            <div className="flex items-center space-x-2">
           
              <svg
                className="w-6 h-4 rounded-sm overflow-hidden"
                viewBox="0 0 247 130"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-hidden="true"
              >
                <rect width="247" height="130" fill="#b22234" />
                <rect x="0" y="10" width="247" height="10" fill="#fff" />
                <rect x="0" y="30" width="247" height="10" fill="#fff" />
                <rect x="0" y="50" width="247" height="10" fill="#fff" />
                <rect x="0" y="70" width="247" height="10" fill="#fff" />
                <rect x="0" y="90" width="247" height="10" fill="#fff" />
                <rect x="0" y="110" width="247" height="10" fill="#fff" />
                <rect width="98" height="70" fill="#3c3b6e" />
                
                <g fill="#fff">
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="27" cy="12" r="2" />
                  <circle cx="42" cy="12" r="2" />
                  <circle cx="57" cy="12" r="2" />
                  <circle cx="72" cy="12" r="2" />
                  <circle cx="87" cy="12" r="2" />

                  <circle cx="12" cy="24" r="2" />
                  <circle cx="27" cy="24" r="2" />
                  <circle cx="42" cy="24" r="2" />
                  <circle cx="57" cy="24" r="2" />
                  <circle cx="72" cy="24" r="2" />
                  <circle cx="87" cy="24" r="2" />

                  <circle cx="12" cy="36" r="2" />
                  <circle cx="27" cy="36" r="2" />
                  <circle cx="42" cy="36" r="2" />
                  <circle cx="57" cy="36" r="2" />
                  <circle cx="72" cy="36" r="2" />
                  <circle cx="87" cy="36" r="2" />

                  <circle cx="12" cy="48" r="2" />
                  <circle cx="27" cy="48" r="2" />
                  <circle cx="42" cy="48" r="2" />
                  <circle cx="57" cy="48" r="2" />
                  <circle cx="72" cy="48" r="2" />
                  <circle cx="87" cy="48" r="2" />

                  <circle cx="12" cy="60" r="2" />
                  <circle cx="27" cy="60" r="2" />
                  <circle cx="42" cy="60" r="2" />
                  <circle cx="57" cy="60" r="2" />
                  <circle cx="72" cy="60" r="2" />
                  <circle cx="87" cy="60" r="2" />
                </g>
              </svg>
            </div>
            <Link href="/sign-in" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Sign In
            </Link>
            <button className="bg-setapp-darkButton hover:bg-opacity-80 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors">
              Try free
            </button>
          </div>
          </div>

         

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {!isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-setapp-dark border-t border-gray-800">
          <div className="px-4 py-4 space-y-3">
            <Link href="/how-it-works" className="block text-gray-300 hover:text-white text-sm font-medium">
              How it works
            </Link>
            <Link href="/all-apps" className="block text-gray-300 hover:text-white text-sm font-medium">
              All apps
            </Link>
            <Link href="/pricing" className="block text-gray-300 hover:text-white text-sm font-medium">
              Pricing
            </Link>
            <Link href="/for-teams" className="block text-gray-300 hover:text-white text-sm font-medium">
              For Teams
            </Link>
            <Link href="/blog" className="block text-gray-300 hover:text-white text-sm font-medium">
              Blog
            </Link>
            <Link href="/podcast" className="block text-gray-300 hover:text-white text-sm font-medium">
              Podcast
            </Link>
            <div className="pt-4 border-t border-gray-800">
              <Link href="/sign-in" className="block text-gray-300 hover:text-white text-sm font-medium mb-3">
                Sign In
              </Link>
              <button className="w-full bg-setapp-darkButton hover:bg-opacity-80 text-white px-6 py-2.5 rounded-lg text-sm font-medium">
                Try free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
