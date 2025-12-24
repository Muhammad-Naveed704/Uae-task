import Image from 'next/image';
import Link from 'next/link';

const WhatYouGet = () => {
  return (
    <section className="bg-setapp-dark py-12 md:py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-16 pb-6 md:pb-8 border-b border-gray-700">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-4xl font-bold text-white mb-3 md:mb-0">
            What you get on Setapp.
          </h2>
          <p style={{ color: "#FFFFFF" }} className="text-sm sm:text-base md:text-md  max-w-md md:text-right mt-3 md:mt-0">
            With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Large Top Card */}
          <div className="lg:col-span-2 rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 overflow-hidden relative" style={{ backgroundColor: '#DF96AE' }}>
            <div className="flex items-start justify-between mb-4 md:mb-6">
              <div className='flex align-center gap-4'>
                <div className="w-10 h-10  md:w-24 md:h-20  rounded-lg flex items-center justify-center mb-3 md:mb-4">
                 <Image
                src="/images/c.png"
                alt="Mac Cleanup App Screenshot"
                width={100}
                height={100}
                className="object-contain w-full h-full rounded-lg"
              />
                </div>
              <div >
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">Keep your Mac clean</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-200">Remove junk, scan for malware, wipe email attachments</p>
                </div>
              </div>
            </div>
            <div className="relative h-56 sm:h-64 md:h-[605px] bg-white bg-opacity-10 rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src="/images/hero1.png"
                alt="Mac Cleanup App Screenshot"
                
                fill
                className="object-contain w-full h-full rounded-lg"
              />
            </div>
          </div>

          <div className="rounded-xl md:rounded-2xl p-6 md:p-8 overflow-hidden relative" style={{ backgroundColor: '#F4F0E4' }}>
           
            <div className="relative h-40 sm:h-[400px] bg-gray-800 rounded-lg flex items-center justify-center mb-4 overflow-hidden">
              <Image
                src="/images/coding.png"
                alt="Code Editor Screenshot"
               fill
                className="object-cover w-full h-full"
              />
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12  rounded-lg flex items-center justify-center">
              <Image
                src="/images/d.png"
                alt="Code Editor Screenshot"
                width={100}
                height={100}
                className="object-cover w-full h-full"
              />
            </div>
             <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">Write code</h3>
            <p className="text-sm sm:text-base text-gray-700 mb-4 md:mb-6">Create applications in more than 25 languages</p>

          </div>

          <div style={{backgroundColor: "#384C75"}} className=" rounded-xl md:rounded-2xl p-6 md:p-8 overflow-hidden relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div  className="w-10 h-10 md:w-12 md:h-12  rounded-lg flex items-center justify-center mb-3 md:mb-4">
                  <div className="flex flex-col gap-1">
                   <Image
                src="/images/voice.png"
                alt="Code Editor Screenshot"
                width={100}
                height={100}
                className="object-cover w-full h-full"
              />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">Join meetings in a click</h3>
                <p className="text-sm sm:text-base text-gray-200">Quickly access links to your meetings from menubar</p>
              </div>
            </div>
            <div className="relative h-40 sm:h-[360px] rounded-lg flex items-center justify-center mt-4 md:mt-6 overflow-hidden">
              <Image
                src="/images/meetings.png"
                alt="Meeting App Screenshot"
                fill
                className="object-contain w-full h-full"
              />
            </div>
          </div>
        </div>

        <div className="pt-6 md:pt-8 flex item-center item-center justify-center">
          <Link href="/all-apps" className="text-white hover:text-gray-300 text-base md:text-lg font-medium inline-flex items-center group">
            <span>View all superpowers</span>
            <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
