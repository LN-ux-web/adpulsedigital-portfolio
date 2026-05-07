import { Toaster } from 'sonner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { CaseStudy } from './components/CaseStudy';
import { Results } from './components/Results';
import { Process } from './components/Process';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <Toaster position="top-center" richColors />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <CaseStudy />
        <Results />
        <Process />
        <About />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;