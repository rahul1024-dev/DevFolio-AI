import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useReducedMotion,
  useDragControls,
  useMotionValue,
} from "framer-motion";

import {
  FaTimes,
  FaMinus,
  FaExpand,
  FaCompress,
} from "react-icons/fa";

const cinematicEase = [0.22, 1, 0.36, 1];

const mobileQuery =
  "(max-width: 900px), (pointer: coarse)";

function useMobileWindow() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(mobileQuery).matches
      : false
  );

  useEffect(() => {
    const media = window.matchMedia(mobileQuery);

    const update = () => {
      setMobile(media.matches);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return mobile;
}

export default function AppWindow({
  title,
  children,
  onClose,
  onMinimize,
  constraintsRef,
}) {
  const reduced = useReducedMotion();
  const mobile = useMobileWindow();

  const dragControls = useDragControls();

  const [maximized, setMaximized] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);

  const contentRef = useRef(null);

  const fullScreen = mobile || maximized;

  /* RESPONSIVE WINDOW RESET */

  useEffect(() => {
    x.set(0);
    y.set(0);
  }, [mobile, x, y]);

  /* CINEMATIC ANIMATIONS */

  const windowVariants = {
    hidden: {
      opacity: 0,
      scale: reduced || mobile ? 1 : 0.88,
      y: reduced ? 0 : mobile ? 18 : 65,
    },

    visible: {
      opacity: 1,
      scale: 1,
      y: 0,

      transition: reduced
        ? { duration: 0 }
        : mobile
          ? {
              duration: 0.24,
              ease: cinematicEase,
            }
          : {
              type: "spring",
              stiffness: 260,
              damping: 27,
              mass: 0.85,
            },
    },

    exit: (action) => {
      if (reduced) {
        return {
          opacity: 0,
          transition: { duration: 0 },
        };
      }

      if (mobile) {
        return {
          opacity: 0,
          scale: 1,
          y: action === "switch" ? 0 : 18,

          transition: {
            duration: 0.18,
            ease: cinematicEase,
          },
        };
      }

      if (action === "minimize") {
        return {
          opacity: 0,
          scale: 0.15,
          x: 0,
          y: 240,

          transition: {
            duration: 0.42,
            ease: cinematicEase,
          },
        };
      }

      if (action === "switch") {
        return {
          opacity: 0,
          scale: 0.96,

          transition: {
            duration: 0.18,
            ease: cinematicEase,
          },
        };
      }

      return {
        opacity: 0,
        scale: 0.88,
        y: y.get() + 35,

        transition: {
          duration: 0.28,
          ease: cinematicEase,
        },
      };
    },
  };

  /* KEYBOARD AND FOCUS MANAGEMENT */

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement;

    closeRef.current?.focus({
      preventScroll: true,
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current?.();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      if (previousFocus?.isConnected) {
        previousFocus.focus?.({
          preventScroll: true,
        });
      }
    };
  }, []);

  /* RESET APPLICATION SCROLL */

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [title]);

  /* MAXIMIZE AND RESTORE */

  const toggleMaximize = () => {
    if (mobile) return;

    x.set(0);
    y.set(0);

    setMaximized((previous) => !previous);
  };

  /* DESKTOP WINDOW DRAGGING */

  const handleDrag = (event) => {
    if (fullScreen || mobile) return;

    if (event.pointerType !== "mouse") return;

    if (event.button !== 0) return;

    if (event.target.closest?.("button")) return;

    dragControls.start(event);
  };

  return (
    <motion.section
      layout={!reduced && !mobile}
      className={[
        "es-app-window",
        fullScreen ? "is-maximized" : "",
        mobile ? "is-mobile-window" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="dialog"
      aria-label={`${title} application`}
      style={{
        x,
        y,
        originX: 0.5,
        originY: mobile ? 0.5 : 0.85,
      }}
      variants={windowVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
      exit="exit"
      drag={!fullScreen && !mobile}
      dragControls={dragControls}
      dragConstraints={constraintsRef}
      dragElastic={
        reduced || mobile ? 0 : 0.035
      }
      dragMomentum={false}
      dragListener={false}
      transition={{
        layout:
          reduced || mobile
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 280,
                damping: 32,
                mass: 0.9,
              },
      }}
    >
      {/* APPLICATION TITLE BAR */}

      <header
        className="es-app-titlebar"
        onPointerDown={handleDrag}
        onDoubleClick={toggleMaximize}
      >
        <div
          className="es-app-controls"
          onDoubleClick={(event) =>
            event.stopPropagation()
          }
        >
          {/* CLOSE */}

          <motion.button
            ref={closeRef}
            type="button"
            className="es-control es-control-close"
            onClick={onClose}
            title="Close application"
            aria-label="Close application"
            whileTap={
              reduced
                ? undefined
                : { scale: 0.9 }
            }
          >
            <FaTimes />
          </motion.button>

          {/* MINIMIZE */}

          <motion.button
            type="button"
            className="es-control es-control-minimize"
            onClick={onMinimize || onClose}
            title="Minimize application"
            aria-label="Minimize application"
            whileTap={
              reduced
                ? undefined
                : { scale: 0.9 }
            }
          >
            <FaMinus />
          </motion.button>

          {/* DESKTOP MAXIMIZE */}

          {!mobile && (
            <motion.button
              type="button"
              className="es-control es-control-maximize"
              onClick={toggleMaximize}
              title={
                maximized
                  ? "Restore"
                  : "Maximize"
              }
              aria-label={
                maximized
                  ? "Restore window"
                  : "Maximize window"
              }
              whileTap={
                reduced
                  ? undefined
                  : { scale: 0.8 }
              }
            >
              {maximized ? (
                <FaCompress />
              ) : (
                <FaExpand />
              )}
            </motion.button>
          )}
        </div>

        <div className="es-app-title">
          {title}.app
        </div>

        <div className="es-app-edition">
          PERSONAL EDITION
        </div>
      </header>

      {/* APPLICATION CONTENT */}

      <div
        ref={contentRef}
        className="es-app-content"
        tabIndex={0}
        role="region"
        aria-label={`${title} content`}
      >
        {children}
      </div>

      {/* APPLICATION FOOTER */}

      <footer className="es-app-footer">
        <span>EDITORIAL WORKSPACE</span>

        <span>{title} / Application</span>
      </footer>
    </motion.section>
  );
}


