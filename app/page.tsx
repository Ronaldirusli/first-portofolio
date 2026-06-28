import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Skills from '@/components/sections/skills';
import Comparison from '@/components/sections/comparison';
import Projects from '@/components/sections/projects';
import Experience from '@/components/sections/experience';
import Testimonials from '@/components/sections/testimonials';
import FAQ from '@/components/sections/faq';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <main className='min-h-screen bg-[#B76080] text-white overflow-x-hidden pb-20'>
      <Hero />
      <Services />
      <Skills />
      <Comparison />
      <Projects />
      <Experience />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
