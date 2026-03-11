import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Roadmap from '../components/Roadmap';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';

const Home = () => {
  return (
    <main className="bg-[#fafbfc]">
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <Roadmap />
      <Testimonials />
      <CtaSection />
    </main>
  );
};

export default Home;
