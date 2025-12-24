import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhatYouGet from '../components/WhatYouGet';
import SetappJourney from '../components/SetappJourney';
import TestimonialCarousel from '../components/TestimonialCarousel';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Setapp - Dozens of apps. One subscription. $9.99</title>
        <meta name="description" content="Power up your workflow with Setapp, a smart way to get apps. 240+ Mac apps with a single monthly subscription." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-setapp-dark">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <WhatYouGet />
          <SetappJourney />
          <TestimonialCarousel />
          <Testimonials />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}
