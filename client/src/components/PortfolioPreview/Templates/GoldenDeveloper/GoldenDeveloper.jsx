import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight, FaBars, FaTimes, FaGithub,
  FaLinkedin, FaEnvelope, FaGlobe, FaCode,
  FaReact, FaPython, FaJs, FaJava, FaNodeJs,
  FaAngular, FaHtml5, FaCss3Alt, FaGitAlt,
  FaDatabase
} from "react-icons/fa";

import {
  SiNextdotjs, SiMongodb, SiTypescript,
  SiExpress, SiC, SiMysql
} from "react-icons/si";

import "./GoldenDeveloper.css";
import useGoldenScroll from "./useGoldenScroll";

const brandIcons = {
  javascript: FaJs,
  js: FaJs,
  python: FaPython,
  java: FaJava,
  react: FaReact,
  reactjs: FaReact,
  angular: FaAngular,
  nextjs: SiNextdotjs,
  nodejs: FaNodeJs,
  mongodb: SiMongodb,
  typescript: SiTypescript,
  express: SiExpress,
  expressjs: SiExpress,
  html: FaHtml5,
  html5: FaHtml5,
  css: FaCss3Alt,
  css3: FaCss3Alt,
  git: FaGitAlt,
  github: FaGithub,
  c: SiC,
  mysql: SiMysql,
  sql: FaDatabase,
};

const sections = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["contact", "Contact"]
];

const sample = {
  fullName: "Alex Morgan",
  title: "Full Stack Developer",
  about: "I build thoughtful digital experiences, combining creative vision with reliable engineering.",
  skills: {
    frontend: ["React", "JavaScript"],
    backend: ["Node.js", "Python"],
    database: ["MongoDB"]
  }
};

const demoExperience = [
  {
    jobTitle: "Full Stack Developer",
    company: "Example Studio",
    location: "Remote",
    startDate: "2025-07",
    endDate: "",
    description:
      "Build responsive interfaces and reliable APIs.\nCollaborate with designers to deliver accessible digital experiences."
  },
  {
    jobTitle: "Software Developer Intern",
    company: "Example Labs",
    startDate: "2025-01",
    endDate: "2025-06",
    description:
      "Developed reusable React components and supported API integration."
  }
];

const demoProjects = [
  {
    title: "DevFolio AI",
    description:
      "An AI-powered career development platform that helps students and job seekers build resumes, create professional portfolios and prepare for career opportunities.",
    features: [
      "AI Resume Builder & ATS Analyzer",
      "Professional Portfolio Builder",
      "AI Interview Preparation",
      "AI Group Discussion Simulator",
      "Personalized Career Roadmaps",
      "Secure Authentication & Dashboard"
    ],
    technologies: [
      "React.js", "Node.js", "Express.js",
      "MongoDB", "Groq AI", "JWT", "REST APIs"
    ],
    githubUrl:
      "https://github.com/rahul1024-dev/DevFolio-AI",
    liveUrl: ""
  }
];

const demoEducation = [
  {
    degree: "Bachelor of Technology",
    institution: "Example Institute of Technology",
    specialization: "Computer Science & Engineering",
    startDate: "2022",
    endDate: "2026",
    cgpa: "8.50 / 10"
  },
  {
    degree: "Higher Secondary Education",
    institution: "Example Junior College",
    specialization: "Mathematics, Physics & Chemistry",
    startDate: "2020",
    endDate: "2022"
  }
];

function experienceDate(value) {
  if (!value) return "";

  const match =
    /^(\d{4})-(0[1-9]|1[0-2])/.exec(String(value));

  return match
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      }).format(
        new Date(Date.UTC(+match[1], +match[2] - 1, 1))
      )
    : String(value);
}

const collect = v =>
  Array.isArray(v)
    ? v.flatMap(collect)
    : typeof v === "string"
    ? v.split(/[,;\n]/).map(s => s.trim()).filter(Boolean)
    : v && typeof v === "object"
    ? typeof v.name === "string"
      ? [v.name]
      : Object.values(v).flatMap(collect)
    : [];

function safeLink(value) {
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    const url = new URL(
      /^[a-z][a-z0-9+.-]*:/i.test(value.trim())
        ? value.trim()
        : `https://${value.trim()}`
    );

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : "";
  } catch {
    return "";
  }
}

// ==========================================
// GOLDEN METALLIC RIBBON
// ==========================================

