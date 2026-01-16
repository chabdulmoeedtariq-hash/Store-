// pages/index.js
import AboutBanner from '@/components/about/AboutBanner';
import AboutContent from '@/components/about/AboutContent';
import Section1 from '@/components/sections/Section1';
import Section2 from '@/components/sections/Section2';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="px-4 sm:px-6 md:px-10 lg:px-20">
      <AboutBanner title="About Us" breadcrumb="about" />
     <AboutContent />
      <Section1 />
      <Section2 />
      
      <Footer />
    </main>
  );
}
