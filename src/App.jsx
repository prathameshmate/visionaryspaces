import { About } from './components/About/About';
import { Contact } from './components/Contact/Contact';
import { CtaSection } from './components/CTA/CtaSection';
import { HorizontalGallery } from './components/Gallery/HorizontalGallery';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Projects } from './components/Projects/Projects';
import { Services } from './components/Services/Services';

function App() {
  return (
    <div className="page-shell">
      <Header />
      <main id="main-content" className="main-content">
        <Hero />
        <HorizontalGallery />
        <Projects />
        <About />
        <Services />
        <CtaSection />
        <Contact />
      </main>
    </div>
  );
}

export default App;
