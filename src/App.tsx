import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <main className="main-content container">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </div>
  );
};

export default App;
