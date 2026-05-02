/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Highlights from './components/Highlights';
import Contact from './components/Contact';

export default function App() {
  return (
    <main className="relative selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Highlights />
      <Contact />
      
      <footer className="py-12 border-t border-zinc-900 text-center text-zinc-600 text-sm font-mono">
        <p>© {new Date().getFullYear()} Zammad Nasir. Built with Performance in Mind.</p>
      </footer>
    </main>
  );
}