function GoldenFlow({ reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");

    if (!ctx) return;

    const mobileQuery = window.matchMedia(
      "(max-width: 850px), (pointer: coarse)"
    );

    let frame;
    let width = 1;
    let height = 1;
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let visible = true;
    let lastFrame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        mobileQuery.matches ? 1.5 : 2
      );

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw(0);
    };

    const move = e => {
      if (e.pointerType !== "mouse") return;

      const r = canvas.getBoundingClientRect();

      mx = (e.clientX - r.left) / Math.max(1, r.width) - .5;
      my = (e.clientY - r.top) / Math.max(1, r.height) - .5;
    };

    const reset = () => {
      mx = 0;
      my = 0;
    };

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      px += (mx - px) * .055;
      py += (my - py) * .055;

      const t = reduced ? 0 : time * .00045;
      const scale = Math.min(width, height) * .34;
      const faces = [];

      function point(u, v, offset) {
        const r = 1 + .19 * Math.cos(3 * u + t + offset);
        const twist = 2 * u + t * .7 + offset;
        const w = v * .32;

        let x = (r + w * Math.cos(twist)) * Math.cos(u);
        let y = (r + w * Math.cos(twist)) * Math.sin(u);

        let z =
          .36 * Math.sin(3 * u + t + offset) +
          w * Math.sin(twist) +
          .10 * (1 - v * v);

        const ay = .45 + px * .7 + .15 * Math.sin(t);
        const ax = -.32 + py * .6;

        [x, z] = [
          x * Math.cos(ay) + z * Math.sin(ay),
          -x * Math.sin(ay) + z * Math.cos(ay)
        ];

        [y, z] = [
          y * Math.cos(ax) - z * Math.sin(ax),
          y * Math.sin(ax) + z * Math.cos(ax)
        ];

        return [x, y, z];
      }

      const n = mobileQuery.matches
        ? 48
        : width < 600 ? 80 : 112;

      const m = mobileQuery.matches ? 6 : 9;

      for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
          const u = i * Math.PI * 2 / n;
          const u2 = (i + 1) * Math.PI * 2 / n;

          const v = -1 + 2 * j / m;
          const v2 = -1 + 2 * (j + 1) / m;

          const a = point(u, v, 0);
          const b = point(u2, v, 0);
          const c = point(u2, v2, 0);
          const d = point(u, v2, 0);

          const ab = b.map((x, k) => x - a[k]);
          const ad = d.map((x, k) => x - a[k]);

          const normal = [
            ab[1] * ad[2] - ab[2] * ad[1],
            ab[2] * ad[0] - ab[0] * ad[2],
            ab[0] * ad[1] - ab[1] * ad[0]
          ];

          const len = Math.hypot(...normal) || 1;

          const [nx, ny, nz] = normal.map(x => x / len);

          const light = Math.abs(
            nx * -.45 + ny * -.55 + nz * .7
          );

          const shine = Math.pow(
            Math.abs(nx * -.25 + ny * -.35 + nz * .9),
            16
          );

          const band =
            .5 + .5 * Math.sin(nx * 9 + ny * 5 + nz * 4);

          const lum =
            .14 + .48 * light + .24 * band + .45 * shine;

          const color = `rgb(${Math.min(255, 245 * lum + 18)},${Math.min(255, 181 * lum + 10 + shine * 45)},${Math.min(255, 75 * lum + 5 + shine * 110)})`;

          faces.push({
            points: [a, b, c, d],
            depth: (a[2] + b[2] + c[2] + d[2]) / 4,
            color
          });
        }
      }

      faces.sort((a, b) => a.depth - b.depth);

      for (const face of faces) {
        ctx.beginPath();

        face.points.forEach(([x, y, z], i) => {
          const perspective = 3.8 / (3.8 - z);

          const X = width * .5 + x * scale * perspective;
          const Y = height * .51 + y * scale * perspective;

          if (i) ctx.lineTo(X, Y);
          else ctx.moveTo(X, Y);
        });

        ctx.closePath();
        ctx.fillStyle = face.color;
        ctx.strokeStyle = face.color;
        ctx.lineWidth = .7;
        ctx.fill();
        ctx.stroke();
      }
    }

    const tick = time => {
      const interval = mobileQuery.matches ? 1000 / 30 : 0;

      if (
        visible &&
        !document.hidden &&
        time - lastFrame >= interval
      ) {
        draw(time);
        lastFrame = time;
      }

      frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const intersection = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
    });

    intersection.observe(canvas);

    resize();

    if (!reduced) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", reset);
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [reduced]);

  return (
    <div className="gd-flow" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

// ==========================================
// TECHNOLOGY VAULT
// ==========================================

function TechnologyVault({ data }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState("");
  const [opened, setOpened] = useState(false);

  const groups = (
    data && typeof data === "object" && !Array.isArray(data)
      ? Object.entries(data).map(([key, value]) => [
          key.charAt(0).toUpperCase() + key.slice(1),
          collect(value)
        ])
      : [["Other", collect(data)]]
  )
    .map(([category, values]) => [
      category,
      [...new Map(
        values.map(name => [name.toLowerCase(), name])
      ).values()]
    ])
    .filter(([, values]) => values.length);

  const total = new Set(
    groups.flatMap(([, values]) =>
      values.map(v => v.toLowerCase())
    )
  ).size;

  const selected =
    groups.find(([category]) => category === active) ||
    groups[0];

  const points = groups.map((_, i) => {
    const angle =
      -Math.PI / 2 + i * Math.PI * 2 / groups.length;

    return [
      50 + 35 * Math.cos(angle),
      50 + 35 * Math.sin(angle)
    ];
  });

  return (
    <section
      className="gd-vault"
      id="gd-skills"
      aria-labelledby="gd-vault-title"
    >
      <div className="gd-about-index">
        <span>04 / TECHNICAL EXPERTISE</span>
        <span>THE TECHNOLOGY VAULT</span>
      </div>

      <div className="gd-exp-heading">
        <h2 id="gd-vault-title">
          Unlock the <em>craft.</em>
        </h2>
        <p>
          Explore the technologies behind my work through
          an interactive skill tree.
        </p>
      </div>

      <motion.div
        className={`gd-vault-chamber${opened ? " is-open" : ""}`}
        onViewportEnter={() => setOpened(true)}
        viewport={{ once: true, amount: .25 }}
      >
        <div className="gd-vault-machine">

          <div className="gd-vault-rim" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <i
                key={i}
                style={{
                  transform:
                    `rotate(${i * 22.5}deg) translateY(-46%)`
                }}
              />
            ))}
          </div>

          <div className="gd-vault-tree">

            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="gd-vault-wires"
            >
              {points.map(([x, y], i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  className={
                    selected?.[0] === groups[i][0]
                      ? "lit"
                      : ""
                  }
                />
              ))}

              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="#8b704133"
                strokeDasharray="1 2"
              />
            </svg>

            <div className="gd-vault-core">
              <strong>{String(total).padStart(2, "0")}</strong>
              <small>TECHNOLOGIES</small>
            </div>

            {groups.map(([category, values], i) => (
              <button
                type="button"
                key={category}
                className="gd-vault-node"
                style={{
                  left: `${points[i][0]}%`,
                  top: `${points[i][1]}%`,
                  "--delay": `${i * .12}s`
                }}
                aria-pressed={selected?.[0] === category}
                onClick={() => setActive(category)}
              >
                <span className="gd-vault-diamond">
                  <FaCode />
                  <b>{values.length}</b>
                </span>

                <span className="gd-vault-node-label">
                  {category}
                </span>
              </button>
            ))}
          </div>

          <div className="gd-vault-door" aria-hidden="true">
            <div className="gd-vault-door-wheel">
              {Array.from({ length: 6 }, (_, i) => (
                <i
                  key={i}
                  style={{ transform: `rotate(${i * 60}deg)` }}
                />
              ))}
              <span />
            </div>
          </div>
        </div>

        <div className="gd-vault-branch">

          <span className="gd-about-label">
            SELECTED BRANCH / {selected?.[0] || "EMPTY"}
          </span>

          <h3>{selected?.[0] || "No skills yet"}</h3>

          <div
            className="gd-vault-branch-list"
            key={selected?.[0]}
          >
            {selected?.[1].map((name, i) => {
              const Icon =
                brandIcons[
                  name.toLowerCase().replace(/[.\s-]/g, "")
                ] || FaCode;

              return (
                <motion.div
                  className="gd-vault-leaf"
                  key={name}
                  initial={
                    reduced ? false : { opacity: 0, x: -12 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduced ? 0 : Math.min(i * .07, .5)
                  }}
                >
                  <span><Icon aria-hidden="true" /></span>
                  <b>{name}</b>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            className="gd-vault-replay"
            onClick={() => setOpened(v => !v)}
          >
            {opened ? "Close vault" : "Open vault"}
          </button>
        </div>
      </motion.div>

      <div className="gd-vault-bottom">
        <span>{total} unique technologies</span>
        <a href="#gd-projects">
          Explore my projects <FaArrowRight />
        </a>
      </div>
    </section>
  );
}

// ==========================================
// PROJECT EXHIBITION
// ==========================================

function ProjectExhibition({ data, demo = false }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const projects = Array.isArray(data)
    ? data.filter(
        p => p && (
          p.title || p.name || p.projectName || p.projectTitle
        )
      )
    : [];

  return (
    <section
      className="gd-compact-work"
      id="gd-projects"
      aria-labelledby="gd-work-title"
    >
      <div className="gd-about-index">
        <span>05 / SELECTED WORK</span>
        <span>
          {String(projects.length).padStart(2, "0")} PROJECTS
        </span>
      </div>

      <header className="gd-compact-heading">
        <h2 id="gd-work-title">PROJECTS<span>.</span></h2>
      </header>

      {!projects.length && (
        <p className="gd-compact-description">
          Projects have not been added yet.
        </p>
      )}

      {projects.map((p, i) => {
        const name =
          p.title || p.name || p.projectName || p.projectTitle;

        const description =
          p.description || p.projectDescription ||
          p.summary || p.details || p.about || p.overview;

        const copy = typeof description === "string"
          ? description
          : collect(description).join("\n");

        const tech = [...new Set(collect(
          p.technologies || p.techStack ||
          p.skills || p.technology || p.tools
        ))];

        const github = safeLink(
          p.github || p.githubUrl || p.githubLink || p.repository
        );

        const live = safeLink(
          p.liveUrl || p.liveLink || p.demoUrl ||
          p.projectLink || p.link || p.url
        );

        const open = active === i;
        const features = collect(p.features);

        const images = [...new Set([
          ...(Array.isArray(p.images) ? p.images : []),
          ...(Array.isArray(p.screenshots) ? p.screenshots : []),
          p.imageUrl,
          p.screenshotUrl,
          p.image,
          p.thumbnail
        ]
          .map(v => typeof v === "string" ? v : v?.url)
          .filter(v =>
            typeof v === "string" &&
            /^(https?:\/\/|data:image\/|\/)/i.test(v)
          )
        )].slice(0, 3);

        return (
          <motion.article
            key={p._id || i}
            className={`gd-compact-project ${open ? "is-active" : ""}`}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .15 }}
            transition={{
              duration: reduced ? 0 : .45,
              delay: reduced ? 0 : Math.min(i * .08, .24)
            }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`gd-project-detail-${i}`}
                onClick={() => setActive(open ? -1 : i)}
              >
                <span className="gd-compact-number">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="gd-compact-name">
                  {name}
                </span>

                <motion.span
                  className="gd-compact-arrow"
                  animate={{ rotate: open ? 90 : 0 }}
                  transition={{ duration: reduced ? 0 : .25 }}
                >
                  <FaArrowRight />
                </motion.span>
              </button>
            </h3>

            <motion.div
              id={`gd-project-detail-${i}`}
              className="gd-compact-expand"
              initial={false}
              animate={{
                height: open ? "auto" : 0,
                opacity: open ? 1 : 0
              }}
              transition={{ duration: reduced ? 0 : .35 }}
              aria-hidden={!open}
            >
              <div className="gd-compact-details">

                {images.length > 0 && (
                  <div
                    className="gd-gallery-media"
                    data-count={images.length}
                  >
                    {images.map((url, j) => (
                      <div className="gd-gallery-shot" key={url}>
                        <img
                          src={url}
                          alt={`${name} screenshot ${j + 1}`}
                          loading="lazy"
                          decoding="async"
                          onError={e => {
                            e.currentTarget.hidden = true;
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className={`gd-cine-layout ${demo ? "has-orbit" : ""}`}>

                  {demo && (
                    <div className="gd-cine-stage" aria-hidden="true">
                      <div className="gd-cine-grid" />

                      {[0, 1, 2].map(n => (
                        <div
                          key={n}
                          className={`gd-cine-ring ring-${n}`}
                        />
                      ))}

                      <div className="gd-cine-core">AI</div>

                      {[
                        "RESUME", "PORTFOLIO",
                        "INTERVIEW", "ROADMAP"
                      ].map((label, n) => (
                        <span
                          key={label}
                          className={`gd-cine-node node-${n}`}
                        >
                          {label}
                        </span>
                      ))}

                      <div className="gd-cine-caption">
                        INTELLIGENT CAREER ECOSYSTEM
                      </div>
                    </div>
                  )}

                  <div className="gd-cine-copy">

                    {copy && (
                      <p className="gd-compact-description">
                        {copy}
                      </p>
                    )}

                    {features.length > 0 && (
                      <div className="gd-project-features">
                        {features.map((f, j) => (
                          <motion.div
                            key={`${f}-${j}`}
                            initial={false}
                            animate={{
                              opacity: open ? 1 : 0,
                              y: open ? 0 : 8
                            }}
                            transition={{
                              duration: reduced ? 0 : .25,
                              delay: open && !reduced
                                ? Math.min(j * .055, .4)
                                : 0
                            }}
                          >
                            <i aria-hidden="true" />
                            {f}
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {tech.length > 0 && (
                      <div className="gd-compact-tech">
                        {tech.map((t, j) => (
                          <motion.span
                            key={t}
                            initial={false}
                            animate={{
                              opacity: open ? 1 : 0,
                              y: open ? 0 : 6
                            }}
                            transition={{
                              duration: reduced ? 0 : .25,
                              delay: open && !reduced
                                ? Math.min(j * .04, .4)
                                : 0
                            }}
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                    )}

                    {(github || live) && (
                      <div className="gd-compact-links">

                        {github && (
                          <a
                            tabIndex={open ? 0 : -1}
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaGithub />
                            View Source Code
                            <FaArrowRight />
                          </a>
                        )}

                        {live && (
                          <a
                            tabIndex={open ? 0 : -1}
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaGlobe /> View project ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.article>
        );
      })}
    </section>
  );
}

// ==========================================
// EDUCATION
// ==========================================

function AcademicShowcase({ data }) {
  const entries = (
    Array.isArray(data)
      ? data
      : data && typeof data === "object"
      ? [data]
      : []
  ).filter(e => e && typeof e === "object");

  const value = (...values) =>
    values.find(v =>
      typeof v === "number" ||
      (typeof v === "string" && v.trim())
    );

  return (
    <section
      className="gd-academic"
      id="gd-education"
      aria-labelledby="gd-academic-title"
    >
      <div className="gd-about-index">
        <span>06 / EDUCATION</span>
        <span>THE ACADEMIC FOUNDATION</span>
      </div>

      <header className="gd-academic-heading">
        <h2 id="gd-academic-title">
          Built on <em>knowledge.</em>
        </h2>
        <p>The foundations of my craft.</p>
      </header>

      {!entries.length && (
        <p className="gd-academic-empty">
          Education details have not been added yet.
        </p>
      )}

      <div className="gd-academic-list">
        {entries.map((e, i) => {
          const degree = value(
            e.degree, e.qualification, e.course,
            e.title, e.educationLevel
          ) || "Education";

          const school = value(
            e.institution, e.college, e.school,
            e.university, e.institute,
            e.collegeName, e.schoolName
          );

          const field = value(
            e.specialization, e.fieldOfStudy,
            e.branch, e.stream, e.major, e.field
          );

          const start = value(e.startDate, e.startYear, e.from);

          const end = value(
            e.endDate, e.endYear, e.graduationYear,
            e.passingYear, e.year, e.to
          );

          const year =
            String(end || "").match(/\b\d{4}\b/)?.[0] ||
            (e.currentlyStudying ? "NOW" : "—");

          const score = value(
            e.cgpa, e.gpa, e.percentage, e.grade, e.score
          );

          const scoreLabel =
            value(e.cgpa) !== undefined ? "CGPA"
            : value(e.gpa) !== undefined ? "GPA"
            : value(e.percentage) !== undefined ? "PERCENTAGE"
            : "ACADEMIC RESULT";

          return (
            <article
              className="gd-academic-entry"
              key={e._id || i}
            >
              <div className="gd-academic-year">
                <small>
                  ACADEMIC / {String(i + 1).padStart(2, "0")}
                </small>

                <strong>{year}</strong>

                <span>
                  {[start, end]
                    .filter(v => v !== undefined)
                    .map(experienceDate)
                    .join(" — ")}
                </span>
              </div>

              <div className="gd-academic-info">
                <span className="gd-academic-school">
                  {school}
                </span>

                <h3>{degree}</h3>

                {field && <p>{field}</p>}
                {e.location && <small>{e.location}</small>}
              </div>

              {score !== undefined && (
                <div className="gd-academic-score">
                  <small>{scoreLabel}</small>

                  <strong>
                    {score}
                    {scoreLabel === "PERCENTAGE" &&
                    !String(score).includes("%") ? "%" : ""}
                  </strong>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <a className="gd-academic-next" href="#gd-certifications">
        Explore certifications <FaArrowRight />
      </a>
    </section>
  );
}

// ==========================================
// CERTIFICATION SHOWCASE
// ==========================================

function AchievementHall({ data }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const entries = Array.isArray(data)
    ? data.filter(Boolean)
    : [];

  const index = Math.min(
    active,
    Math.max(0, entries.length - 1)
  );

  const cert = entries[index];

  const titleOf = c =>
    typeof c === "string"
      ? c
      : c.title || c.name || c.certificateName || "Certification";

  const url = cert && safeLink(
    cert.credentialUrl || cert.certificateUrl ||
    cert.link || cert.url
  );

  const issuer = cert && (
    cert.issuer || cert.organization || cert.issuedBy
  );

  const date = cert && (cert.date || cert.issueDate);

  return (
    <section
      className="gd-credentials gd-hall"
      id="gd-certifications"
      aria-labelledby="gd-hall-title"
    >
      <div className="gd-about-index">
        <span>07 / CERTIFICATIONS</span>
        <span>CONTINUOUS LEARNING</span>
      </div>

      <h2 className="gd-final-title" id="gd-hall-title">
        Earned through <em>effort.</em>
      </h2>

      {cert ? (
        <>
          <motion.div
            className="gd-hall-stage"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .15 }}
            transition={{ duration: reduced ? 0 : .7 }}
          >
            <div className="gd-hall-art" aria-hidden="true">

              <div className="gd-hall-grid" />

              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className={`gd-hall-orbit orbit-${i}`}
                >
                  <i />
                </div>
              ))}

              {Array.from({ length: 12 }, (_, i) => (
                <i
                  className="gd-hall-particle"
                  key={i}
                  style={{
                    left: `${12 + (i * 37) % 78}%`,
                    top: `${10 + (i * 23) % 75}%`,
                    animationDelay: `${i * .31}s`
                  }}
                />
              ))}

              <div className="gd-hall-medal">
                <div className="gd-hall-medal-inner">
                  <svg viewBox="0 0 100 100" fill="none">
                    <path
                      d="M50 13 60 35 84 38 66 55 71 80 50 68 29 80 34 55 16 38 40 35Z"
                      fill="currentColor"
                      stroke="#fff0b9"
                      strokeWidth="1.5"
                    />

                    <circle
                      cx="50"
                      cy="50"
                      r="43"
                      stroke="currentColor"
                      strokeDasharray="2 5"
                    />
                  </svg>

                  <small>ACHIEVEMENT</small>
                </div>
              </div>

              <div className="gd-hall-pedestal" />

              <span className="gd-hall-art-label">
                THE GOLDEN COLLECTION
              </span>
            </div>

            <motion.div
              className="gd-hall-frame"
              key={index}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : .45 }}
            >
              <div className="gd-hall-frame-top">
                <span>
                  ACHIEVEMENT / {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <span className="gd-hall-kicker">
                CERTIFICATE SHOWCASE
              </span>

              <h3>{titleOf(cert)}</h3>

              {issuer && <p>{issuer}</p>}
              {date && <small>{experienceDate(date)}</small>}

              <div className="gd-hall-frame-bottom">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View credential <FaArrowRight />
                  </a>
                ) : (
                  <span>Credential link not provided</span>
                )}

                <span>
                  {String(index + 1).padStart(2, "0")}
                  {" / "}
                  {String(entries.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div
            className="gd-hall-select"
            aria-label="Choose a certificate"
          >
            {entries.map((c, i) => (
              <button
                type="button"
                key={c._id || i}
                aria-pressed={index === i}
                onClick={() => setActive(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <strong>{titleOf(c)}</strong>
                <FaArrowRight />
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="gd-final-muted">
          No certifications added yet.
        </p>
      )}
    </section>
  );
}

// ==========================================
// GOLDEN UNIVERSE
// MOBILE OPTIMIZED PARTICLE ENGINE
// ==========================================

function GoldenUniverse({ reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");

    if (!ctx) return;

    const mobileQuery = window.matchMedia(
      "(max-width: 850px), (pointer: coarse)"
    );

    let w = 1;
    let h = 1;
    let frame = 0;
    let visible = true;
    let last = 0;
    let lastFrame = 0;
    let angle = 0;
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;

    let points = [];

    function createPoints() {
      const count = mobileQuery.matches ? 600 : 1800;

      points = Array.from({ length: count }, (_, i) => {
        const y = 1 - 2 * (i + .5) / count;
        const a = i * Math.PI * (3 - Math.sqrt(5));
        const r = Math.sqrt(1 - y * y);

        return [
          r * Math.cos(a),
          y,
          r * Math.sin(a),
          .5 + .5 * Math.sin(i * 73.13)
        ];
      });
    }

    function draw(time) {
      const dt = last ? Math.min(time - last, 40) : 0;
      last = time;

      if (!reduced) {
        angle += dt * .00025;
        px += (mx - px) * .045;
        py += (my - py) * .045;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * .47;
      const radius = Math.min(w, h) * .34;

      const glow = ctx.createRadialGradient(
        cx, cy, 0, cx, cy, radius * 1.45
      );

      glow.addColorStop(0, "rgba(190,126,34,.16)");
      glow.addColorStop(.65, "rgba(190,126,34,.07)");
      glow.addColorStop(1, "rgba(190,126,34,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const a = angle + px * .9;
      const b = .28 + py * .65;

      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(b);
      const sb = Math.sin(b);

      const projected = points.map(([x, y, z, k]) => {
        const X = x * ca - z * sa;
        const Z = x * sa + z * ca;

        const Y = y * cb - Z * sb;
        const depth = y * sb + Z * cb;

        const p = 3.5 / (3.5 - depth);

        return [
          cx + X * radius * p,
          cy + Y * radius * p,
          depth,
          k,
          p
        ];
      }).sort((a, b) => a[2] - b[2]);

      for (const [x, y, z, k, p] of projected) {
        const light = (z + 1) / 2;

        ctx.fillStyle =
          `rgba(255,${Math.round(155 + 85 * light)},${Math.round(55 + 125 * light)},${.13 + .75 * light})`;

        ctx.beginPath();
        ctx.arc(x, y, (.55 + k * .85) * p, 0, Math.PI * 2);
        ctx.fill();
      }

      const orbitCount = mobileQuery.matches ? 40 : 95;

      for (let i = 0; i < orbitCount; i++) {
        const t = i * 2.39996 + angle * .35;
        const r = radius * (1.2 + (i % 11) * .035);

        const x = cx + Math.cos(t) * r;
        const y = cy + Math.sin(t) * r * .42;

        ctx.fillStyle =
          `rgba(245,204,125,${.18 + (i % 5) * .11})`;

        ctx.beginPath();
        ctx.arc(x, y, .65 + (i % 4) * .22, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();

      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        mobileQuery.matches ? 1.5 : 2
      );

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createPoints();
      last = 0;
      draw(0);
    }

    function tick(time) {
      const interval = mobileQuery.matches ? 1000 / 30 : 0;

      if (visible && !document.hidden) {
        if (time - lastFrame >= interval) {
          draw(time);
          lastFrame = time;
        }
      } else {
        last = 0;
      }

      frame = requestAnimationFrame(tick);
    }

    function move(e) {
      if (e.pointerType !== "mouse") return;

      const r = canvas.getBoundingClientRect();

      mx = (e.clientX - r.left) / Math.max(1, r.width) - .5;
      my = (e.clientY - r.top) / Math.max(1, r.height) - .5;
    }

    function reset() {
      mx = 0;
      my = 0;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    io.observe(canvas);

    mobileQuery.addEventListener("change", resize);

    resize();

    if (!reduced) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", reset);

      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();

      mobileQuery.removeEventListener("change", resize);

      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [reduced]);

  return (
    <canvas
      className="gd-universe-canvas"
      ref={ref}
      aria-hidden="true"
    />
  );
}

// ==========================================
// MAIN GOLDEN DEVELOPER TEMPLATE
// ==========================================

export default function GoldenDeveloper({
  portfolio = {},
  demo = false
}) {
  const data = demo
    ? {
        ...sample,
        experiences: demoExperience,
        projects: demoProjects,
        certificates: [
          {
            title: "Sample professional certification",
            issuer: "Demo credential"
          },
          {
            title: "Sample achievement",
            issuer: "Demo recognition"
          }
        ]
      }
    : portfolio || {};

  const name =
    String(data.fullName || "Your Name").trim() || "Your Name";

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map(s => s[0])
    .join("")
    .toUpperCase();

  const skills = [...new Map(
    collect(data.skills).map(s => [s.toLowerCase(), s])
  ).values()];

  const countEntries = value =>
    Array.isArray(value) ? value.filter(Boolean).length : 0;

  const experiences = Array.isArray(data.experiences)
    ? data.experiences.filter(
        item =>
          item &&
          typeof item === "object" &&
          (item.jobTitle || item.role || item.position || item.company)
      )
    : [];

  const stats = [
    ["Projects", countEntries(data.projects), "projects"],
    ["Technologies", skills.length, "skills"],
    ["Certifications", countEntries(data.certificates), "certifications"]
  ];

  const fullIntro = String(
    data.about ||
    data.objective ||
    "Crafting digital experiences with precision and purpose."
  ).trim();

  const intro = fullIntro.length > 180
    ? fullIntro.slice(0, 177).replace(/\s+\S*$/, "") + "…"
    : fullIntro;

  const [menu, setMenu] = useState(false);

  const reduced = useReducedMotion();
  const mainRef = useRef(null);
  const scrollTo = useGoldenScroll(mainRef, reduced);

  const entrance = delay =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: .75, delay }
        };

  const socials = [
    ["GitHub", FaGithub, safeLink(data.github)],
    ["LinkedIn", FaLinkedin, safeLink(data.linkedin)],
    ["Website", FaGlobe, safeLink(data.website)],
    ["Email", FaEnvelope, data.email ? `mailto:${data.email}` : ""]
  ].filter(([, , href]) => href);

  const contactLink =
    socials.find(([label]) => label === "Email") || socials[0];

  function handleNavigation(event) {
    const link = event.target.closest?.('a[href^="#gd-"]');

    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const hash = link.getAttribute("href");
    const target = document.getElementById(hash.slice(1));

    if (!target || !event.currentTarget.contains(target)) return;

    event.preventDefault();
    setMenu(false);

    window.history.replaceState(
      window.history.state,
      "",
      hash
    );

    requestAnimationFrame(() => {
      scrollTo(target);
    });
  }

  return (
    <div
      className="gd-root"
      id="gd-home"
      onClick={handleNavigation}
    >

      {/* NAVIGATION */}

      <header className="gd-nav">

        <a className="gd-logo" href="#gd-home">
          {initials}<span>.</span>
        </a>

        <button
          className="gd-menu"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          aria-controls="gd-navigation"
          onClick={() => setMenu(v => !v)}
        >
          {menu ? <FaTimes /> : <FaBars />}
        </button>

        <nav
          id="gd-navigation"
          className={`gd-links${menu ? " gd-open" : ""}`}
          aria-label="Portfolio navigation"
        >
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={`#gd-${id}`}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="gd-outline" href="#gd-contact">
          Let's talk <FaArrowRight />
        </a>
      </header>

      <main className="gd-main" ref={mainRef}>

        {/* CINEMATIC HERO */}

        <section
          className="gd-hero gd-cinematic-home"
          aria-label="Introduction"
        >
          <div className="gd-cinematic-grid" aria-hidden="true" />
          <div className="gd-cinematic-glow" aria-hidden="true" />

          <motion.div
            className="gd-cinematic-top"
            {...entrance(.1)}
          >
            <span><i /> DIGITAL PORTFOLIO</span>
            <span>DEVELOPER / {new Date().getFullYear()}</span>
          </motion.div>

          <motion.div
            className="gd-cinematic-art"
            initial={reduced ? false : { opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduced ? 0 : 1.6 }}
          >
            <GoldenFlow reduced={reduced} />
          </motion.div>

          <div className="gd-cinematic-content">

            <motion.span
              className="gd-cinematic-intro"
              {...entrance(.2)}
            >
              HELLO, I'M {name.toUpperCase()}
            </motion.span>

            <h1 className="gd-cinematic-title">
              {["Building", "Digital."].map((word, i) => (
                <span className="gd-text-mask" key={word}>
                  <motion.span
                    className={i ? "gd-gold-word" : ""}
                    initial={reduced ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: reduced ? 0 : 1.1,
                      delay: reduced ? 0 : .25 + i * .2,
                      ease: [.22, 1, .36, 1]
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="gd-cinematic-description"
              {...entrance(.8)}
            >
              <span>{data.title || "Developer"}</span>

              <p>
                {intro}{" "}
                {fullIntro.length > 180 && (
                  <a href="#gd-about">Read more ↗</a>
                )}
              </p>

              <a
                className="gd-cinematic-button"
                href="#gd-projects"
              >
                Explore my work
                <span><FaArrowRight /></span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="gd-cinematic-bottom"
            {...entrance(1)}
          >
            <div className="gd-cinematic-stats">
              {stats.map(([label, count, id]) => (
                <a key={id} href={`#gd-${id}`}>
                  <strong>
                    {String(count).padStart(2, "0")}
                  </strong>
                  <span>{label}</span>
                </a>
              ))}
            </div>

            <div className="gd-cinematic-socials">
              {socials.map(([label, Icon, href]) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          <a className="gd-cinematic-scroll" href="#gd-about">
            <span className="gd-scroll-line" />
            SCROLL TO DISCOVER
          </a>

          <div
            className="gd-cinematic-marquee"
            aria-hidden="true"
          >
            <div>
              {[0, 1].map(copy => (
                <span key={copy}>
                  DESIGN ✳ DEVELOPMENT ✳ INNOVATION ✳
                  CREATIVITY ✳ ENGINEERING ✳&nbsp;
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section
          className="gd-about"
          id="gd-about"
          aria-labelledby="gd-about-title"
        >
          <div className="gd-about-index">
            <span>02 / ABOUT ME</span>
            <span>THE PERSON BEHIND THE WORK</span>
          </div>

          <div className="gd-about-layout">

            <motion.div
              className="gd-about-heading"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 id="gd-about-title">
                Beyond the <em>code.</em>
              </h2>

              <div className="gd-about-rule" />

              <p>{name}</p>

              {data.title && <span>{data.title}</span>}

              <a href="#gd-experience">
                Discover my journey <FaArrowRight />
              </a>
            </motion.div>

            <div className="gd-about-story">

              <span className="gd-about-label">
                01 / MY STORY
              </span>

              <p>
                {data.about ||
                 data.objective ||
                 "A professional introduction has not been added yet."}
              </p>

              {data.about &&
                data.objective &&
                data.about !== data.objective && (
                  <div className="gd-about-objective">
                    <span className="gd-about-label">
                      02 / CAREER OBJECTIVE
                    </span>

                    <p>{data.objective}</p>
                  </div>
                )}

              <div className="gd-about-highlights">
                {[
                  ["Experience", countEntries(data.experiences), "experience"],
                  ["Projects", countEntries(data.projects), "projects"],
                  ["Technologies", skills.length, "skills"]
                ].map(([label, count, id]) => (
                  <a href={`#gd-${id}`} key={id}>
                    <strong>
                      {String(count).padStart(2, "0")}
                    </strong>

                    <span>{label}</span>
                    <FaArrowRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section
          className="gd-experience"
          id="gd-experience"
          aria-labelledby="gd-experience-title"
        >
          <div className="gd-about-index">
            <span>03 / EXPERIENCE</span>
            <span>THE PROFESSIONAL JOURNEY</span>
          </div>

          <div className="gd-exp-heading">
            <h2 id="gd-experience-title">
              A journey of <em>growth.</em>
            </h2>

            <p>
              Roles, responsibilities and milestones
              that shape my professional journey.
            </p>
          </div>

          {experiences.length ? (
            <div className="gd-exp-list">

              {experiences.map((item, index) => {
                const current = Boolean(
                  item.startDate &&
                  (!item.endDate || /^present$/i.test(item.endDate))
                );

                const year =
                  String(item.startDate || "")
                    .match(/^\d{4}/)?.[0] || "—";

                const dates = [
                  experienceDate(item.startDate),
                  current ? "Present" : experienceDate(item.endDate)
                ].filter(Boolean).join(" — ");

                const description = Array.isArray(item.description)
                  ? item.description
                      .filter(v => typeof v === "string")
                      .join("\n")
                  : typeof item.description === "string"
                  ? item.description
                  : "";

                return (
                  <motion.article
                    className="gd-exp-entry"
                    key={item._id || index}
                    initial={
                      reduced ? false : { opacity: 0, y: 16 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: .1 }}
                    transition={{ duration: reduced ? 0 : .45 }}
                  >
                    <div className="gd-exp-year">
                      <span>
                        CHAPTER {String(index + 1).padStart(2, "0")}
                      </span>

                      <strong>{year}</strong>

                      {dates && <small>{dates}</small>}
                    </div>

                    <div className="gd-exp-content">

                      <div className="gd-exp-meta">
                        <span>
                          {item.company || "Professional experience"}
                        </span>

                        {current && (
                          <span className="gd-exp-current">
                            <i /> CURRENT ROLE
                          </span>
                        )}
                      </div>

                      <h3>
                        {item.jobTitle ||
                         item.role ||
                         item.position ||
                         "Experience"}
                      </h3>

                      {item.location && (
                        <p className="gd-exp-location">
                          {item.location}
                        </p>
                      )}

                      {description && (
                        <div className="gd-exp-description">
                          <span>
                            RESPONSIBILITIES &amp; ACHIEVEMENTS
                          </span>

                          <p>{description}</p>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <p className="gd-exp-empty">
              Professional experience has not been added yet.
            </p>
          )}

          <a className="gd-exp-next" href="#gd-skills">
            Explore my skills <FaArrowRight />
          </a>
        </section>

        {/* SKILLS */}

        <TechnologyVault data={data.skills} />

        {/* PROJECTS */}

        <ProjectExhibition
          data={data.projects}
          demo={demo}
        />

        {/* EDUCATION */}

        <AcademicShowcase
          data={
            demo
              ? demoEducation
              : data.education ??
                data.educations ??
                data.academicDetails
          }
        />

        {/* CERTIFICATIONS */}

        <AchievementHall data={data.certificates} />

        {/* CONTACT */}

        <section
          className="gd-contact-finale gd-finale-v2 gd-universe"
          id="gd-contact"
          aria-labelledby="gd-finale-title"
        >
          <div className="gd-about-index">
            <span>08 / CONTACT</span>
            <span>THE NEXT CHAPTER</span>
          </div>

          <div className="gd-finale-stage">

            <motion.div
              className="gd-finale-copy"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: reduced ? 0 : .85 }}
            >
              <span className="gd-finale-kicker">
                EVERY GREAT IDEA STARTS HERE
              </span>

              <h2 id="gd-finale-title">
                Let's create<br />
                <em>something</em><br />
                remarkable.
              </h2>

              <p>
                Ideas. Collaboration. New possibilities.
                Get in touch with {name}.
              </p>

              {contactLink && (
                <a
                  className="gd-finale-cta"
                  href={contactLink[2]}
                  target={
                    contactLink[0] === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  onPointerMove={e => {
                    if (reduced || e.pointerType !== "mouse") return;

                    const r = e.currentTarget.getBoundingClientRect();

                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${(e.clientX - r.left - r.width / 2) * .12}px`
                    );

                    e.currentTarget.style.setProperty(
                      "--my",
                      `${(e.clientY - r.top - r.height / 2) * .18}px`
                    );
                  }}
                  onPointerLeave={e => {
                    e.currentTarget.style.removeProperty("--mx");
                    e.currentTarget.style.removeProperty("--my");
                  }}
                >
                  Get in touch <FaArrowRight />
                </a>
              )}

              {!socials.length && (
                <p>Contact details have not been added yet.</p>
              )}
            </motion.div>

            <motion.div
              className="gd-finale-art"
              aria-hidden="true"
              initial={
                reduced ? false : { opacity: 0, scale: .85 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduced ? 0 : 1.2 }}
            >
              <div className="gd-finale-grid" />

              <GoldenUniverse reduced={reduced} />

              <span className="gd-finale-art-label">
                GOLDEN UNIVERSE / INFINITE POSSIBILITIES
              </span>
            </motion.div>
          </div>

          <div className="gd-finale-links">
            {socials.map(([label, Icon, href]) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                <Icon />

                <span>
                  {label === "Email" ? data.email : label}
                </span>

                <FaArrowRight />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="gd-footer">
        <span>
          © {new Date().getFullYear()} {name}. All rights reserved.
        </span>

        <span>
          Powered by <b>DevFolio-AI</b>
        </span>

        <a href="#gd-home">Back to top ↑</a>
      </footer>
    </div>
  );
}