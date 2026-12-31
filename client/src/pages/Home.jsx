import { useEffect, useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/hero/Hero.jsx";
import Background from "../components/Background/Background";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";

import MobileHome from "./MobileHome";
import HomeCinematicIntro from "../components/HomeCinematicIntro/HomeCinematicIntro";

function Home() {
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 768px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia(
      "(max-width: 768px)"
    );

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    media.addEventListener("change", handleChange);

    setIsMobile(media.matches);

    return () => {
      media.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  return (
    <div
      className={
        isMobile
          ? "devfolio-home devfolio-mobile"
          : "devfolio-home"
      }
    >
      <HomeCinematicIntro />
      {!isMobile && <Background />}

      <Navbar />

      <main id="main-content">
        {isMobile ? (
          <MobileHome />
        ) : (
          <>
            <Hero />
            <Features />
          </>
        )}
      </main>

      {!isMobile && <Footer />}
    </div>
  );
}

export default Home;

