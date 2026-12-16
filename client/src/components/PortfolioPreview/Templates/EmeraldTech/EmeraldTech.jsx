import { useRef, useState, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  FaArrowRight,
  FaInstagram, FaTwitter, FaCopy, FaCheckCircle,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaEnvelope,
  FaPhoneAlt,
  FaExternalLinkAlt,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaArrowDown,
  FaBolt,
  FaReact, FaNodeJs, FaPython, FaJava, FaJs, FaHtml5, FaCss3Alt,
  FaGitAlt, FaDocker, FaAws, FaAngular, FaVuejs, FaLinux,
  FaDatabase, FaServer, FaTools, FaLaptopCode,
} from "react-icons/fa";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./EmeraldTech.css";

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 55, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease },
  },
};

const skillLabels = {
  languages: "Programming Languages",
  frontend: "Frontend Development",
  backend: "Backend Development",
  database: "Databases",
  tools: "Tools & Technologies",
};

function SafeLink({ href, children, className = "" }) {
  if (!href) return null;

  let url = href.trim();

  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return null;
    }

    return (
      <a
        href={parsed.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  } catch {
    return null;
  }
}

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduceMotion ? undefined : reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    if (reduceMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setRotation({
      x: -y * 9,
      y: x * 9,
    });
  };

  return (
    <motion.div
      ref={ref}
      className={`emerald-tilt ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={() => setRotation({ x: 0, y: 0 })}
      animate={{
        rotateX: rotation.x,
        rotateY: rotation.y,
      }}
      transition={{ type: "spring", stiffness: 180, damping: 22 }}
      style={{ transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ number, eyebrow, children }) {
  return (
    <Reveal className="emerald-section-heading">
      <span className="emerald-section-index">{number}</span>
      <div>
        <span className="emerald-eyebrow">{eyebrow}</span>
        <h2>{children}</h2>
      </div>
    </Reveal>
  );
}

const techIcons = {
  reactjs: [FaReact, "#61dafb"], nodejs: [FaNodeJs, "#83cd29"],
  python: [FaPython, "#ffd343"], java: [FaJava, "#f89820"],
  javascript: [FaJs, "#f7df1e"], html: [FaHtml5, "#e34f26"],
  css: [FaCss3Alt, "#58a6ff"], git: [FaGitAlt, "#f05032"],
  github: [FaGithub, "#ffffff"], docker: [FaDocker, "#2496ed"],
  aws: [FaAws, "#ff9900"], angular: [FaAngular, "#ff5275"],
  vuejs: [FaVuejs, "#42b883"], linux: [FaLinux, "#fcc624"],
  mongodb: [FaDatabase, "#47a248"], mysql: [FaDatabase, "#65a9cf"],
  postgresql: [FaDatabase, "#699bd1"], expressjs: [FaServer, "#ffffff"],
};
const groupIcons = { languages: FaCode, frontend: FaLaptopCode,
  backend: FaServer, database: FaDatabase, tools: FaTools };
const shortLabels = { languages: "Languages", frontend: "Frontend",
  backend: "Backend", database: "Databases", tools: "Tools" };

function EmeraldSkills({ groups, total }) {
  const [selected, setSelected] = useState(null);
  const reduced = useReducedMotion();
  const visible = groups;
  const current = visible.flatMap(([key, values]) => values.map(skill => ({ key, skill })))
    .find(item => item.key === selected?.key && item.skill === selected?.skill);
  return (
    <section className="emerald-section emerald-network" id="skills">
      <SectionHeading number="04" eyebrow="MY TECHNICAL TOOLKIT">
        Technology <em>reactor.</em>
      </SectionHeading>
      {!groups.length ? <p className="emerald-empty">Technical skills will appear here.</p> : <>
        <div className="network-intro">
          <span><strong>{String(total).padStart(2, "0")}</strong> TECHNOLOGIES / {groups.length} CATEGORIES</span>
        </div>
        <div className="network-stage reactor-stage">
          <div className="reactor-console"><div className="network-hub"><div className="reactor-chip" aria-hidden="true"><i/><i/><i/><div className="reactor-chip-core"><FaCode/></div></div><span>TECH STACK</span><small>PROCESSOR / ONLINE</small></div><div className="reactor-meter" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i} style={{"--i":i}}/>)}</div><div className="network-detail" aria-live="polite"><span>TECHNOLOGY INSPECTOR</span><motion.strong key={current?.skill || "empty"} initial={reduced ? false : {opacity:0,y:8}} animate={{opacity:1,y:0}}>{current ? current.skill : "Select a technology"}</motion.strong><small>{current ? skillLabels[current.key] || current.key : "Choose any icon to explore its category."}</small></div></div>
          <div className="network-branches">
            {visible.map(([key, values], index) => {
              const GroupIcon = groupIcons[key] || FaCode;
              return <motion.div className="network-branch" style={{"--branch":index}} key={key} initial={reduced ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduced ? 0 : .35,delay:reduced ? 0 : index * .06}}>
                <div className="network-category"><GroupIcon aria-hidden="true"/><h3>{skillLabels[key] || key}</h3><small>{values.length}</small></div>
                <div className="network-nodes">
                  {values.map((skill,i) => {
                    const [Icon,color] = techIcons[String(skill).toLowerCase().replace(/[.\s-]/g, "")] || [GroupIcon,"#32df88"];
                    return <button type="button" className="network-node" key={`${skill}-${i}`} style={{"--node-color":color}} aria-pressed={current?.key === key && current?.skill === skill} onClick={() => setSelected({key,skill})}>
                      <span className="network-icon"><Icon aria-hidden="true"/></span><span>{skill}</span>
                    </button>;
                  })}
                </div>
              </motion.div>;
            })}
          </div>
          
        </div>
      </>}
    </section>
  );
}

function projectTechnologies(project) {
  const values = Array.isArray(project.tech) ? project.tech : String(project.tech || "").split(/[,;\n]/);
  return [...new Map(values.map(value => String(value).trim()).filter(Boolean).map(value => [value.toLowerCase(), value])).values()];
}

function ProjectTags({ project }) {
  return <div className="emerald-showcase-tags">
    {projectTechnologies(project).map(tech => {
      const [Icon, color] = techIcons[tech.toLowerCase().replace(/[.\s-]/g, "")] || [FaCode, "#32df88"];
      return <span key={tech}><Icon style={{ color }} aria-hidden="true" />{tech}</span>;
    })}
  </div>;
}

function ProjectPicture({ project }) {
  const [failed, setFailed] = useState(false);
  return project.image && !failed ? (
    <img src={project.image} alt={`${project.title || "Project"} screenshot`} loading="lazy" onError={() => setFailed(true)} />
  ) : <div className="emerald-showcase-placeholder"><FaCode /><span>PROJECT PREVIEW</span></div>;
}

function EmeraldProjects({ projects }) {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const reduced = useReducedMotion();
  const openProject = project => { setSelected(project); dialogRef.current?.showModal(); };
  return <section className="emerald-section emerald-showcase et-editorial" id="projects">
    <header className="et-editorial-heading"><span className="emerald-eyebrow">05 / SELECTED WORK</span><motion.h2 initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>Built with purpose.<br/><em>Defined by code.</em></motion.h2></header>
    {!projects.length ? <p className="emerald-empty">Projects will appear here once added.</p> : <div className={`et-editorial-gallery ${projects.length===1?'is-single':''}`}>
      <div className="et-editorial-art" aria-hidden="true"><div className="et-editorial-crystal">{Array.from({length:8},(_,i)=><i key={i} style={{'--facet':i}}/>)}<b/><b/></div></div>
      {projects.map((project,i)=><motion.article key={project._id||i} className="et-editorial-item" initial={reduced?false:{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.8,delay:reduced?0:(i%3)*.12,ease}}>
        <button type="button" className="et-editorial-picture" onClick={()=>openProject(project)} aria-label={`Explore ${project.title||'project'}`}><ProjectPicture key={project.image||'empty'} project={project}/><span className="et-editorial-open"><FaArrowRight/></span></button>
        <div className="et-editorial-caption"><div><small>PROJECT / {String(i+1).padStart(2,'0')}</small><h3><button type="button" onClick={()=>openProject(project)}>{project.title||'Untitled project'} <FaArrowRight/></button></h3></div><SafeLink href={project.github} className="et-editorial-github"><FaGithub/> GitHub</SafeLink></div>
        {projects.length===1 && <><p className="et-editorial-description">{project.description}</p><ProjectTags project={project}/><SafeLink href={project.live} className="et-editorial-github">Live demo <FaExternalLinkAlt/></SafeLink></>}
      </motion.article>)}
    </div>}
      <dialog ref={dialogRef} className="emerald-showcase-dialog" aria-label={selected?.title || "Project details"} onClose={() => setSelected(null)} onClick={event => {if(event.target === event.currentTarget) event.currentTarget.close();}}>
        {selected && <div className="emerald-showcase-dialog-inner">
          <button type="button" className="emerald-showcase-close" aria-label="Close project details" onClick={() => dialogRef.current?.close()}><FaTimes/></button>
          <div className="emerald-showcase-dialog-image"><ProjectPicture key={selected.image || "empty"} project={selected}/></div>
          <div className="emerald-showcase-content">
            <span className="emerald-showcase-kicker">PROJECT OVERVIEW</span>
            <h3>{selected.title || "Untitled project"}</h3>
            {selected.description && <p>{selected.description}</p>}
            <ProjectTags project={selected}/>
            <div className="emerald-showcase-actions"><SafeLink href={selected.github}><FaGithub/> GitHub</SafeLink><SafeLink href={selected.live}><FaExternalLinkAlt/> Live demo</SafeLink></div>
          </div>
        </div>}
      </dialog>
    </section>;
}

function experienceMonth(value) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(String(value || ""));
  return match ? Number(match[1]) * 12 + Number(match[2]) - 1 : null;
}

function experienceDate(value) {
  const month = experienceMonth(value);
  if (month === null) return value || "Not specified";
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date(Math.floor(month / 12), month % 12, 1));
}

function experienceCurrent(item) {
  return experienceMonth(item.startDate) !== null && (!item.endDate || /^present$/i.test(item.endDate));
}

function experienceDuration(item) {
  const start = experienceMonth(item.startDate);
  const now = new Date();
  const end = experienceCurrent(item) ? now.getFullYear() * 12 + now.getMonth() : experienceMonth(item.endDate);
  if (start === null || end === null || end < start) return "";
  const months = end - start + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

function ExperienceText({ text }) {
  const lines = String(text || "").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? lines : lines.slice(0, 4);
  const bold = line => line.split(/(\*\*[^*]+\*\*)/g).map((part, index) => part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part);
  const blocks = [];
  visible.forEach(line => {
    if (/^[-–—•*]\s+/.test(line)) {
      if (blocks.at(-1)?.type !== "list") blocks.push({ type: "list", lines: [] });
      blocks.at(-1).lines.push(line.replace(/^[-–—•*]\s+/, ""));
    } else blocks.push({ type: "paragraph", lines: [line] });
  });
  return <div className="emerald-career-description">
    {blocks.map((block, index) => block.type === "list" ? <ul key={index}>{block.lines.map((line, i) => <li key={i}>{bold(line)}</li>)}</ul> : <p key={index}>{bold(block.lines[0])}</p>)}
    {lines.length > 4 && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show less" : "Read all responsibilities"} <FaArrowDown style={{ transform: expanded ? "rotate(180deg)" : undefined }}/></button>}
  </div>;
}

function EmeraldExperience({ experiences }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(0);
  const visible = experiences.filter(item => filter === "all" || (filter === "current" ? experienceCurrent(item) : !experienceCurrent(item)));
  const active = Math.min(selected, Math.max(0, visible.length - 1));
  const item = visible[active];
  const rows = Array.from({length: Math.ceil(visible.length / 6)}, (_, i) => visible.slice(i*6, i*6+6));
  return <section className="emerald-section emerald-alt-section et-flow-career" id="experience">
    <SectionHeading number="03" eyebrow="MY PROFESSIONAL JOURNEY">Work <em>Experience.</em></SectionHeading>
    {!experiences.length ? <p className="emerald-empty">Experience details will appear here.</p> : <>
      <div className="career-cinema-toolbar"><span>CAREER JOURNEY / {visible.length} MILESTONES</span><div role="group" aria-label="Filter experience">{[["all","All roles"],["current","Current"],["previous","Other roles"]].map(([value,label]) => <button type="button" key={value} aria-pressed={filter===value} onClick={()=>{setFilter(value);setSelected(0);}}>{label}</button>)}</div></div>
      {!item && <p className="emerald-empty">No roles match this filter.</p>}
      {item && <div className={`et-career-split ${visible.length === 1 ? "is-single" : ""}`}><div className="et-career-art">
      {rows.map((row,r) => <div className="et-flow-row" key={`${filter}-${r}`} style={{"--count":row.length}}>
        <svg className="et-flow-wave" viewBox={`0 0 ${row.length*200} 320`} preserveAspectRatio="none" aria-hidden="true">
          {row.length > 1 && (() => {
            const d = `M100 125 ${row.slice(1).map((_,i)=>{const x=100+i*200;return `C${x+100} ${i%2?195:125} ${x+100} ${i%2?125:195} ${x+200} ${i%2?125:195}`;}).join(" ")}`;
            return <motion.g initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:reduced?0:.7}}>
              <motion.path d={d} className="et-liquid-base" initial={reduced?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:reduced?0:1.8,ease:[.22,1,.36,1]}}/>
              <path d={d} className="et-liquid-rim"/>
              <path d={d} pathLength="100" className="et-liquid-stream"/>
              <path d={d} pathLength="100" className="et-liquid-stream et-liquid-stream-secondary"/>
            </motion.g>;
          })()}
        </svg>
        {row.map((entry,i)=>{const index=r*6+i;return <motion.button type="button" className={`et-flow-milestone ${i%2?"is-low":"is-high"}`} key={entry._id||index} style={{"--flow-delay":`${i*.45}s`}} aria-pressed={active===index} onClick={()=>setSelected(index)} initial={reduced?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduced?0:.5,delay:reduced?0:i*.12}}>
          <span className="et-flow-label"><strong>{entry.jobTitle||"Role"}</strong><span>{entry.company}</span><small>{experienceDate(entry.startDate)} — {experienceCurrent(entry)?"Present":experienceDate(entry.endDate)}</small></span>
          <span className="et-flow-circle"><span className="et-liquid-inner"><FaBriefcase aria-hidden="true"/></span></span>
        </motion.button>;})}
      </div>)}
      </div>
      <motion.article className="et-flow-detail" key={`${filter}-${active}`} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.35}}>
        <div><span className="emerald-eyebrow">MILESTONE {String(active+1).padStart(2,"0")}</span><h3>{item.jobTitle||"Role"}</h3><h4>{item.company}</h4><p>{experienceDate(item.startDate)} — {experienceCurrent(item)?"Present":experienceDate(item.endDate)}</p>{experienceDuration(item)&&<p>{experienceDuration(item)}</p>}{item.location&&<p><FaMapMarkerAlt/> {item.location}</p>}</div>
        <div>{item.description&&<ExperienceText text={item.description}/>}</div>
      </motion.article></div>}
    </>}
  </section>;
}

function EmeraldEducation({ education }) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const year = value => /^\d{4}$/.test(String(value ?? "").trim());
  const active = Math.min(selected, Math.max(0, education.length - 1));
  const item = education[active];
  const institutions = new Set(education.map(entry => String(entry.college || "").trim().toLowerCase()).filter(Boolean)).size;
  const dates = entry => {
    const start = String(entry.startYear ?? "").trim();
    const end = String(entry.endYear ?? "").trim();
    return [start, end].filter(Boolean).join(" — ") || "Dates not specified";
  };
  const duration = item && year(item.startYear) && year(item.endYear) && Number(item.endYear) > Number(item.startYear) ? Number(item.endYear) - Number(item.startYear) : null;
  return (
    <section className="emerald-section academic-cinema academic-milestones" id="education">
      <SectionHeading number="06" eyebrow="MY ACADEMIC JOURNEY">Foundations of <em>knowledge.</em></SectionHeading>
      {!item ? <p className="emerald-empty">Education details will appear here.</p> : <>
        <div className="academic-cinema-summary">
          
          <span><strong>{String(education.length).padStart(2,"0")}</strong> QUALIFICATIONS</span>
          <span><strong>{String(institutions).padStart(2,"0")}</strong> INSTITUTIONS</span>
        </div>
        <div className="academic-cinema-stage">
          <div className="academic-cinema-chapters" role="group" aria-label="Select academic milestone">
            {education.map((entry,index) => <motion.button type="button" key={entry._id || index} aria-pressed={active === index} onClick={() => setSelected(index)} initial={reduced ? false : {opacity:0,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:reduced?0:.5,delay:reduced?0:Math.min(index*.1,.4)}}>
              <span className="academic-cinema-number">{String(index+1).padStart(2,"0")}</span>
              <span><small>{dates(entry)}</small><strong>{entry.degree || "Qualification"}</strong><small>{entry.college}</small></span>
              <FaArrowRight aria-hidden="true" />
            </motion.button>)}
          </div>
          <motion.article key={active} className="academic-cinema-feature" initial={reduced ? false : {opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:reduced ? 0 : .45}} aria-live="polite">
            <div className="academic-emblem" aria-hidden="true"><div className="academic-orbit orbit-a"/><div className="academic-orbit orbit-b"/><div className="academic-orbit orbit-c"/><div className="academic-cinema-seal"><FaGraduationCap /></div><span className="academic-emblem-caption">ACADEMIC MILESTONE</span></div>
            <div className="academic-cinema-detail">
              <small>ACADEMIC RECORD / {String(active+1).padStart(2,"0")}</small>
              <h3>{item.degree || "Qualification"}</h3>
              {item.college && <h4>{item.college}</h4>}
              <div className="academic-cinema-meta"><span>{dates(item)}</span>{duration && <span>{duration} {duration === 1 ? "year" : "years"}</span>}{item.location && <span><FaMapMarkerAlt /> {item.location}</span>}</div>
              {String(item.cgpa ?? "").trim() && <div className="academic-cinema-result"><FaCertificate aria-hidden="true"/><div><small>ACADEMIC GRADE</small><strong>{item.cgpa}</strong></div></div>}
            </div>
          </motion.article>
        </div>
      </>}
    </section>
  );
}

function EmeraldCertificates({ certificates }) {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const active = Math.min(selected, Math.max(0, certificates.length - 1));
  const item = certificates[active];
  return <section className="emerald-section emerald-alt-section et-hall" id="certificates">
    <SectionHeading number="07" eyebrow="MILESTONES & ACHIEVEMENTS">Earned through <em>effort.</em></SectionHeading>
    {!item ? <p className="emerald-empty">Certifications will appear here.</p> : <>
      <div className="et-hall-stage">
        <div className="et-hall-art" aria-hidden="true">
          <div className="et-hall-orbit"/><div className="et-hall-orbit second"/>
          {Array.from({length:16},(_,i)=><i className="et-hall-particle" key={i} style={{"--angle":`${i*22.5}deg`,"--delay":`${-i*.43}s`}}/>)}
          <div className="et-hall-float"><div className="et-hall-medal"><FaCertificate/><FaGraduationCap/></div></div>
          <div className="et-hall-pedestal"/><small>HALL OF ACHIEVEMENTS / {String(certificates.length).padStart(2,"0")}</small>
        </div>
        <motion.article className="et-hall-record" key={active} initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.55,ease}} aria-live="polite">
          <span className="et-hall-kicker">CREDENTIAL / {String(active+1).padStart(2,"0")}</span>
          <h3>{item.name || "Untitled credential"}</h3>
          {item.issuer && <h4>{item.issuer}</h4>}
          <dl>{item.date && <div><dt>ISSUED</dt><dd>{item.date}</dd></div>}{item.credentialId && <div><dt>CREDENTIAL ID</dt><dd>{item.credentialId}</dd></div>}</dl>
          <SafeLink href={item.url} className="et-hall-link">View credential <FaExternalLinkAlt/></SafeLink>
          <span className="et-hall-count">{String(active+1).padStart(2,"0")} / {String(certificates.length).padStart(2,"0")}</span>
        </motion.article>
      </div>
      {certificates.length>1 && <div className="et-hall-index" role="group" aria-label="Select achievement">{certificates.map((entry,i)=><button type="button" key={entry._id||i} aria-pressed={i===active} onClick={()=>setSelected(i)}><small>{String(i+1).padStart(2,"0")}</small><span>{entry.name||"Untitled credential"}</span><FaArrowRight/></button>)}</div>}
    </>}
  </section>;
}

function validSocialUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function EmeraldVortex() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    let frame = 0, visible = true, w = 1, h = 1, px = 0, py = 0, x = 0, y = 0;
    const isMobile = window.matchMedia("(max-width: 850px), (pointer: coarse)").matches;
    const particleCount = isMobile ? 350 : 1400;
    const particles = Array.from({length: particleCount}, (_, i) => ({a: i * 2.399963, r: Math.sqrt((i+.5)/particleCount), s: .4 + (i%17)/17}));
    const draw = (ms = 0) => {
      const t = reduced ? 0 : ms * .00045;
      x += (px-x)*.045; y += (py-y)*.045;
      ctx.clearRect(0,0,w,h);
      const radius = Math.min(w,h)*.44;
      for (const p of particles) {
        const a = p.a + t*(1.1-p.r*.7) + p.r*7;
        const r = radius*p.r;
        const z = Math.sin(a)*r;
        const xx = w*.5 + Math.cos(a)*r + x*p.r*24;
        const yy = h*.5 + z*.48 + Math.sin(p.r*9-t)*radius*.13 + y*p.r*24;
        ctx.fillStyle = `rgba(${100+Math.round(p.s*75)},245,${125+Math.round(p.s*65)},${.18+p.s*.48})`;
        ctx.beginPath(); ctx.arc(xx,yy,.55+p.s*1.1,0,Math.PI*2); ctx.fill();
      }
      if (visible && !reduced) frame = requestAnimationFrame(draw);
    };
    const restart = () => { cancelAnimationFrame(frame); if (visible) draw(performance.now()); };
    const resize = () => { const b=canvas.getBoundingClientRect(); w=Math.max(1,b.width); h=Math.max(1,b.height); const d=Math.min(devicePixelRatio||1,2); canvas.width=w*d; canvas.height=h*d; ctx.setTransform(d,0,0,d,0,0); restart(); };
    const move = e => { const b=canvas.getBoundingClientRect(); px=(e.clientX-b.left)/w-.5; py=(e.clientY-b.top)/h-.5; };
    const leave = () => {px=0;py=0;};
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting; restart();}); io.observe(canvas);
    canvas.addEventListener('pointermove',move); canvas.addEventListener('pointerleave',leave); resize();
    return () => {cancelAnimationFrame(frame);ro.disconnect();io.disconnect();canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);};
  }, [reduced]);
  return <div className="emerald-vortex" aria-hidden="true"><canvas ref={ref}/><span>ENERGY / CONNECTION</span></div>;
}

function EmeraldContact({ email, phone, links }) {
  const [copyStatus, setCopyStatus] = useState("");
  const address = String(email || "").trim();
  const number = String(phone || "").trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) && !/[?&#]/.test(address);
  const dial = number.replace(/[\s().-]/g, "");
  const validPhone = /^\+?\d{5,15}$/.test(dial);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopyStatus("Email copied!");
    } catch {
      setCopyStatus("Unable to copy. Please select the email address manually.");
    }
  };

  return (
    <section className="emerald-contact emerald-connect finale-contact" id="contact">
      <div className="emerald-contact-layout">
      <Reveal className="emerald-connect-intro">
        
        <span className="emerald-eyebrow">08 / LET'S CONNECT</span>
        <h2>Let’s build something <em>remarkable.</em></h2>
        <p>Have an idea, project or opportunity? Let's start a conversation.</p>
        {validEmail && <a className="finale-cta" href={`mailto:${address}`}>Start a conversation <FaArrowRight/></a>}
      </Reveal>
      <EmeraldVortex />
      <div className="emerald-contact-details">
      <div className="emerald-connect-grid">
        {validEmail && <Reveal className="emerald-connect-card">
          <div className="emerald-connect-icon"><FaEnvelope /></div>
          <small>EMAIL ME</small>
          <h3>{address}</h3>
          <div className="emerald-connect-actions">
            <a href={`mailto:${address}`}>Send email <FaArrowRight /></a>
            <button type="button" onClick={copyEmail}><FaCopy /> Copy email</button>
          </div>
          <span className="emerald-copy-status" role="status">{copyStatus}</span>
        </Reveal>}
        {validPhone && <Reveal className="emerald-connect-card">
          <div className="emerald-connect-icon"><FaPhoneAlt /></div>
          <small>CALL ME</small>
          <h3>{number}</h3>
          <div className="emerald-connect-actions"><a href={`tel:${dial}`}>Call now <FaArrowRight /></a></div>
        </Reveal>}
      </div>
      {links.length > 0 && <Reveal className="emerald-connect-profiles">
        <h3>Find me online</h3>
        <div className="emerald-connect-social-grid">
          {links.map(({ icon: Icon, href, label }) => (
            <SafeLink key={label} href={href} className="emerald-connect-social">
              <span className="emerald-connect-icon"><Icon aria-hidden="true" /></span>
              <span>{label}</span><FaExternalLinkAlt aria-hidden="true" />
            </SafeLink>
          ))}
        </div>
      </Reveal>}
      {!validEmail && !validPhone && !links.length && <p className="emerald-empty">Contact details have not been added yet.</p>}
      </div>
      </div>
    </section>
  );
}

const samplePortfolio = {
  fullName: "Alex Morgan", title: "Full Stack Developer",
  about: "Sample biography — building thoughtful digital experiences from concept to deployment.",
  objective: "Sample objective — create accessible, reliable products.",
  skills: { languages: ["JavaScript", "Python"], frontend: ["React.js", "HTML", "CSS"], backend: ["Node.js", "Express.js"], database: ["MongoDB"], tools: ["Git", "Docker"] },
  projects: [{title:"Orbit — Analytics Studio", description:"Illustrative project: a dashboard for exploring product metrics.", tech:["React.js","Node.js"]}, {title:"Atlas — Digital Workspace",description:"Illustrative project: a collaborative workspace for teams.",tech:["React.js","MongoDB"]}],
  experiences:[{jobTitle:"Software Developer",company:"Example Studio",startDate:"2024-01",endDate:"2025-06",description:"Illustrative experience for template preview."}],
  education:[{degree:"Computer Science",college:"Example University",startYear:"2020",endYear:"2024"}],
  certificates:[{name:"Web Development",issuer:"Example Academy",date:"2025"}]
};
function EmeraldEnergy({ reduced }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w=1,h=1, frame=0, visible=true, t=0, last=0, mx=0,my=0, ax=0,ay=0;
    const points=Array.from({length:520},(_,i)=>{const y=1-2*(i+.5)/520;const r=Math.sqrt(1-y*y);const a=i*2.39996323;return [r*Math.cos(a),y,r*Math.sin(a)];});
    const draw=(now=0)=>{
      frame=0; if(!visible)return;
      t+=reduced?0:Math.min(last?now-last:16,40)*.00035;last=now;
      ax+=(mx-ax)*.055;ay+=(my-ay)*.055;
      ctx.clearRect(0,0,w,h);const R=Math.min(w,h)*.24;
      const glow=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,R*1.65);glow.addColorStop(0,"rgba(35,255,147,.18)");glow.addColorStop(1,"rgba(35,255,147,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
      const a=t+ax,b=.35+ay;const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      for(const [x,y,z] of points){const X=x*ca-z*sa,Z=x*sa+z*ca,Y=y*cb-Z*sb,D=y*sb+Z*cb;const k=3/(3-D);ctx.beginPath();ctx.arc(w/2+X*R*k,h/2+Y*R*k,.65+k*.65,0,Math.PI*2);ctx.fillStyle=`rgba(120,255,185,${.18+(D+1)*.35})`;ctx.fill();}
      for(let j=0;j<3;j++){ctx.beginPath();for(let i=0;i<=100;i++){const u=i*Math.PI*2/100;const x=Math.cos(u)*R*1.3,y=Math.sin(u)*R*.34;const a=t*(j%2?-.8:.8)+j*Math.PI/3;const X=w/2+x*Math.cos(a)-y*Math.sin(a),Y=h/2+x*Math.sin(a)+y*Math.cos(a);if(i===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);}ctx.strokeStyle="rgba(105,255,178,.52)";ctx.lineWidth=1;ctx.stroke();}
      if(!reduced)frame=requestAnimationFrame(draw);
    };
    const resize=()=>{const d=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth||1;h=canvas.clientHeight||1;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);if(!frame&&visible)draw();};
    const parent=canvas.parentElement;const move=e=>{const r=parent.getBoundingClientRect();mx=(e.clientX-r.left-r.width/2)/r.width*1.8;my=(e.clientY-r.top-r.height/2)/r.height*1.8;};const leave=()=>{mx=0;my=0;};
    const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(frame);frame=0;}else if(!frame){last=0;draw();}});io.observe(canvas);if(!reduced){parent.addEventListener("pointermove",move);parent.addEventListener("pointerleave",leave);}resize();
    return ()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();parent.removeEventListener("pointermove",move);parent.removeEventListener("pointerleave",leave);};
  },[reduced]);
  return <canvas ref={ref} className="et-energy-canvas" aria-hidden="true"/>;
}

function CinematicAbout({ about, objective, groups, projects, experiences, certificates }) {
  const [selected, setSelected] = useState(null);
  const reduceMotion = useReducedMotion();
  const skills = [...new Map(groups.flatMap(([category, values]) =>
    values.filter(value => typeof value === "string" && value.trim()).map(value =>
      [value.trim().toLowerCase(), { name: value.trim(), category }]
    )
  )).values()];
  const visible = skills.slice(0, 12);
  const active = visible.find(item => item.name === selected);
  return (
    <section id="about" className="emerald-section about-cinema">
      <div className="about-cinema-top"><span>02 / PROFILE</span><span>THE HUMAN BEHIND THE CODE</span></div>
      <div className="about-cinema-grid">
        <motion.div className="about-cinema-copy" initial={reduceMotion ? false : {opacity: 0, y: 18}} whileInView={{opacity: 1, y: 0}} viewport={{once:true}} transition={{duration:.55}}>
          <span className="about-cinema-label">ABOUT ME</span>
          <h2>{["Beyond", "the code."].map((line,i)=><span className="et-about-mask" key={line}><motion.span initial={reduceMotion ? false : {y:"105%"}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:reduceMotion?0:.85,delay:reduceMotion?0:i*.14,ease}}>{i===1?<em>{line}</em>:line}</motion.span></span>)}</h2>
          <p className="about-cinema-bio">{about || "Your personal introduction will appear here."}</p>
          {objective && <div className="about-cinema-objective"><span>CAREER OBJECTIVE</span><p>{objective}</p></div>}
          <a className="emerald-text-link" href="#contact">Let's collaborate <FaArrowRight/></a>
        </motion.div>
        <div className="about-cinema-console">
          <div className="about-console-header"><span><i/> TECHNOLOGY UNIVERSE</span><span>{String(skills.length).padStart(2,"0")} SKILLS</span></div>
          <div className="about-orbit" role="group" aria-label="Explore technical skills">
            <div className="about-orbit-grid" aria-hidden="true"/><EmeraldEnergy reduced={reduceMotion}/>
            <div className="about-orbit-ring ring-a" aria-hidden="true"/>
            <div className="about-orbit-ring ring-b" aria-hidden="true"/>
            <div className="about-orbit-ring ring-c" aria-hidden="true"/>
            <div className="about-orbit-scan" aria-hidden="true"/>
            <svg className="about-orbit-lines" viewBox="0 0 100 100" aria-hidden="true">
              {visible.map((item,i)=>{const angle=2*Math.PI*i/visible.length-Math.PI/2; return <motion.line initial={reduceMotion?false:{pathLength:0,opacity:0}} whileInView={{pathLength:1,opacity:1}} viewport={{once:true}} transition={{duration:reduceMotion?0:.8,delay:reduceMotion?0:i*.06}} key={item.name} x1="50" y1="50" x2={50+38*Math.cos(angle)} y2={50+38*Math.sin(angle)} stroke={active?.name===item.name ? "#b1ff83" : "#31543c"} strokeWidth=".35"/>;})}
            </svg>
            <div className="about-orbit-core"><div className="et-energy-shell" aria-hidden="true"/><div className="et-energy-shell et-energy-shell-two" aria-hidden="true"/><FaCode/><small>CORE</small></div>
            {visible.map((item,i)=>{const angle=2*Math.PI*i/visible.length-Math.PI/2; const [Icon]=techIcons[item.name.toLowerCase().replace(/[.\s-]/g,"")] || [FaCode]; return (
              <button type="button" key={item.name} className="about-orbit-node" aria-label={item.name} aria-pressed={active?.name===item.name} title={item.name} onClick={()=>setSelected(item.name)} style={{left:`${50+38*Math.cos(angle)}%`,top:`${50+38*Math.sin(angle)}%`}}><Icon/></button>
            );})}
          </div>
          <div className="about-orbit-detail" aria-live="polite"><div><small>{active ? skillLabels[active.category] || active.category : "TECH STACK"}</small><strong>{active?.name || (visible.length ? "Select a technology" : "No skills added yet")}</strong></div><a href="#skills">All skills <FaArrowRight/></a></div>
        </div>
      </div>
      <div className="about-cinema-metrics">
        {[[projects.length,"Projects"],[skills.length,"Unique skills"],[experiences.length,"Experience entries"],[certificates.length,"Certifications"]].map(([value,label])=><div key={label}><motion.strong initial={reduceMotion ? false : {opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>{String(value).padStart(2,"0")}</motion.strong><span>{label}</span></div>)}
      </div>
    </section>
  );
}

function EmeraldCrystal() {
  return <div className="et-crystal-art" aria-hidden="true">
    <div className="et-crystal-orbit"/><div className="et-crystal-orbit et-orbit-two"/>
    <div className="et-crystal-float"><div className="et-crystal-spin">
      {Array.from({length:6},(_,i)=><div className="et-crystal-face" key={i} style={{transform:`rotateY(${i*60}deg) translateZ(52px)`}}><i/><b/></div>)}
    </div></div>
    {Array.from({length:24},(_,i)=><i className="et-crystal-particle" key={i} style={{left:`${(i*37)%94+3}%`,top:`${(i*23)%86+7}%`,animationDelay:`${-i*.47}s`}}/>)}
    <span className="et-crystal-label">EMERALD / ENERGY CORE</span>
  </div>;
}

function useEmeraldScroll(rootRef, reduced) {
  useEffect(()=>{
    const root=rootRef.current;
    if(!root || reduced) return;
    if (window.matchMedia("(max-width: 850px), (pointer: coarse)").matches) return;
    let wrapper=window;
    for(let el=root.parentElement;el && el!==document.body;el=el.parentElement){
      if(/auto|scroll|overlay/.test(getComputedStyle(el).overflowY) && el.scrollHeight>el.clientHeight+2){wrapper=el;break;}
    }
    const lenis=new Lenis({wrapper, ...(wrapper===window?{}:{content:wrapper.firstElementChild||wrapper}),lerp:.085,smoothWheel:true,syncTouch:false,autoRaf:true});
    const click=e=>{
      const link=e.target.closest('a[href^="#"]');
      if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const target=Array.from(root.querySelectorAll('[id]')).find(el=>`#${el.id}`===link.getAttribute('href'));
      if(target){e.preventDefault();lenis.scrollTo(target,{offset:-90,duration:1.2});}
    };
    root.addEventListener('click',click);
    return ()=>{root.removeEventListener('click',click);lenis.destroy();};
  },[rootRef,reduced]);
}

