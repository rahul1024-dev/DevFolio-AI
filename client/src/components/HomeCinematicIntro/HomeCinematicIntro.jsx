
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import "./HomeCinematicIntro.css";

const paperContent = [
  { type: "RESUME", title: "Product Designer", lines: 5 },
  { type: "PORTFOLIO", title: "Selected Work", lines: 4 },
  { type: "RESUME", title: "Software Engineer", lines: 6 },
  { type: "PORTFOLIO", title: "Creative Direction", lines: 3 },
  { type: "RESUME", title: "Visual Designer", lines: 5 },
];

function HomeCinematicIntro() {
  const rootRef = useRef(null);
  const papersRef = useRef([]);
  const brandRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  const papers = useMemo(
    () =>
      Array.from({ length: 20 }, (_, index) => ({
        id: index,
        content: paperContent[index % paperContent.length],
        rotation: ((index * 37) % 44) - 22,
        x: ((index * 71) % 150) - 75,
        y: ((index * 43) % 130) - 65,
      })),
    []
  );

  useEffect(() => {
    if (!visible) return undefined;

    const root = rootRef.current;
    const paperNodes = papersRef.current.filter(Boolean);

    if (!root || !paperNodes.length) return undefined;

    if (reducedMotion) {
      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 500);

      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      gsap.set(paperNodes, {
        x: (index) => papers[index].x * 4,
        y: (index) => papers[index].y * 3,
        z: (index) => 450 + (index % 5) * 100,
        rotationX: (index) => (index % 2 ? 65 : -65),
        rotationY: (index) => (index % 2 ? -80 : 80),
        rotationZ: (index) => papers[index].rotation * 2,
        scale: 0.75,
        opacity: 0,
        transformPerspective: 1600,
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      // 1. Dramatic paper entrance
      timeline.to(paperNodes, {
        opacity: 1,
        x: (index) => papers[index].x,
        y: (index) => papers[index].y,
        z: (index) => (index % 5) * 35,
        rotationX: 0,
        rotationY: 0,
        rotationZ: (index) => papers[index].rotation,
        scale: 1,
        duration: 1.8,
        stagger: {
          each: 0.035,
          from: "random",
        },
        ease: "power3.out",
      });

      // 2. Floating 3D movement
      timeline.to(paperNodes, {
        x: (index) => papers[index].x * 1.35,
        y: (index) => papers[index].y * 1.3,
        z: (index) => (index % 5) * 65,
        rotationX: (index) => (index % 2 ? 18 : -18),
        rotationY: (index) => (index % 2 ? -24 : 24),
        rotationZ: (index) => papers[index].rotation * 1.5,
        duration: 1.7,
        stagger: {
          each: 0.02,
          from: "center",
        },
        ease: "sine.inOut",
      });

      // 3. Spiral formation
      timeline.to(paperNodes, {
        x: (index) => {
          const angle = index * 0.75;
          const radius = 100 - index * 3;
          return Math.cos(angle) * radius;
        },
        y: (index) => {
          const angle = index * 0.75;
          const radius = 100 - index * 3;
          return Math.sin(angle) * radius * 0.65;
        },
        rotationX: (index) => (index % 2 ? 8 : -8),
        rotationY: 0,
        rotationZ: (index) => (index - 9.5) * 1.2,
        z: (index) => index * 5,
        duration: 1.8,
        stagger: {
          each: 0.018,
          from: "random",
        },
        ease: "power3.inOut",
      });

      // 4. Assemble paper stack
      timeline.to(paperNodes, {
        x: (index) => (index - 9.5) * 1.15,
        y: (index) => (index - 9.5) * -0.75,
        z: (index) => index * 2,
        rotationX: 0,
        rotationY: 0,
        rotationZ: (index) => (index - 9.5) * 0.22,
        scale: 0.92,
        duration: 1.65,
        stagger: {
          each: 0.025,
          from: "random",
        },
        ease: "expo.inOut",
      });

      // 5. Hold the stack
      timeline.to({}, {
        duration: 0.45,
      });

      // 6. Fade out paper stack
      timeline.to(paperNodes, {
        opacity: 0,
        scale: 0.8,
        y: -45,
        duration: 0.65,
        stagger: {
          each: 0.015,
          from: "center",
        },
        ease: "power2.inOut",
      });

      // 7. Reveal original brand logo
      timeline.fromTo(
        brandRef.current,
        {
          opacity: 0,
          y: 35,
          scale: 0.82,
          filter: "blur(12px)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
        },
        "<0.12"
      );

      // 8. Brand hold
      timeline.to({}, {
        duration: 0.4,
      });

      // 9. Reveal homepage
      timeline.to(root, {
        opacity: 0,
        duration: 0.7,
        ease: "power2.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, [papers, reducedMotion, visible]);

  if (!visible) return null;

  return (
    <div
      className="df-cinematic-intro"
      ref={rootRef}
      aria-label="DevFolio-AI introduction"
      role="presentation"
    >
      <div
        className="df-cinematic-paper-field"
        aria-hidden="true"
      >
        {papers.map((paper, index) => (
          <div
            className={`df-cinematic-paper ${
              index % 5 === 1 ? "is-dark" : ""
            }`}
            key={paper.id}
            ref={(node) => {
              papersRef.current[index] = node;
            }}
          >
            <div className="df-paper-topline">
              <span>
                DF / {String(index + 1).padStart(2, "0")}
              </span>
              <span>{paper.content.type}</span>
            </div>

            <div className="df-paper-profile">
              <span className="df-paper-avatar" />

              <div>
                <b>{paper.content.title}</b>
                <i>Build your next chapter</i>
              </div>
            </div>

            <div className="df-paper-rule" />

            <div className="df-paper-section-label">
              PROFILE
            </div>

            {Array.from(
              { length: paper.content.lines },
              (_, line) => (
                <span
                  className={`df-paper-line line-${line % 3}`}
                  key={line}
                />
              )
            )}

            <div className="df-paper-bottom">
              <span>EXPERIENCE</span>
              <span>PROJECTS</span>
            </div>
          </div>
        ))}
      </div>

      {/* Original DevFolio-AI logo */}
      <div
        className="df-cinematic-brand"
        ref={brandRef}
      >
        <img
          className="df-cinematic-logo"
          src="/logo.svg"
          alt="DevFolio-AI logo"
          draggable="false"
        />

        <strong>DevFolio-AI</strong>

        <small>BUILD · CREATE · GROW</small>
      </div>

      <span className="df-cinematic-caption">
        A better way to present your potential.
      </span>
    </div>
  );
}

export default HomeCinematicIntro;



