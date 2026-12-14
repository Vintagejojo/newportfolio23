import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Homepage() {
  return (
    <main>
      <Hero />
      <div className="max-w-content mx-auto px-6">
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </div>
    </main>
  );
}
