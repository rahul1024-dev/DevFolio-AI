
import "./Hero.css";

import { Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Canvas } from "@react-three/fiber";

import {
  Environment,
  Float,
  ContactShadows,
} from "@react-three/drei";

import {
  FaArrowRight,
  FaGlobe,
  FaFileAlt,
  FaSearch,
  FaLock,
  FaCheckCircle,
  FaBriefcase,
  FaStar,
  FaLayerGroup,
  FaBolt,
} from "react-icons/fa";

/* -----------------------------------------
   ABSTRACT DEVFOLIO SCULPTURE
----------------------------------------- */

function SculptureCore() {
  return (
    <group>
      <Float speed={0.55} rotationIntensity={0.12} floatIntensity={0.12}>
        <group rotation={[0.28, 0.42, -0.18]}>
          <mesh scale={[1, 1.12, 0.82]}>
            <icosahedronGeometry args={[1.02, 1]} />
            <meshPhysicalMaterial
              color="#dce7f2"
              metalness={0.72}
              roughness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.08}
              transmission={0.12}
              thickness={1.4}
              iridescence={0.28}
              iridescenceIOR={1.35}
            />
          </mesh>

          <mesh scale={[0.53, 0.59, 0.44]}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.18}
            />
          </mesh>
        </group>
      </Float>

      {/* Orbiting crystal shards */}
      {[
        {
          position: [-1.28, 0.62, 0.08],
          rotation: [0.3, 0.5, 0.2],
          scale: [0.2, 0.48, 0.2],
        },
        {
          position: [1.22, 0.78, -0.12],
          rotation: [0.8, 0.2, 0.6],
          scale: [0.16, 0.38, 0.16],
        },
        {
          position: [1.3, -0.72, 0.18],
          rotation: [0.2, 0.9, 0.4],
          scale: [0.18, 0.42, 0.18],
        },
        {
          position: [-1.18, -0.88, -0.08],
          rotation: [0.7, 0.4, 0.1],
          scale: [0.14, 0.34, 0.14],
        },
      ].map((shard, index) => (
        <Float
          key={index}
          speed={0.65 + index * 0.12}
          floatIntensity={0.18}
          rotationIntensity={0.12}
        >
          <mesh
            position={shard.position}
            rotation={shard.rotation}
            scale={shard.scale}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color="#eef4fa"
              metalness={0.78}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.08}
              emissive="#8c9aaa"
              emissiveIntensity={0.12}
            />
          </mesh>
        </Float>
      ))}

      {/* Fine orbital rings */}
      <Float
        speed={0.32}
        rotationIntensity={0.08}
        floatIntensity={0.04}
      >
        <mesh rotation={[1.12, 0.22, 0.48]} scale={1.48}>
          <torusGeometry args={[1.08, 0.012, 10, 180]} />
          <meshBasicMaterial
            color="#f5f7fa"
            transparent
            opacity={0.68}
          />
        </mesh>
      </Float>

      <Float
        speed={0.24}
        rotationIntensity={0.06}
        floatIntensity={0.03}
      >
        <mesh rotation={[0.48, 1.1, -0.35]} scale={1.32}>
          <torusGeometry args={[1.08, 0.008, 8, 180]} />
          <meshBasicMaterial
            color="#8795a5"
            transparent
            opacity={0.48}
          />
        </mesh>
      </Float>

      {/* Small glints */}
      {[
        [-1.58, 0.18, 0.1],
        [1.55, 0.3, 0.08],
        [0.98, -1.2, 0.1],
        [-1.38, -0.92, 0.06],
      ].map(([x, y, z], index) => (
        <Float
          key={`glint-${index}`}
          speed={0.8 + index * 0.1}
          floatIntensity={0.16}
        >
          <mesh position={[x, y, z]}>
            <icosahedronGeometry args={[0.055, 1]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* -----------------------------------------
   THREE.JS SCENE
----------------------------------------- */

function SculptureScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.7], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 5]} intensity={2.1} />
      <directionalLight
        position={[-4, 1, 3]}
        intensity={1.2}
        color="#bcbcbc"
      />
      <pointLight
        position={[0, -2, -3]}
        intensity={1.1}
        color="#ffffff"
      />

      <Suspense fallback={null}>
        <Environment preset="studio" />
        <SculptureCore />
        <ContactShadows
          position={[0, -1.9, 0]}
          opacity={0.28}
          scale={5}
          blur={2.8}
          far={4}
        />
      </Suspense>
    </Canvas>
  );
}

/* -----------------------------------------
   PORTFOLIO TEMPLATES
----------------------------------------- */

const templates = [
  "Emerald Tech",
  "Creative Flame",
  "Golden Developer",
  "Ivory Studio",
  "Editorial Split",
];

const upcomingTools = [
  { name: "AI Resume Builder", icon: FaFileAlt },
  { name: "Resume Analyzer", icon: FaSearch },
  { name: "Career Preparation", icon: FaBriefcase },
];

/* -----------------------------------------
   HERO COMPONENT
----------------------------------------- */

