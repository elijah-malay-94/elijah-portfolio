import { useState, useEffect } from 'react';
import './App.css';

import Navbar from "./components/Navbar";
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
    const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark-theme" : "";
  }, [dark]);

  return (
      <div>
      <Navbar dark={dark} setDark={setDark}  />
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
        <Footer />
    </div>
  );
};

export default App
