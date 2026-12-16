import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DETECT SCROLL CONTAINER
// ==========================================

function findScroller(element) {
  for (
    let node = element.parentElement;
    node &&
    node !== document.body &&
    node !== document.documentElement;
    node = node.parentElement
  ) {
    if (
      /^(auto|scroll|overlay)$/.test(
        getComputedStyle(node).overflowY
      ) &&
      node.scrollHeight > node.clientHeight + 2
    ) {
      return node;
    }
  }

  return window;
}

// ==========================================
// GOLDEN DEVELOPER SCROLL ENGINE
// ==========================================

export default function useGoldenScroll(mainRef, reduced) {
  const engine = useRef(null);

  useEffect(() => {
    const main = mainRef.current;

    if (!main) return;

    const root = main.closest(".gd-root");

    if (!root) return;

    const mobileQuery = window.matchMedia(
      "(max-width: 850px), (pointer: coarse)"
    );

    let cleanup = () => {};

    function initialize() {
      cleanup();

      cleanup = () => {};
      engine.current = null;

      // Mobile devices use native touch scrolling.
      // Reduced-motion users also use native scrolling.

      if (mobileQuery.matches || reduced) {
        root.style.removeProperty("--gd-progress");
        return;
      }

      const wrapper = findScroller(main);

      // =====================================
      // LENIS SMOOTH SCROLLING
      // =====================================

      const lenis = new Lenis({
        wrapper,

        content:
          wrapper === window
            ? document.documentElement
            : wrapper.firstElementChild || wrapper,

        smoothWheel: true,
        syncTouch: false,
        lerp: 0.075,
        autoRaf: false,
      });

      engine.current = lenis;

      const tick = time => {
        lenis.raf(time * 1000);
      };

      const update = () => {
        ScrollTrigger.update();

        root.style.setProperty(
          "--gd-progress",
          String(lenis.progress || 0)
        );
      };

      lenis.on("scroll", update);

      gsap.ticker.add(tick);

      const context = gsap.context(() => {

        const hero = main.querySelector(
          ".gd-cinematic-home"
        );

        const about = main.querySelector(
          ".gd-about"
        );

        const experience = main.querySelector(
          "#gd-experience"
        );

        const education = main.querySelector(
          "#gd-education"
        );

        const certifications = main.querySelector(
          "#gd-certifications"
        );

        // =====================================
        // 01. CINEMATIC HOME EXIT
        // =====================================

        if (hero) {
          const flow = hero.querySelector(
            ".gd-flow"
          );

          const content = hero.querySelector(
            ".gd-cinematic-content"
          );

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              scroller: wrapper,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          });

          if (flow) {
            timeline.to(
              flow,
              {
                y: -65,
                rotation: 18,
                scale: 0.85,
                opacity: 0.3,
                ease: "none",
              },
              0
            );
          }

          if (content) {
            timeline.to(
              content,
              {
                y: -35,
                opacity: 0.55,
                ease: "none",
              },
              0
            );
          }
        }

        // =====================================
        // 02. ABOUT SECTION REVEAL
        // =====================================

        if (about) {
          const heading = about.querySelector(
            ".gd-about-heading h2"
          );

          const rule = about.querySelector(
            ".gd-about-rule"
          );

          const story = about.querySelectorAll(
            ".gd-about-story > *"
          );

          const highlights = about.querySelectorAll(
            ".gd-about-highlights a"
          );

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: about,
              scroller: wrapper,
              start: "top 95%",
              end: "top 55%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });

          if (heading) {
            timeline.fromTo(
              heading,
              {
                y: 18,
                opacity: 0.75,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
              },
              0
            );
          }

          if (rule) {
            timeline.fromTo(
              rule,
              {
                scaleX: 0,
                transformOrigin: "left center",
              },
              {
                scaleX: 1,
                duration: 0.6,
                ease: "power2.out",
              },
              0.2
            );
          }

          if (story.length) {
            timeline.fromTo(
              story,
              {
                y: 24,
                opacity: 0.65,
              },
              {
                y: 0,
                opacity: 1,
                stagger: 0.12,
                duration: 0.7,
                ease: "power2.out",
              },
              0.15
            );
          }

          if (highlights.length) {
            timeline.fromTo(
              highlights,
              {
                y: 18,
                opacity: 0.65,
              },
              {
                y: 0,
                opacity: 1,
                stagger: 0.1,
                duration: 0.5,
                ease: "power2.out",
              },
              0.5
            );
          }
        }

        // =====================================
        // 03. EXPERIENCE — GOLDEN TIMELINE
        // =====================================

        if (experience) {
          const heading = experience.querySelector(
            ".gd-exp-heading h2"
          );

          const entries = experience.querySelectorAll(
            ".gd-exp-entry"
          );

          if (heading) {
            gsap.fromTo(
              heading,
              {
                y: 18,
                opacity: 0.75,
              },
              {
                y: 0,
                opacity: 1,
                ease: "none",

                scrollTrigger: {
                  trigger: experience,
                  scroller: wrapper,
                  start: "top 95%",
                  end: "top 65%",
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          entries.forEach(entry => {
            const content = entry.querySelector(
              ".gd-exp-content"
            );

            const year = entry.querySelector(
              ".gd-exp-year"
            );

            const details = entry.querySelectorAll(
              ".gd-exp-content > *"
            );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: entry,
                scroller: wrapper,
                start: "top 95%",
                end: "bottom 65%",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            });

            // Golden timeline progress

            if (content) {
              timeline.fromTo(
                content,
                {
                  "--gd-line-progress": "0%",
                  "--gd-node-glow": "0px",
                  "--gd-node-color": "#675638",
                },
                {
                  "--gd-line-progress": "100%",
                  "--gd-node-glow": "14px",
                  "--gd-node-color": "#f5d99c",
                  duration: 1,
                  ease: "none",
                },
                0
              );
            }

            // Experience year reveal

            if (year) {
              timeline.fromTo(
                year,
                {
                  x: -12,
                  opacity: 0.7,
                },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: "power2.out",
                },
                0
              );
            }

            // Experience details reveal

            if (details.length) {
              timeline.fromTo(
                details,
                {
                  y: 12,
                  opacity: 0.7,
                },
                {
                  y: 0,
                  opacity: 1,
                  stagger: 0.08,
                  duration: 0.5,
                  ease: "power2.out",
                },
                0.1
              );
            }
          });
        }

        // =====================================
        // 04. TECHNOLOGY VAULT
        // =====================================

        // Existing Framer Motion and CSS handle
        // the interactive vault animations.

        // =====================================
        // 05. PROJECT EXHIBITION
        // =====================================

        // Existing Framer Motion and CSS handle
        // project entrance and expansion animations.

        // =====================================
        // 06. EDUCATION — ACADEMIC JOURNEY
        // =====================================

        if (education) {
          const entries = education.querySelectorAll(
            ".gd-academic-entry"
          );

          entries.forEach(entry => {
            const year = entry.querySelector(
              ".gd-academic-year"
            );

            const info = entry.querySelector(
              ".gd-academic-info"
            );

            const score = entry.querySelector(
              ".gd-academic-score"
            );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: entry,
                scroller: wrapper,
                start: "top 95%",
                end: "bottom 65%",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            });

            // Academic timeline progress

            timeline.fromTo(
              entry,
              {
                "--gd-academic-progress": "0%",
                "--gd-academic-glow": "0px",
              },
              {
                "--gd-academic-progress": "100%",
                "--gd-academic-glow": "12px",
                duration: 1,
                ease: "none",
              },
              0
            );

            // Academic year reveal

            if (year) {
              timeline.fromTo(
                year,
                {
                  y: 10,
                  opacity: 0.7,
                },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power2.out",
                },
                0
              );
            }

            // Qualification details

            if (info) {
              const details = Array.from(
                info.children
              );

              if (details.length) {
                timeline.fromTo(
                  details,
                  {
                    y: 12,
                    opacity: 0.7,
                  },
                  {
                    y: 0,
                    opacity: 1,
                    stagger: 0.08,
                    duration: 0.6,
                    ease: "power2.out",
                  },
                  0.1
                );
              }
            }

            // Academic score illumination

            if (score) {
              timeline.fromTo(
                score,
                {
                  opacity: 0.65,
                  filter: "brightness(0.75)",
                },
                {
                  opacity: 1,
                  filter: "brightness(1)",
                  duration: 0.7,
                  ease: "power2.out",
                },
                0.25
              );
            }
          });
        }

        // =====================================
        // 07. CERTIFICATIONS — ACHIEVEMENTS
        // =====================================

        if (certifications) {
          const entries =
            certifications.querySelectorAll(
              ".gd-achievement-animated"
            );

          entries.forEach(entry => {
            const heading = entry.querySelector("h3");

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: entry,
                scroller: wrapper,
                start: "top 95%",
                end: "top 60%",
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            });

            timeline.fromTo(
              entry,
              {
                "--gd-achievement-progress": "0%",
              },
              {
                "--gd-achievement-progress": "100%",
                duration: 1,
                ease: "none",
              },
              0
            );

            if (heading) {
              timeline.fromTo(
                heading,
                {
                  opacity: 0.75,
                  y: 10,
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: "power2.out",
                },
                0
              );
            }
          });
        }

        // =====================================
        // 08. REMAINING SECTIONS
        // =====================================

        const excludedSections = [
          ".gd-hero",
          ".gd-about",
          "#gd-experience",
          "#gd-skills",
          ".gd-vault",
          "#gd-projects",
          "#gd-education",
          "#gd-certifications",
        ].join(", ");

        main
          .querySelectorAll(":scope > section")
          .forEach(section => {

            // Prevent duplicate animations

            if (section.matches(excludedSections)) {
              return;
            }

            const items = Array.from(
              section.children
            ).filter(el => !el.matches("a"));

            if (!items.length) return;

            gsap.fromTo(
              items,
              {
                y: 24,
                opacity: 0.75,
              },
              {
                y: 0,
                opacity: 1,
                stagger: 0.05,
                ease: "none",

                scrollTrigger: {
                  trigger: section,
                  scroller: wrapper,
                  start: "top 95%",
                  end: "top 55%",
                  scrub: 0.65,
                  invalidateOnRefresh: true,
                },
              }
            );
          });

      }, main);

      // =====================================
      // REFRESH DYNAMIC CONTENT
      // =====================================

      let refreshFrame = 0;
      let refreshTimer = 0;
      let disposed = false;

      const refresh = () => {
        if (disposed) return;

        cancelAnimationFrame(refreshFrame);
        clearTimeout(refreshTimer);

        refreshTimer = window.setTimeout(() => {
          refreshFrame = requestAnimationFrame(() => {
            if (disposed) return;

            lenis.resize();
            ScrollTrigger.refresh();
            update();
          });
        }, 120);
      };

      const observer = new ResizeObserver(refresh);

      observer.observe(main);

      if (wrapper !== window) {
        observer.observe(wrapper);
      }

      window.addEventListener("resize", refresh);

      ScrollTrigger.refresh();
      update();

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!disposed) refresh();
        });
      }

      // =====================================
      // CLEANUP DESKTOP ENGINE
      // =====================================

      cleanup = () => {
        disposed = true;

        cancelAnimationFrame(refreshFrame);
        clearTimeout(refreshTimer);

        observer.disconnect();

        window.removeEventListener(
          "resize",
          refresh
        );

        gsap.ticker.remove(tick);

        lenis.off("scroll", update);

        context.revert();

        lenis.destroy();

        if (engine.current === lenis) {
          engine.current = null;
        }

        root.style.removeProperty("--gd-progress");
      };
    }

    // =====================================
    // RESPONSIVE ENGINE SWITCHING
    // =====================================

    initialize();

    mobileQuery.addEventListener(
      "change",
      initialize
    );

    return () => {
      mobileQuery.removeEventListener(
        "change",
        initialize
      );

      cleanup();

      engine.current = null;

      root.style.removeProperty("--gd-progress");
    };

  }, [mainRef, reduced]);

  // =====================================
  // SECTION NAVIGATION
  // =====================================

  return useCallback(
    target => {
      if (!target) return;

      const main = mainRef.current;

      if (!main) return;

      const root = main.closest(".gd-root");

      if (!root || !root.contains(target)) return;

      const nav = root.querySelector(".gd-nav");

      const isHome = target.id === "gd-home";

      const offset = isHome
        ? 0
        : (nav?.getBoundingClientRect().height || 72) + 12;

      const mobile = window.matchMedia(
        "(max-width: 850px), (pointer: coarse)"
      ).matches;

      // Desktop Lenis navigation

      if (engine.current && !mobile && !reduced) {
        engine.current.scrollTo(
          isHome ? 0 : target,
          {
            offset: -offset,
            duration: 1.2,
          }
        );

        return;
      }

      // Mobile and reduced-motion native navigation

      const wrapper = findScroller(main);

      const behavior = reduced
        ? "instant"
        : "smooth";

      if (wrapper === window) {
        const top = isHome
          ? 0
          : target.getBoundingClientRect().top +
            window.scrollY -
            offset;

        window.scrollTo({
          top: Math.max(0, top),
          behavior,
        });

        return;
      }

      const wrapperRect =
        wrapper.getBoundingClientRect();

      const targetRect =
        target.getBoundingClientRect();

      const top = isHome
        ? 0
        : targetRect.top -
          wrapperRect.top -
          wrapper.clientTop +
          wrapper.scrollTop -
          offset;

      wrapper.scrollTo({
        top: Math.max(0, top),
        behavior,
      });
    },
    [mainRef, reduced]
  );
}
