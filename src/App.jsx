import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  console.log('App component rendering...');
  
  return (
    <ThemeProvider>
      <div className="min-h-screen" style={{ backgroundColor: '#ffffff' }}>
        {/* Test element to verify React is rendering */}
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          background: 'red', 
          color: 'white', 
          padding: '10px', 
          zIndex: 9999,
          display: 'none' // Set to 'block' temporarily for testing
        }}>
          React is rendering! Check console for logs.
        </div>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;

