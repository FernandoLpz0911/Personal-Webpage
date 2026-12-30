import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Leadership from './components/Leadership';
import './styles/App.css';

function App() {
  // Links like /#projects from another page arrive before the sections exist.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <main className="app-main">
      <Navbar />
      <div className="content-layer">
        <Hero />
        <Projects />
        <Experience />
        <Leadership />
        <About />
      </div>
    </main>
  );
}

export default App;