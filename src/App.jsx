
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import VoiceAssistant from "./components/VoiceAssistant";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Divisions from "./sections/Divisions";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Intro />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Divisions />
        <Services />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {/* Floating customer support */}
      <FloatingWhatsApp />

      {/* Voice-enabled customer guide */}
      <VoiceAssistant />
    </>
  );
}

export default App;
