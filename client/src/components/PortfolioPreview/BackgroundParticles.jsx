import { useMemo } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function BackgroundParticles() {

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const options = useMemo(() => ({
    background: {
      color: {
        value: "transparent",
      },
    },

    fpsLimit: 120,

    particles: {

      number: {
        value: 70,
      },

      color: {
        value: "#38bdf8",
      },

      links: {
        enable: true,
        color: "#38bdf8",
        opacity: 0.25,
        distance: 150,
      },

      move: {
        enable: true,
        speed: 1,
      },

      opacity: {
        value: 0.5,
      },

      size: {
        value: 3,
      },

    },

    detectRetina: true,

  }), []);

  return (

    <Particles
      id="particles"
      init={particlesInit}
      options={options}
    />

  );

}

export default BackgroundParticles;