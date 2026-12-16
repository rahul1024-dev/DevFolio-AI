import { useState, useEffect } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  FaFolder,
  FaUser,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaAward,
  FaEnvelope,
  FaHome,
  FaArrowRight,
  FaWifi,
  FaThLarge,
} from "react-icons/fa";

const applications = [
  {
    name: "About",
    icon: FaUser,
    color: "#a5c8ff",
  },
  {
    name: "Projects",
    icon: FaFolder,
    color: "#8cb8ff",
  },
  {
    name: "Skills",
    icon: FaCode,
    color: "#b4a4ff",
  },
  {
    name: "Experience",
    icon: FaBriefcase,
    color: "#e8bc89",
  },
  {
    name: "Education",
    icon: FaGraduationCap,
    color: "#a1dfca",
  },
  {
    name: "Certifications",
    icon: FaAward,
    color: "#f4d38c",
  },
  {
    name: "Contact",
    icon: FaEnvelope,
    color: "#e9a9b9",
  },
];

export default function Desktop({
  data = {},
  activeApp,
  openApp,
}) {
  const reduced = useReducedMotion();

  const [time, setTime] = useState(new Date());

  const [failedImage, setFailedImage] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const name =
    typeof data.fullName === "string" && data.fullName.trim()
      ? data.fullName.trim()
      : "Your Name";

  const role =
    typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : "Your Professional Title";

  const photo =
    typeof data.profileImage === "string"
      ? data.profileImage.trim()
      : "";

  const hasPhoto = photo && failedImage !== photo;

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const nameParts = name.split(/\s+/);

  const firstName = nameParts[0];

  const lastName = nameParts.slice(1).join(" ");

  const reveal = (delay = 0) => ({
    initial: reduced
      ? false
      : { opacity: 0, y: 24 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reduced ? 0 : 0.85,
      delay: reduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <div className="es-desktop">

      {/* ANIMATED WALLPAPER */}

      <div className="es-wallpaper" aria-hidden="true">
        <div className="es-orb es-orb-one" />
        <div className="es-orb es-orb-two" />
        <div className="es-orb es-orb-three" />
        <div className="es-wallpaper-grid" />
      </div>

      {/* TOP SYSTEM BAR */}

      <header className="es-topbar">
        <div className="es-system-brand">
          <FaThLarge />

          <strong>Workspace.</strong>

          <span className="es-topbar-divider" />

          <span className="es-system-edition">
            Personal Edition
          </span>
        </div>

        <div className="es-system-status">
          <FaWifi aria-hidden="true" />

          <span>
            {time.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </span>

          <strong>
            {time.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </strong>
        </div>
      </header>

      {/* BACKGROUND TYPOGRAPHY */}

      <div
        className="es-background-name"
        aria-hidden="true"
      >
        {name}
      </div>

      {/* DESKTOP FOLDERS */}

      <aside
        className="es-desktop-folders"
        aria-label="Portfolio applications"
      >
        {applications.map((app, index) => {
          const Icon = app.icon;

          return (
            <motion.button
              key={app.name}
              type="button"
              className="es-folder"
              style={{ "--app-color": app.color }}
              onClick={() => openApp(app.name)}
              {...reveal(index * 0.08)}
            >
              <div className="es-folder-icon">
                <Icon />
              </div>

              <span>{app.name}</span>
            </motion.button>
          );
        })}
      </aside>

      {/* MAIN EDITORIAL HERO */}

      <main className="es-hero">

        <div className="es-hero-copy">

          <motion.div
            className="es-hero-kicker"
            {...reveal(0.2)}
          >
            <span className="es-live-dot" />

            PERSONAL WORKSPACE / VOL. 01
          </motion.div>

          <motion.div
            className="es-welcome"
            {...reveal(0.35)}
          >
            Welcome to my digital world.
          </motion.div>

          <motion.h1
            className="es-hero-name"
            {...reveal(0.45)}
          >
            <span>{firstName}</span>

            {lastName && (
              <em>{lastName}</em>
            )}
          </motion.h1>

          <motion.div
            className="es-hero-role"
            {...reveal(0.6)}
          >
            <span />

            {role}
          </motion.div>

          <motion.p
            className="es-hero-description"
            {...reveal(0.7)}
          >
            Explore my professional journey,
            creative work and technical expertise
            through an interactive digital workspace.
          </motion.p>

          <motion.div
            className="es-hero-actions"
            {...reveal(0.85)}
          >
            <button
              type="button"
              className="es-primary-btn"
              onClick={() => openApp("Projects")}
            >
              Explore my work
              <FaArrowRight />
            </button>

            <button
              type="button"
              className="es-secondary-btn"
              onClick={() => openApp("About")}
            >
              About me
            </button>
          </motion.div>

        </div>

        {/* EDITORIAL PROFILE CARD */}

        <motion.div
          className="es-profile-area"
          {...reveal(0.45)}
        >
          <div className="es-profile-frame">

            <div className="es-profile-top">
              <span>IDENTITY / 01</span>
              <span>PROFILE.JPG</span>
            </div>

            <div className="es-profile-photo">

              {hasPhoto ? (
                <img
                  src={photo}
                  alt={name}
                  onError={() => setFailedImage(photo)}
                />
              ) : (
                <div className="es-profile-monogram">
                  <div className="es-monogram-ring" />
                  <strong>{initials}</strong>
                  <small>PERSONAL EDITION</small>
                </div>
              )}

            </div>

            <div className="es-profile-bottom">
              <div>
                <strong>{name}</strong>
                <span>{role}</span>
              </div>

              <button
                type="button"
                onClick={() => openApp("About")}
                aria-label="Open profile"
              >
                ↗
              </button>
            </div>

          </div>

          <span className="es-profile-caption">
            FIG. 01 — THE INDIVIDUAL
          </span>
        </motion.div>

      </main>

      {/* DESKTOP FOOTER */}

      <div className="es-desktop-footer">
        <span>DESIGNED TO BE EXPLORED.</span>
        <span>EDITORIAL SPLIT — 01</span>
      </div>

      {/* NAVIGATION DOCK */}

      <motion.nav
        className="es-dock"
        aria-label="Workspace navigation"
        {...reveal(0.95)}
      >
        <button
          type="button"
          className={`es-dock-item ${
            !activeApp ? "is-active" : ""
          }`}
          style={{ "--app-color": "#ffffff" }}
          onClick={() => openApp(null)}
          aria-label="Home"
          title="Home"
        >
          <FaHome />
          <span>Home</span>
        </button>

        <div className="es-dock-divider" />

        {applications.map((app) => {
          const Icon = app.icon;

          return (
            <button
              key={app.name}
              type="button"
              className={`es-dock-item ${
                activeApp === app.name
                  ? "is-active"
                  : ""
              }`}
              style={{ "--app-color": app.color }}
              onClick={() => openApp(app.name)}
              aria-label={app.name}
              title={app.name}
            >
              <Icon />
              <span>{app.name}</span>
            </button>
          );
        })}
      </motion.nav>

    </div>
  );
}