function Hero() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const start = () => {
    navigate(isLoggedIn ? "/portfolio" : "/login");
  };

  const explore = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const reveal = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-environment" aria-hidden="true">
        <div className="hero-ambient-glow" />
        <div className="hero-ambient-glow hero-ambient-glow-two" />
        <div className="hero-floor-grid" />
        <div className="hero-grain" />
      </div>

      <div className="hero-container">
        <div className="hero-main">

          {/* LEFT CONTENT */}
          <motion.div
            className="hero-content hero-content-left"
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              EARLY ACCESS <span>·</span> V0.1
            </div>

            <p className="hero-kicker">
              YOUR DIGITAL IDENTITY STARTS HERE
            </p>

            <h1>
              Your career deserves
              <span className="hero-heading-highlight">
                more than a resume.
              </span>
            </h1>

            <p className="hero-description">
              Turn your skills, projects, and achievements into a
              professional portfolio that represents who you are.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="hero-btn hero-btn-primary"
                onClick={start}
              >
                Create your portfolio <FaArrowRight />
              </button>

              <button
                type="button"
                className="hero-btn hero-btn-secondary"
                onClick={explore}
              >
                Explore features <FaArrowRight />
              </button>
            </div>

            <div className="hero-proof">
              <span className="hero-proof-line" />
              Your work deserves to be seen.
            </div>
          </motion.div>

          {/* CENTER 3D SCULPTURE */}
          <motion.div
            className="hero-visual"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.9, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 1.1,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="hero-scene">
              <div className="hero-scene-halo hero-scene-halo-one" />
              <div className="hero-scene-halo hero-scene-halo-two" />
              <div className="hero-orbit hero-orbit-one" />
              <div className="hero-orbit hero-orbit-two" />

              <div className="hero-sculpture">
                <SculptureScene />
              </div>

              <motion.div
                className="hero-floating-panel hero-panel-template"
                animate={reducedMotion ? {} : { y: [0, -7, 0] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="hero-panel-icon">
                  <FaLayerGroup />
                </span>

                <div>
                  <strong>Make it yours</strong>
                  <small>5 portfolio designs</small>
                </div>
              </motion.div>

              <motion.div
                className="hero-floating-panel hero-panel-publish"
                animate={reducedMotion ? {} : { y: [0, 6, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="hero-panel-icon">
                  <FaGlobe />
                </span>

                <div>
                  <strong>Ready to share</strong>
                  <small>Your own digital presence</small>
                </div>

                <FaCheckCircle className="hero-publish-check" />
              </motion.div>

              <div className="hero-scene-caption">
                <span className="hero-caption-dot" />
                CREATE · SHOWCASE · GROW
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.aside
            className="hero-side-content"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            <span className="hero-side-index">
              01 / YOUR NEXT CHAPTER
            </span>

            <h2>
              More than a profile.
              <em> A first impression.</em>
            </h2>

            <p>
              Bring your work together in one place and give
              opportunities a reason to find you.
            </p>

            <div className="hero-side-points">
              <div>
                <FaStar />
                <span>Showcase your best work</span>
              </div>

              <div>
                <FaBolt />
                <span>Build your presence with ease</span>
              </div>

              <div>
                <FaGlobe />
                <span>Share it with the world</span>
              </div>
            </div>

            <button
              type="button"
              className="hero-side-link"
              onClick={start}
            >
              Build your identity <FaArrowRight />
            </button>
          </motion.aside>
        </div>

        {/* QUICK STATS */}
        <div className="hero-quick-stats">
          <div>
            <strong>05</strong>
            <span>Portfolio templates</span>
          </div>

          <div>
            <strong>01</strong>
            <span>Available platform</span>
          </div>

          <div>
            <strong>∞</strong>
            <span>Your possibilities</span>
          </div>
        </div>

        {/* PLATFORM STRIP */}
        <motion.div
          className="hero-platform-strip"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <div className="hero-strip-heading">
            <span>YOUR CAREER WORKSPACE</span>
            <p>Everything starts with your digital identity.</p>
          </div>

          <div className="hero-strip-items">
            <div className="hero-strip-item active">
              <FaGlobe />
              <span>Portfolio Studio</span>
              <small>Available now</small>
            </div>

            {upcomingTools.map(({ name, icon: Icon }) => (
              <div className="hero-strip-item" key={name}>
                <Icon />
                <span>{name}</span>
                <small>
                  <FaLock /> Coming soon
                </small>
              </div>
            ))}
          </div>
        </motion.div>

        {/* TEMPLATE COLLECTION */}
        <div className="hero-template-collection">
          <div className="hero-collection-heading">
            <div>
              <span>DESIGNED FOR YOUR IDENTITY</span>
              <h2>Find your way to stand out.</h2>
            </div>

            <span className="hero-collection-count">
              05 TEMPLATES
            </span>
          </div>

          <div className="hero-collection-list">
            {templates.map((template, index) => (
              <div className="hero-collection-item" key={template}>
                <span>0{index + 1}</span>
                <strong>{template}</strong>
                <FaArrowRight />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

