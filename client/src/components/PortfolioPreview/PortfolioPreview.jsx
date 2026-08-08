import "./PortfolioPreview.css";

import BackgroundParticles from "./BackgroundParticles";

import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certificates from "./Certificates";
import Contact from "./Contact";

function PortfolioPreview({ portfolio }) {
  return (
    <div className={`portfolio-preview ${portfolio.theme}`}>

      {/* Animated Background */}
      <BackgroundParticles />

      {/* Hero */}
      <Hero portfolio={portfolio} />

      {/* About */}
      <About portfolio={portfolio} />

      {/* Experience */}
      <Experience portfolio={portfolio} />

      {/* Skills */}
      <Skills portfolio={portfolio} />

      {/* Projects */}
      <Projects portfolio={portfolio} />

      {/* Education */}
      <Education portfolio={portfolio} />

      {/* Certificates */}
      <Certificates portfolio={portfolio} />

      {/* Contact */}
      <Contact portfolio={portfolio} />

    </div>
  );
}

export default PortfolioPreview;