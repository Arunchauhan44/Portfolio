import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Work from './sections/Work';
import Contact from './sections/Contact';

export default function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('ac-theme') === 'dark';
  });

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('ac-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <>
      <Navbar dark={dark} toggleDark={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