function EmeraldTech({ portfolio = {}, demo = false }) {
  const selectedTitle = String(portfolio?.title || "").trim();

  portfolio = demo
    ? {
        ...samplePortfolio,
        title: selectedTitle || samplePortfolio.title,
      }
    : (portfolio || {});
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const rootRef = useRef(null);
  useEmeraldScroll(rootRef, reduceMotion);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const {
    fullName,
    title,
    profileImage,
    email,
    phone,
    github,
    linkedin,
    website,
    about,
    objective,
  } = portfolio;

  const experiences = Array.isArray(portfolio.experiences)
    ? portfolio.experiences
    : [];

  const projects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : [];

  const education = Array.isArray(portfolio.education)
    ? portfolio.education
    : [];

  const certificates = Array.isArray(portfolio.certificates)
    ? portfolio.certificates
    : [];

  const skills = portfolio.skills || {};

  const skillGroups = Object.entries(skills).filter(
    ([, values]) => Array.isArray(values) && values.length > 0
  );

  const totalSkills = skillGroups.reduce(
    (total, [, values]) => total + values.length,
    0
  );

  const name = String(fullName || "").trim() || "Your Name";
  const role = String(title || "").trim() || "Your Professional Title";

  const navigation = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Education", id: "education" },
    { label: "Certifications", id: "certificates" },
    { label: "Contact", id: "contact" },
  ];

  const socialLinks = [
    { icon: FaGithub, href: github, label: "GitHub" },
    { icon: FaLinkedin, href: linkedin, label: "LinkedIn" },
    { icon: FaGlobe, href: website, label: "Website" },
    { icon: FaCode, href: portfolio.leetcode, label: "LeetCode" },
    { icon: FaCode, href: portfolio.hackerrank, label: "HackerRank" },
    { icon: FaCode, href: portfolio.codechef, label: "CodeChef" },
    { icon: FaCode, href: portfolio.codeforces, label: "Codeforces" },
    { icon: FaTwitter, href: portfolio.twitter, label: "Twitter / X" },
    { icon: FaInstagram, href: portfolio.instagram, label: "Instagram" },
  ].filter(item => validSocialUrl(item.href));


  return (
    <div className="emerald-portfolio et-v2" ref={rootRef}>
      <motion.div
        className="emerald-scroll-progress"
        style={{ scaleX }}
      />

      <div className="emerald-background" aria-hidden="true">
        <div className="emerald-grid-background" />
        <div className="emerald-ambient emerald-ambient-one" />
        <div className="emerald-ambient emerald-ambient-two" />
      </div>

      {/* NAVIGATION */}
      <header className="emerald-navbar">
        <a href="#home" className="emerald-logo">
          {name.split(" ")[0]}
          <span>.</span>
        </a>

        <nav id="emerald-navigation" aria-label="Portfolio navigation" className={menuOpen ? "open" : ""}>
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="emerald-nav-cta">
          Let's Talk <FaArrowRight />
        </a>

        <button
          type="button"
          className="emerald-menu-toggle"
          aria-label="Toggle navigation"
          aria-controls="emerald-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      <section className="emerald-stage" id="home"
        onPointerMove={(event) => {
          if (reduceMotion || event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width - .5) * 24}px`);
          event.currentTarget.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height - .5) * 16}px`);
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty("--mx", "0px");
          event.currentTarget.style.setProperty("--my", "0px");
        }}>
        <div className="stage-light" aria-hidden="true" />
        <div className="stage-light stage-light-two" aria-hidden="true" />
        <div className="stage-caption"><span>01 / INTRODUCTION</span><span>{demo ? "FICTIONAL SAMPLE PREVIEW" : "PERSONAL PORTFOLIO"}</span></div>
        <div className="stage-grid">
          <motion.div className="stage-copy" initial={reduceMotion ? false : {opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,ease}}>
            <span className="stage-kicker"><i/> THE PERSON BEHIND THE WORK</span>
            <h1>{name}<em>.</em></h1>
            <p className="stage-role">{role}</p>
            <div className="stage-actions"><a href="#projects">Explore my work <FaArrowRight/></a><a href="#contact">Get in touch ↗</a></div>
            <div className="stage-socials">{socialLinks.slice(0,3).map(({icon:Icon,href,label})=><SafeLink key={label} href={href}><Icon/><span>{label}</span></SafeLink>)}</div>
          </motion.div>
          <motion.div className="stage-visual" initial={reduceMotion ? false : {opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:1.1,ease}}>
            <div className="stage-halo" aria-hidden="true"/>
            {!profileImage && <EmeraldCrystal/>}
            <div className="stage-portrait" hidden={!profileImage}>
              <div className="stage-monogram" aria-hidden="true">{name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join("").toUpperCase()}</div>
              {profileImage && <img key={profileImage} src={profileImage} alt={name} onError={event=>{event.currentTarget.hidden=true;}}/>}
            </div>
            <div className="stage-credit"><span>IDEAS / DESIGN / CODE</span><strong>Build what <em>matters.</em></strong></div>
          </motion.div>
        </div>
        <div className="stage-bottom"><a href="#about"><FaArrowDown/> SCROLL TO EXPLORE</a><span>01 — 08</span></div>
      </section>

      {/* STATS */}
      <Reveal className="emerald-stats">
        {[
          { value: projects.length, label: "PROJECTS" },
          { value: totalSkills, label: "TECHNICAL SKILLS" },
          { value: experiences.length, label: "EXPERIENCES" },
          { value: certificates.length, label: "CERTIFICATIONS" },
        ].map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value.toString().padStart(2, "0")}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </Reveal>

      {/* ABOUT */}
      <CinematicAbout about={about} objective={objective} groups={skillGroups} projects={projects} experiences={experiences} certificates={certificates} />

      {/* EXPERIENCE */}
      <EmeraldExperience experiences={experiences} />

      {/* SKILLS */}
      <EmeraldSkills groups={skillGroups} total={totalSkills} />

      {/* PROJECTS */}
      <EmeraldProjects projects={projects} />

      {/* EDUCATION */}
      <EmeraldEducation education={education} />

      {/* CERTIFICATES */}
      <EmeraldCertificates certificates={certificates} />

      <EmeraldContact email={email} phone={phone} links={socialLinks} />

      <footer className="emerald-footer emerald-footer-premium finale-footer">
        <nav className="finale-footer-nav" aria-label="Footer navigation">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="emerald-footer-main">
          <strong>{name}<span>.</span></strong>
          <p>{role}</p>
        </div>
        <div className="emerald-footer-socials">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <SafeLink key={label} href={href} className="emerald-footer-link">
              <Icon aria-hidden="true" />
              <span className="emerald-sr-only">{label}</span>
            </SafeLink>
          ))}
        </div>
        <div className="emerald-footer-bottom">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <span>Powered by <b>DevFolio-AI</b></span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default EmeraldTech;