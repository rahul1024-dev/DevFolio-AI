
import { useState, useId, useRef, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import "./IvoryMobile.css";
import "./IvoryStudio.css";
import "./KineticSkills.css";
import "./EditorialProjects.css";
import "./CinematicEducation.css";
import "./CinematicCertifications.css";

/* =========================================
   NAVIGATION
========================================= */

const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Education",
  "Certifications",
  "Contact",
];

/* =========================================
   DEMO DATA
========================================= */

const sample = {
  fullName: "Alex Morgan",
  title: "Creative Developer",

  about:
    "I create thoughtful digital experiences that combine creativity, technology and purpose.",

  objective:
    "Building meaningful experiences through innovation and design.",

  skills: [
    "React",
    "JavaScript",
    "Node.js",
    "MongoDB",
    "UI/UX Design",
    "Git",
  ],

  experiences: [
    {
      jobTitle: "Creative Developer",
      company: "Example Studio",
      startDate: "2025",
      endDate: "Present",
      description:
        "Developing modern digital experiences.",
    },
  ],

  projects: [
    {
      title: "Digital Experience",
      description:
        "A modern and interactive web experience.",
      technologies: ["React", "JavaScript"],
    },
  ],

  education: [
    {
      degree: "Computer Science",
      college: "Example University",
      startYear: "2022",
      endYear: "2026",
    },
  ],

  certificates: [
    {
      name: "Web Development",
      issuer: "Example Academy",
      date: "2026",
    },
    {name:"Artificial Intelligence",issuer:"Demo Academy",date:"2026"},
    {name:"Cloud Computing",issuer:"Demo Academy",date:"2026"},
    {name:"Cybersecurity Fundamentals",issuer:"Demo Academy",date:"2025"},
    {name:"Data Analytics",issuer:"Demo Academy",date:"2025"},
  ],
};

/* =========================================
   UTILITY FUNCTIONS
========================================= */

const clean = (value) =>
  typeof value === "string" ? value.trim() : "";

const arr = (value) =>
  Array.isArray(value) ? value.filter(Boolean) : [];

const capitalize = (value) =>
  clean(value).replace(
    /(^|[\s-])(\p{Ll})/gu,
    (_, prefix, letter) =>
      prefix + letter.toUpperCase()
  );

const skillsOf = (value) => {
  if (typeof value === "string") {
    return value
      .split(/[,;\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (Array.isArray(value)) {
    return value.flatMap(skillsOf);
  }

  if (value && typeof value === "object") {
    return typeof value.name === "string"
      ? [value.name]
      : Object.values(value).flatMap(skillsOf);
  }

  return [];
};

const safeUrl = (value) => {
  try {
    const text = clean(value);

    if (!text) return "";

    const url = new URL(
      /^[a-z][a-z0-9+.-]*:/i.test(text)
        ? text
        : `https://${text}`
    );

    return ["https:", "http:"].includes(
      url.protocol
    )
      ? url.href
      : "";
  } catch {
    return "";
  }
};

function External({ href, children }) {
  const link = safeUrl(href);

  if (!link) return null;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} ↗
    </a>
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

function EditorialText({ text, label, serif }) {
  const body = useRef(null);
  const probe = useRef(null);
  const [pages, setPages] = useState([]);
  const [page, setPage] = useState(0);
  useEffect(() => {
    const box = body.current, measure = probe.current;
    if (!box || !measure) return;
    let alive = true;
    const fit = () => {
      if (!alive || box.clientHeight < 1 || box.clientWidth < 1) return;
      const result = []; let start = 0;
      while (start < text.length) {
        let lo = start + 1, hi = text.length, best = start + 1;
        while (lo <= hi) {
          const mid = Math.floor((lo + hi) / 2);
          measure.textContent = text.slice(start, mid);
          if (measure.scrollHeight <= box.clientHeight) { best = mid; lo = mid + 1; }
          else hi = mid - 1;
        }
        if (best < text.length) { const space = text.lastIndexOf(" ", best - 1); if (space > start) best = space + 1; }
        result.push(text.slice(start, best)); start = best;
      }
      setPages(result); setPage(p => Math.min(p, Math.max(0, result.length - 1)));
    };
    fit(); const observer = new ResizeObserver(fit); observer.observe(box);
    document.fonts?.ready.then(fit);
    return () => { alive = false; observer.disconnect(); };
  }, [text]);
  return <article className={`iv-living-text ${serif ? "is-serif" : ""}`}>
    <span className="iv-living-label">{label}</span>
    <div className="iv-living-copy" ref={body}><div ref={probe} className="iv-living-probe" aria-hidden="true"/><p key={page}>{pages[page] || ""}</p></div>
    <div className="iv-living-pages">{pages.length > 1 && <><button type="button" aria-label="Previous text page" disabled={!page} onClick={()=>setPage(p=>p-1)}>←</button><span>{page+1} / {pages.length}</span><button type="button" aria-label="Next text page" disabled={page>=pages.length-1} onClick={()=>setPage(p=>p+1)}>→</button></>}</div>
  </article>;
}

function MagazineAbout({ name, role, about, objective, reduced, next, active }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });
  const move = e => { if (reduced || e.pointerType !== "mouse") return; const r=e.currentTarget.getBoundingClientRect(); mx.set((e.clientX-r.left-r.width/2)*.12); my.set((e.clientY-r.top-r.height/2)*.12); };
  return <div className={`iv-living ${active ? "is-active" : ""}`} onPointerMove={move} onPointerLeave={()=>{mx.set(0);my.set(0);}}>
    <div className="iv-about-ghost" aria-hidden="true">BEYOND THE CODE — BEYOND THE CODE</div>
    <div className="iv-living-mast"><span>02 / THE INDIVIDUAL</span><span>IVORY STUDIO — VOL. 01</span></div>
    <div className="iv-living-hero">
      <h2><span><b>BEYOND</b></span><span><b>THE CODE.</b></span></h2>
      <motion.div className="iv-living-art" style={{x:sx,y:sy}} aria-hidden="true">
        <div className="iv-living-orbit"><svg viewBox="0 0 300 300"><g fill="none" stroke="currentColor" strokeWidth=".65">{Array.from({length:36},(_,i)=><ellipse key={i} style={{"--orbit-i":i}} cx="150" cy="150" rx="125" ry={32+i%6*6} transform={`rotate(${i*180/36} 150 150)`}/>) }<circle cx="150" cy="150" r="125" strokeDasharray="2 5"/></g><circle cx="150" cy="150" r="5" fill="currentColor"/></svg></div>
        <span>FIG. 02 — IN MOTION</span>
      </motion.div>
    </div>
    <div className="iv-living-rule"/>
    <div className="iv-living-columns">
      <div className="iv-living-identity"><span className="iv-living-label">01 / IDENTITY</span><h3>{name}</h3><span className="iv-living-role">{role}</span></div>
      {about && <EditorialText text={about} label="02 / THE STORY"/>}
      {objective && <EditorialText text={objective} label={about ? "03 / THE AMBITION" : "02 / THE AMBITION"} serif/>}
    </div>
    <div className="iv-living-mast iv-living-foot"><span>THE STORY CONTINUES</span><button type="button" onClick={next}>NEXT — EXPERIENCE →</button></div>
  </div>;
}

function CinemaVisual({children, active = true}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(y, {stiffness:110,damping:24});
  const ry = useSpring(x, {stiffness:110,damping:24});
  return <div className="iv-cinema-stage" onPointerMove={e=>{if(reduced || e.pointerType!=="mouse") return; const r=e.currentTarget.getBoundingClientRect(); x.set((e.clientX-r.left-r.width/2)/r.width*10); y.set(-(e.clientY-r.top-r.height/2)/r.height*10);}} onPointerLeave={()=>{x.set(0);y.set(0);}}>
    <motion.div className="iv-cinema-plane" style={{rotateX:rx,rotateY:ry}} initial={false} animate={{clipPath:active||reduced?"inset(0% 0% 0% 0%)":"inset(0% 0% 100% 0%)"}} transition={{duration:reduced?0:.85,ease:[.22,1,.36,1]}}>{children}</motion.div>
  </div>;
}
function IvoryExperience({ experiences, active, next }) {
  const reduced = useReducedMotion();
  const entries = arr(experiences);
  const [index, setIndex] = useState(0);
  const selected = Math.min(index, Math.max(0, entries.length - 1));
  const current = entries[selected];
  const company = clean(current?.company) || "Professional Experience";
  const role = capitalize(current?.jobTitle || current?.title || current?.role);
  const date = [current?.startDate, current?.endDate || (current?.current ? "Present" : "")].filter(Boolean).join(" — ");
  const raw = current?.description || current?.responsibilities || "";
  const responsibilities = (Array.isArray(raw) ? raw.join("\n") : clean(raw)).replace(/\*\*/g, "").split(/\n+|(?=•)/).map(line => line.replace(/^\s*(?:[•*-]\s*|\d+[.)]\s+)/, "").trim()).filter(line => line && !/^(responsibilities(?:\s*(?:&|and)\s*achievements)?|achievements|key responsibilities)\s*:?$/i.test(line));
  const [spot, setSpot] = useState(0);
  const total = responsibilities.length;
  const shown = Math.min(spot, Math.max(0,total-1));
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const duration = Math.max(6000, Math.ceil((responsibilities[shown] || "").split(/\s+/).length / 3 * 1000));
  const playing = active && !reduced && !paused && !hovered && !focused && total > 1;
  const progressRef = useRef(null);
  const reveal = (delay=0) => ({initial:false, animate:active || reduced ? {opacity:1,y:0} : {opacity:0,y:18}, transition:{duration:reduced?0:.75,delay:active&&!reduced?delay:0,ease:[.16,1,.3,1]}});
  const elapsedRef = useRef(0);
  useEffect(() => { elapsedRef.current = 0; if(progressRef.current) progressRef.current.style.width = "0%"; }, [selected, shown, active]);
  useEffect(() => {
    if (!playing) return;
    let frame, last;
    const tick = now => {
      if (last !== undefined) elapsedRef.current += now - last;
      last = now;
      if (progressRef.current) progressRef.current.style.width = `${Math.min(100, elapsedRef.current / duration * 100)}%`;
      if (elapsedRef.current >= duration) { elapsedRef.current = 0; setSpot((shown + 1) % total); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration, shown, selected, total]);
  const changeSpot = d => { if(total) setSpot((shown+d+total)%total); };
  const change = d => { if (entries.length) { setIndex((selected + d + entries.length) % entries.length); setSpot(0); } };
  return <div className={`iv-split-career ${active ? "iv-career-active" : ""}`}>
    <div className="iv-career-mast"><span>03 / EXPERIENCE</span><span>IVORY STUDIO — VOL. 01</span></div>
    {current ? <div className="iv-split-body">
      <div className="iv-split-left"><div key={`ghost-${selected}`} className="iv-career-ghost" aria-hidden="true">{String(selected+1).padStart(2,"0")}</div>
        <div className="iv-split-kicker">PROFESSIONAL EXPERIENCE / {String(selected+1).padStart(2,"0")}</div>
        <h2 key={`company-${selected}`} className="iv-career-company"><span>{company}</span></h2>
        <motion.div key={`role-${selected}`} className="iv-split-role" {...reveal(.45)} initial={active&&!reduced?{opacity:0,y:18}:false}><h3>{role}</h3><p>{date}</p></motion.div>
        <div className="iv-split-nav"><span>{String(selected+1).padStart(2,"0")} / {String(entries.length).padStart(2,"0")}</span>{entries.length>1&&<div><button type="button" onClick={()=>change(-1)} aria-label="Previous company">←</button><button type="button" onClick={()=>change(1)} aria-label="Next company">→</button></div>}</div>
      </div>
      <div className="iv-spotlight" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
        <div className="iv-spotlight-glow" aria-hidden="true" />
        <header className="iv-spotlight-top"><span>SELECTED CONTRIBUTIONS</span><span>WORK / {String(selected+1).padStart(2,"0")}</span></header>
        <div className="iv-spotlight-stage">
          <motion.div key={`number-${selected}-${shown}`} className="iv-spotlight-number" aria-hidden="true" initial={reduced?false:{y:-38,scale:.96}} animate={{y:0,scale:1}} transition={{duration:.65,ease:[.22,1,.36,1]}}>{String(shown+1).padStart(2,"0")}</motion.div>
          <motion.div key={`text-${selected}-${shown}`} className="iv-spotlight-copy" initial={reduced?false:{y:18,opacity:0,filter:"blur(5px)"}} animate={{y:0,opacity:1,filter:"blur(0px)"}} transition={{duration:reduced?0:.75,ease:[.22,1,.36,1]}} aria-live={playing ? "off" : "polite"}>
            <h3>Work in focus.</h3><p>{responsibilities[shown] || "No description added."}</p>
          </motion.div>
        </div>
        <footer className="iv-spotlight-footer"><div className="iv-spotlight-progress" aria-label="Contribution progress">{responsibilities.map((_,i)=><button key={i} type="button" className={i===shown?"is-current":""} aria-label={`Contribution ${i+1}`} aria-current={i===shown?"step":undefined} onClick={()=>setSpot(i)}>{i===shown&&<span ref={progressRef} className="iv-auto-fill"/>}</button>)}</div><div className="iv-spotlight-controls">{total>1&&!reduced&&<button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play contributions":"Pause contributions"}>{paused?"▶":"Ⅱ"}</button>}<span>{String(total?shown+1:0).padStart(2,"0")} / {String(total).padStart(2,"0")}</span><button type="button" disabled={total<2} onClick={()=>changeSpot(-1)} aria-label="Previous contribution">←</button><button type="button" disabled={total<2} onClick={()=>changeSpot(1)} aria-label="Next contribution">→</button></div></footer>
      </div>
    </div>:<p>No professional experiences added yet.</p>}
    <div className="iv-career-mast iv-career-foot"><span>THE PROFESSIONAL JOURNEY</span><button type="button" onClick={next}>NEXT — SKILLS →</button></div>
  </div>;
}

const toolkitGroups = [
  ["Frontend", /^(react|next|vue|angular|html|css|tailwind|bootstrap|vite|sass|redux|javascript|typescript)/i],
  ["Backend", /^(node|express|django|flask|fastapi|spring|rest|graphql|jwt|php)/i],
  ["Languages", /^(python|java|c(?:\+\+|#)?$|go$|rust|kotlin|swift)/i],
  ["Data & AI", /^(mongo|sql|mysql|postgres|redis|firebase|machine learning|ai|pandas|numpy|tensorflow|pytorch)/i],
  ["Tools & Design", /^(git|github|docker|kubernetes|postman|figma|ui|ux|vs code|aws|azure|linux)/i],
];
const skillIcons = {javascript:"javascript",js:"javascript",python:"python",react:"react",reactjs:"react",angular:"angular",angularjs:"angularjs",node:"nodejs",nodejs:"nodejs",mongodb:"mongodb",html:"html5",html5:"html5",css:"css3",css3:"css3",git:"git",github:"github",csharp:"csharp","c#":"csharp",c:"c","c++":"cplusplus",java:"java",express:"express",expressjs:"express",postman:"postman",typescript:"typescript",docker:"docker",vscode:"vscode",figma:"figma",mysql:"mysql",redux:"redux",vite:"vitejs",tailwindcss:"tailwindcss",bootstrap:"bootstrap",nextjs:"nextjs",flask:"flask",restapi:"",postgresql:"postgresql",firebase:"firebase"};
function SkillLogo({name}) {
  const key = name.toLowerCase().replace(/[.\s-]/g, "");
  const icon = skillIcons[key];
  const [failed,setFailed] = useState(false);
  return <span className="iv-tech-logo" aria-hidden="true">{icon && !failed ? <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}/${icon}-original.svg`} alt="" onError={()=>setFailed(true)} /> : <span>{name.slice(0,2).toUpperCase()}</span>}</span>;
}
function IvoryToolkit({ skills, active, next }) {
  const reduced = useReducedMotion();
  const [category,setCategory] = useState('All');
  const [inspected,setInspected] = useState(null);
  const [count,setCount] = useState(0);
  const [paused,setPaused] = useState(false);
  const entries = [...new Map(skillsOf(skills).map(name=>[name.trim().toLowerCase(),name.trim()])).values()].filter(Boolean).map(name=>({name,group: /^(javascript|typescript)$/i.test(name) ? 'Languages' : toolkitGroups.find(([,p])=>p.test(name))?.[0] || 'Other'}));
  const groups = [...new Set(entries.map(e=>e.group))];
  const current = groups.includes(category)?category:'All';
  const filtered = entries.filter(e=>current==='All'||e.group===current);
  const selectedSkill = filtered.find(e=>e.name===inspected);
  useEffect(()=>{
    if(!active){setCount(0);return;}
    if(reduced){setCount(entries.length);return;}
    let frame; const start=performance.now();
    const tick=now=>{const t=Math.min(1,(now-start)/1100);setCount(Math.round(entries.length*(1-Math.pow(1-t,3))));if(t<1)frame=requestAnimationFrame(tick);};
    frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame);
  },[active,reduced,entries.length]);
  const descriptions={reactjs:'Component-based user interface library.',javascript:'Programming language for interactive web applications.',python:'General-purpose programming language for software and automation.',nodejs:'JavaScript runtime for server-side applications.',mongodb:'Document-oriented database for application data.',expressjs:'Web framework for Node.js.',git:'Distributed version control system.',github:'Platform for hosting and collaborating on source code.',mysql:'Relational database management system.',angular:'Framework for building web applications.',nextjs:'React framework for full-stack web applications.',flask:'Lightweight Python web framework.',postman:'Tool for developing and testing APIs.',vscode:'Source code editor.',restapi:'Architectural approach to web service interfaces.'};
  const mx=useMotionValue(0), my=useMotionValue(0);
  const rx=useSpring(my,{stiffness:90,damping:22}), ry=useSpring(mx,{stiffness:90,damping:22});
  const reveal=(delay=0)=>({initial:false,animate:{opacity:active||reduced?1:0,y:active||reduced?0:24},transition:{duration:reduced?0:.8,delay:active&&!reduced?delay:0,ease:[.22,1,.36,1]}});
  return <div className={`iv-kinetic ${active?'is-active':''}`}>
    <div className="iv-kinetic-watermark" aria-hidden="true">ENGINEERING · ENGINEERING ·</div>
    <header className="iv-kinetic-mast"><span>04 / THE TOOLKIT</span><span>IVORY STUDIO — VOL. 01</span></header>
    <div className="iv-kinetic-body">
      <div className="iv-kinetic-copy"><motion.div {...reveal(.08)}><small>THE ART OF BUILDING</small><h2>MY<br/>SKILLS.</h2><p>Precision. Logic. Creativity.</p></motion.div>
        <motion.div className="iv-kinetic-tabs" {...reveal(.22)} aria-label="Skill categories">{['All',...groups].map((g,i)=><button key={g} type="button" aria-pressed={current===g} onClick={()=>setCategory(g)}><span>{String(i).padStart(2,'0')}</span>{g}<span>↗</span></button>)}</motion.div>
      </div>
      <div className="iv-kinetic-stage" onPointerMove={e=>{if(reduced||e.pointerType==='touch')return;const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left-r.width/2)/r.width*14);my.set(-(e.clientY-r.top-r.height/2)/r.height*12)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}>
        <motion.div className="iv-kinetic-machine" style={{rotateX:rx,rotateY:ry}}>
          <div className="iv-kinetic-axis"/><motion.div className="iv-kinetic-core" {...reveal(.3)}><strong>{String(count).padStart(2,'0')}</strong><small>TECHNOLOGIES</small></motion.div>
          {groups.map((g,i)=>{const list=entries.filter(e=>e.group===g);const selected=current===g;return <motion.button type="button" key={g} aria-pressed={selected} aria-label={`${g}, ${list.length} skills`} className={`iv-kinetic-layer ${selected?'selected':''}`} style={{'--layer':i,'--layers':groups.length}} initial={false} animate={{opacity:active||reduced?(current==='All'||selected?1:.48):0,x:reduced?0:active?(selected?24:0):i%2?100:-100,scale:selected?1.07:1}} transition={{duration:reduced?0:.85,delay:active&&!reduced?i*.09:0,ease:[.22,1,.36,1]}} onClick={()=>setCategory(selected?'All':g)}><span className="iv-kinetic-rim"/><span className="iv-kinetic-orbit"/><span className="iv-kinetic-layer-icons">{list.slice(0,5).map(e=><SkillLogo key={e.name} name={e.name}/>)}</span><span className="iv-kinetic-layer-label">{g} <b>{String(list.length).padStart(2,'0')}</b></span></motion.button>})}
        </motion.div>
      </div>
    </div>
    <div className="iv-engine-inspector" aria-live="polite"><AnimatePresence mode="wait">{selectedSkill?<motion.div key={selectedSkill.name} className="iv-engine-detail" initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}><SkillLogo name={selectedSkill.name}/><div><small>{selectedSkill.group.toUpperCase()}</small><strong>{selectedSkill.name}</strong><p>{descriptions[selectedSkill.name.toLowerCase().replace(/[.\s-]/g,'')] || `Technology listed in the ${selectedSkill.group} collection.`}</p></div><button type="button" onClick={()=>setInspected(null)} aria-label="Close technology inspection">×</button></motion.div>:<motion.p key="hint" initial={{opacity:0}} animate={{opacity:1}}>SELECT A TECHNOLOGY BELOW TO EXPLORE IT.</motion.p>}</AnimatePresence></div>
    <div className="iv-kinetic-collection"><div className="iv-kinetic-caption"><span>{current==='All'?'COMPLETE COLLECTION':current.toUpperCase()}</span><button type="button" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?'PLAY':'PAUSE'} MOTION</button><span>{filtered.length} TECHNOLOGIES</span></div><div className={`iv-engine-belt ${paused||reduced||!active||filtered.length<6?'is-paused':''}`}><div className="iv-engine-track" key={current}>{[0,1].map(copy=><div className="iv-engine-run" key={copy} aria-hidden={copy===1?true:undefined}>{filtered.map(e=><button type="button" className="iv-kinetic-chip" key={e.name} tabIndex={copy===1?-1:0} aria-pressed={inspected===e.name} onClick={()=>{setInspected(e.name);setPaused(true)}}><SkillLogo name={e.name}/><span>{e.name}</span></button>)}</div>)}</div>{!filtered.length&&<p>Skills will appear here when added to the portfolio.</p>}</div></div>
    <footer className="iv-kinetic-mast"><span>THE TECHNOLOGY COLLECTION</span><button type="button" onClick={next}>NEXT — PROJECTS →</button></footer>
  </div>;
}

function IvoryWorks({ projects, active, next }) {
  const entries = arr(projects), count = entries.length;
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [detail, setDetail] = useState(false);
  const [tab, setTab] = useState("overview");
  const [failed, setFailed] = useState("");
  const current = Math.min(index, Math.max(0, count - 1));
  const item = entries[current];
  const title = item?.title || item?.name || "Untitled project";
  const description = Array.isArray(item?.description) ? item.description.join("\n") : clean(item?.description);
  const featureMatch = /(?:^|\n)\s*(?:key\s+)?features\s*:?\s*(?:\n|$)/i.exec(description);
  const overview = featureMatch ? description.slice(0, featureMatch.index).trim() : description;
  const features = featureMatch ? description.slice(featureMatch.index + featureMatch[0].length).trim() : "";
  const image = clean(item?.image || item?.projectImage || item?.thumbnail || item?.coverImage || item?.imageUrl || item?.screenshot);
  const tech = skillsOf(item?.tech || item?.technologies);
  const hasImage = image && failed !== image;
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 80, damping: 22 });
  const y = useSpring(my, { stiffness: 80, damping: 22 });
  const select = step => { if (count < 2) return; setDirection(step); setIndex((current + step + count) % count); setDetail(false); setTab("overview"); };
  useEffect(() => { if (!active) setDetail(false); }, [active]);
  useEffect(() => { setFailed(""); }, [image]);
  const move = e => { if (reduced || e.pointerType === "touch") return; const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX-r.left)/r.width-.5)*24); my.set(((e.clientY-r.top)/r.height-.5)*18); };
  const reset = () => { mx.set(0); my.set(0); };
  return <div className={`iv-live-work ${active ? "is-active" : ""}`}>
    <header className="iv-live-mast"><span>05 / MY PROJECTS</span><span>IVORY STUDIO — VOL. 01</span></header>
    <div className="iv-live-stage" onPointerMove={move} onPointerLeave={reset}>
      {item ? <AnimatePresence mode="wait" initial={false}>
        {active && <motion.div key={`${current}-${detail}`} className={`iv-live-scene ${detail ? "iv-live-expanded" : ""} `} initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.25}}>
          <motion.div aria-hidden="true" className="iv-live-watermark" initial={reduced?false:{x:direction*120,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:reduced?0:1.25,ease:[.16,1,.3,1]}}>{title}</motion.div>
          {!detail && <motion.div className="iv-live-visual" initial={reduced?false:{x:direction*100,scale:1.14,opacity:0,clipPath:"inset(0 0 0 100%)"}} animate={{x:0,scale:1,opacity:1,clipPath:"inset(0 0 0 0)"}} exit={reduced?{opacity:0}:{x:-direction*60,opacity:0}} transition={{duration:reduced?0:1.15,ease:[.16,1,.3,1]}}><motion.div className="iv-project-object" style={reduced?{}:{x,y}}>{hasImage ? <img src={image} alt={`${title} project visual`} onError={()=>setFailed(image)} /> : <span className="iv-project-monogram" aria-hidden="true">{Array.from(title.trim())[0] || "P"}.</span>}<span className="iv-project-visual-caption">{hasImage ? "PROJECT VISUAL" : "TYPOGRAPHIC EDITION"} / {String(current+1).padStart(2,"0")}</span></motion.div></motion.div>}
          <motion.div className="iv-live-copy" initial={reduced?false:{y:24,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduced?0:.7,delay:reduced?0:.2}}>
            <small>{String(current+1).padStart(2,"0")} / SELECTED WORK</small>
            <div className="iv-project-title-mask"><motion.h2 initial={reduced?false:{y:"110%"}} animate={{y:0}} transition={{duration:reduced?0:.85,ease:[.16,1,.3,1]}}>{title}</motion.h2></div>
            <div className="iv-project-reader-tabs">{[["overview","Overview"], ...(features ? [["features","Features"]] : []), ["tech","Technologies"]].map(([value,label],i)=><button key={value} type="button" aria-pressed={tab===value} onClick={()=>setTab(value)}><span>{String(i+1).padStart(2,"0")}</span> {label}</button>)}</div>
            <div className="iv-project-reader"><EditorialText key={`${current}-${detail}-${tab}`} text={tab === "tech" ? (tech.join(" · ") || "No technologies added.") : tab === "features" ? features : (overview || "No project description added yet.")} label={tab === "tech" ? "TECHNOLOGY STACK" : tab === "features" ? "KEY FEATURES" : "PROJECT OVERVIEW"}/></div>
            <div className="iv-live-links"><button type="button" onClick={()=>setDetail(v=>!v)}>{detail?"← BACK TO SHOWCASE":"EXPLORE PROJECT ↗"}</button><External href={item.github||item.githubLink}>GitHub</External><External href={item.live||item.liveLink||item.link}>Live project</External></div>
            
          </motion.div>
        </motion.div>}
      </AnimatePresence>:<p>No projects added yet.</p>}
    </div>
    <footer className="iv-live-mast iv-live-footer"><span>{String(count).padStart(2,"0")} SELECTED WORKS</span><div className="iv-live-controls"><button type="button" disabled={count<2} onClick={()=>select(-1)} aria-label="Previous project">←</button><span>{count?String(current+1).padStart(2,"0"):"00"} / {String(count).padStart(2,"0")}</span><button type="button" disabled={count<2} onClick={()=>select(1)} aria-label="Next project">→</button></div><button type="button" onClick={next}>NEXT — EDUCATION →</button></footer>
  </div>;
}

function AcademicVisual({ item }) {
  const qualification = String(item.degree || item.qualification || "")
    .toLowerCase().replace(/\./g, "").replace(/[-–—]/g, " ").trim();
  let filename = "default.jpg";
  if (/\b(phd|doctorate|doctoral|dphil)\b/.test(qualification)) filename = "doctorate.jpg";
  else if (/\bm\s*tech\b|master of technology|master of engineering|\b(me|ms)\b/.test(qualification)) filename = "mtech.jpg";
  else if (/\b(mba|mca|msc|mcom|ma|pg)\b|post\s*graduate|master/.test(qualification)) filename = "postgraduate.jpg";
  else if (/diploma|polytechnic|\biti\b/.test(qualification)) filename = "diploma.jpg";
  else if (/intermediate|\b(inter|mpc|bipc|12th|hsc)\b|higher secondary|senior secondary/.test(qualification)) filename = "college.jpg";
  else if (/\b(ssc|10th|cbse|icse|school)\b/.test(qualification)) filename = "school.jpg";
  else if (/\bb\s*tech\b|\b(be|bsc|bcom|bba|bca|ba|beng)\b|bachelor|undergraduate|computer science/.test(qualification)) filename = "university.jpg";

  const base = `${import.meta.env.BASE_URL}images/education/`;
  const uploaded = [item.imageUrl, item.image, item.photo].find(value => typeof value === "string" && value.trim());
  const sources = [...new Set([uploaded, `${base}${filename}`, `${base}default.jpg`].filter(Boolean))];
  return <AcademicImage key={JSON.stringify(sources)} sources={sources} />;
}

function AcademicImage({ sources }) {
  const [attempt, setAttempt] = useState(0);
  if (attempt >= sources.length) return null;
  return <img key={sources[attempt]} src={sources[attempt]} alt="" onError={() => setAttempt(i => i + 1)} />;
}

const certificateCategories = [
  ["cybersecurity", /security|ethical hack|penetration|\bceh\b|cissp/i, "cyber security.jpg"],
  ["cloud", /cloud|\baws\b|azure|\bgcp\b|devops|kubernetes/i, "Cloud Computing.jpg"],
  ["robotics", /robot|automation|mechatronics/i, "Robotics.jpg"],
  ["electronics", /electronic|embedded|circuit|vlsi|arduino|\biot\b/i, "Embedded Systems.jpg"],
  ["ai", /\bai\b|artificial intelligence|machine learning|deep learning|generative|\bml\b/i, "Artificial Intelligence.jpg"],
  ["data", /data|analytics|\bsql\b|tableau|power bi/i, "Data Analytics.jpg"],
  ["programming", /program|developer|development|coding|python|java|react|software|html|css|mern|full.?stack|frontend|backend/i, "Full Stack Development.jpg"],
  ["business", /business|management|entrepreneur|corporate|finance|accounting|marketing|leadership/i, "Business Management.jpg"],
];
function certificateCategory(item) {
  const subject = [item?.name, item?.title, item?.category, item?.description].filter(Boolean).join(" ").replace(/[._-]/g, " ");
  return certificateCategories.find(([,pattern]) => pattern.test(subject));
}
function certificatePhoto(item) {
  const filename = certificateCategory(item)?.[2];
  return filename ? `${import.meta.env.BASE_URL}images/certifications/${encodeURIComponent(filename)}` : "";
}
function CertificatePhoto({item, className}) {
  const source = certificatePhoto(item);
  const [failed, setFailed] = useState("");
  const category = certificateCategory(item)?.[0] || "default";
  return <div className={className} aria-hidden="true">{source && failed !== source ? <img key={source} src={source} alt="" onError={()=>setFailed(source)}/> : className === "iv-achievement-photo" ? <div style={{position:"absolute",inset:0,display:"grid",placeItems:"center",background:"linear-gradient(145deg,#eee8da,#b9ae96)"}}><div style={{width:"75%",maxWidth:220}}><CertificateArt category={category}/></div></div> : null}</div>;
}
const achievementColors=Object.fromEntries([...certificateCategories.map(([name])=>name),'default'].map(name=>[name,'#82745d']));
function achievementAccent(item){return achievementColors[certificateCategory(item)?.[0] || 'default'];}
function CertificateArt({category}) {
 const uid=useId().replace(/:/g, '');
 const accent=achievementColors[category]||achievementColors.default;
 const symbols={programming:["M38 78 15 100 38 122 M122 78 145 100 122 122 M94 60 66 140"],ai:["M80 30 130 65 130 135 80 170 30 135 30 65Z M80 30V170 M30 65 130 135 M130 65 30 135"],cloud:["M38 132 C0 132 5 80 40 80 C40 20 120 20 120 80 C165 80 170 132 130 132Z"],cybersecurity:["M80 25 140 50V100Q140 150 80 178Q20 150 20 100V50Z M55 100 72 118 108 78"],data:["M20 155H145 M35 140V100H55V140 M70 140V70H90V140 M105 140V35H125V140"],electronics:["M45 65H115V135H45Z M15 80H45 M15 120H45 M115 80H145 M115 120H145 M65 35V65 M95 35V65 M65 135V165 M95 135V165"],robotics:["M25 165H135 M80 165V130L45 90 95 45 125 70 M110 85 140 55"],networking:["M80 35 25 145 135 145Z M80 35V100 M25 145 80 100 135 145"],business:["M25 160V75L80 35 135 75V160 M55 160V85 M80 160V60 M105 160V85"],finance:["M20 155H145 M25 125 60 95 85 110 140 40 M110 40H140V70"],marketing:["M25 85H60L135 40V145L60 105H25Z M45 105 65 160"],leadership:["M80 30 A22 22 0 1 0 80 74 A22 22 0 1 0 80 30 M40 150 V120 Q40 85 80 85 Q120 85 120 120 V150 M20 145 V120 M140 145 V120"],social:["M80 155 25 95C-5 40 55 20 80 65C105 20 165 40 135 95Z"],default:["M80 25 145 100 80 175 15 100Z M80 55 115 100 80 145 45 100Z"]};
 const path=(symbols[category]||symbols.default)[0];
 return <svg viewBox="0 0 160 200" fill="none"><defs><linearGradient id={uid+'metal'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset=".35" stopColor={accent}/><stop offset=".7" stopColor="#51483b"/><stop offset="1" stopColor={accent}/></linearGradient><radialGradient id={uid+'orb'} cx="35%" cy="25%" r="75%"><stop stopColor={accent} stopOpacity=".55"/><stop offset=".65" stopColor="#d7cbb5"/><stop offset="1" stopColor="#a99b83"/></radialGradient></defs><ellipse cx="80" cy="174" rx="62" ry="12" fill={accent} opacity=".16"/><g transform="translate(0 -5)"><circle cx="80" cy="100" r="69" fill={`url(#${uid}orb)`} stroke={accent} strokeOpacity=".5"/><ellipse cx="80" cy="100" rx="77" ry="30" transform="rotate(-35 80 100)" stroke={accent} strokeOpacity=".65"/><ellipse cx="80" cy="100" rx="77" ry="30" transform="rotate(35 80 100)" stroke={accent} strokeOpacity=".25"/><g transform="translate(20 25) scale(.75)">{[8,6,4,2].map(d=><path key={d} d={path} transform={`translate(${d} ${d})`} stroke="#51483b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>)}<path d={path} stroke={accent} strokeWidth="13" opacity=".18" strokeLinecap="round" strokeLinejoin="round"/><path d={path} stroke={`url(#${uid}metal)`} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/><path d={path} stroke="#ffffff" strokeOpacity=".65" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g></g></svg>;
}
function IvoryAchievements({certificates, active, next}) {
  const entries = arr(certificates), count = entries.length;
  const [index,setIndex] = useState(0);
  const selected = Math.min(index,Math.max(0,count-1));
  const current = entries[selected];
  const reduced = useReducedMotion();
  const [hovered,setHovered] = useState(false);
  const [focused,setFocused] = useState(false);
  const [paused,setPaused] = useState(false);
  useEffect(()=>{
    if(!active || reduced || count<2 || hovered || focused || paused) return;
    const timer=window.setTimeout(()=>{
      if(!document.hidden) setIndex(i=>(Math.min(i,count-1)+1)%count);
    },5000);
    const visibility=()=>{if(document.hidden) setPaused(true);};
    document.addEventListener("visibilitychange",visibility);
    return ()=>{window.clearTimeout(timer);document.removeEventListener("visibilitychange",visibility);};
  },[active,reduced,count,hovered,focused,paused,selected]);
  const move = delta => {if(count)setIndex((selected+delta+count)%count);};
  const offsets = count ? Array.from({length:Math.min(count,5)},(_,i)=>i-Math.floor(Math.min(count,5)/2)) : [];
  return <div className={`iv-achievements ${active ? "is-active" : ""}`} style={{"--achievement-accent":achievementAccent(current)}}>
    <AnimatePresence>{current && <motion.div className="iv-achievement-bg" key={certificatePhoto(current)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.65}}><CertificatePhoto item={current} className="iv-achievement-bg-photo"/></motion.div>}</AnimatePresence>
    <div className="iv-achievement-shade"/><div className="iv-cert-watermark" aria-hidden="true">ACHIEVEMENTS</div>
    <header className="iv-achievement-mast"><span>07 / ACHIEVEMENTS</span><span>IVORY STUDIO — VOL. 01</span></header>
    
    {current && active ? <div className={`iv-achievement-layout ${count===1?"is-single":""}`} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}><div className="iv-achievement-copy"><h2 className="iv-achievement-title">MY<br/>CERTIFICATIONS.</h2><span className="iv-achievement-kicker">{String(selected+1).padStart(2,"0")} — ACHIEVEMENT</span><div className="iv-achievement-detail" aria-live={paused||focused||hovered||reduced?"polite":"off"}><AnimatePresence mode="wait"><motion.div key={selected} initial={reduced?false:{opacity:0,y:22,filter:"blur(8px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-12}} transition={{duration:reduced?0:.55}}><h3>{current.name||current.title||"Certificate"}</h3><p>{[current.issuer||current.organization,current.date].filter(Boolean).join(" · ")}</p><External href={current.link||current.url||current.credentialUrl}>View Credential</External></motion.div></AnimatePresence></div>{count>1 && <div className="iv-achievement-controls"><button type="button" disabled={count<2} onClick={()=>move(-1)} aria-label="Previous certificate">←</button><span>{String(selected+1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span><button type="button" disabled={count<2} onClick={()=>move(1)} aria-label="Next certificate">→</button>{!reduced && <button type="button" className="iv-achievement-pause" aria-label={paused?"Resume automatic rotation":"Pause automatic rotation"} onClick={()=>setPaused(v=>!v)}>{paused?"▶":"Ⅱ"}</button>}</div>}</div><div className="iv-achievement-fan" aria-label="Certification collection" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}>
      {offsets.map(offset=>{const i=(selected+offset+count)%count;const item=entries[i];return <motion.button type="button" key={i} className={`iv-achievement-card ${offset===0?"is-selected":""}`} aria-label={`Select ${item.name||item.title||"certificate"}`} aria-pressed={offset===0} onClick={()=>setIndex(i)} onPointerMove={e=>{if(reduced||offset!==0)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--tilt-x",`${(e.clientY-r.top-r.height/2)/r.height*-14}deg`);e.currentTarget.style.setProperty("--tilt-y",`${(e.clientX-r.left-r.width/2)/r.width*18}deg`);}} onPointerLeave={e=>{e.currentTarget.style.setProperty("--tilt-x","0deg");e.currentTarget.style.setProperty("--tilt-y","0deg");}} initial={reduced?false:{opacity:0,scale:.55,x:0,y:100,rotate:0,rotateY:-55}} animate={{opacity:1,x:`${offset*48}%`,y:Math.abs(offset)*18,rotate:offset*12,rotateY:offset*-9,scale:offset===0?1.08:1-Math.abs(offset)*.10}} transition={{duration:reduced?0:1.15,delay:reduced?0:Math.abs(offset)*.09,ease:[.16,1,.3,1]}} style={{zIndex:10-Math.abs(offset),"--card-accent":achievementAccent(item)}}><CertificatePhoto item={item} className="iv-achievement-photo"/><span className="iv-achievement-card-no">{String(i+1).padStart(2,"0")}</span><span className="iv-cert-fallback" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span className="iv-achievement-card-name">{item.name||item.title||"Certificate"}</span><span className="iv-achievement-reflection"/></motion.button>;})}
    </div></div> : !current ? <p className="iv-achievement-empty">Certifications will appear here when added to the portfolio.</p> : null}
    <footer className="iv-achievement-mast"><span>{String(count).padStart(2,"0")} ACHIEVEMENTS</span><button type="button" onClick={next}>NEXT — CONTACT →</button></footer>
  </div>;
}

function IvoryEducation({ education, active, next }) {
  const entries = arr(education);
  const reduced = useReducedMotion();
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(entries.length / 2));
  const current = Math.min(page, pages - 1);
  const visible = entries.slice(current * 2, current * 2 + 2);
  const years = entries.flatMap(item => [item.startYear || item.startDate, item.endYear || item.endDate]).map(v => String(v || '').match(/\b\d{4}\b/)?.[0]).filter(Boolean).sort();
  const range = years.length ? `${years[0]} — ${years[years.length - 1]}` : 'EDUCATION';
  const reveal = delay => ({initial: reduced ? false : {opacity:0,y:18}, animate:{opacity:1,y:0}, transition:{duration:reduced?0:.65,delay:reduced?0:delay,ease:[.16,1,.3,1]}});
  return <div className="iv-edu-gallery">
    <header className="iv-eg-mast"><span>06 / ACADEMIC JOURNEY</span><span>IVORY STUDIO — VOL. 01</span></header>
    <div className="iv-eg-stage">
      <div className="iv-eg-year" aria-hidden="true">{range}</div>
      {active && <motion.h2 className="iv-eg-title" {...reveal(0)}>MY EDUCATION.</motion.h2>}
      <AnimatePresence mode="wait">
        {active && <motion.div key={current} className={`iv-eg-grid ${visible.length===1?'is-single':''}`} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}>
          {visible.map((item,i)=>{
            const degree=String(item.degree || item.qualification || 'Education');
            const parts=degree.match(/^(B\.?Tech\.?)\s*[-–—]\s*(.+)$/i);
            const field=parts?.[2] || item.fieldOfStudy || item.branch || '';
            const grade=item.cgpa ?? item.percentage ?? item.grade ?? '';
            const label=item.cgpa?'CGPA':item.percentage?'PERCENTAGE':'ACADEMIC SCORE';
            const delay=i*.16;
            return <article className="iv-eg-card" key={item._id||current*2+i}>
              <motion.div className="iv-eg-photo" initial={reduced?false:{clipPath:'inset(0 50% 0 50%)'}} animate={{clipPath:'inset(0 0% 0 0%)'}} transition={{duration:reduced?0:1.15,delay:reduced?0:delay,ease:[.16,1,.3,1]}}><AcademicVisual item={item}/></motion.div>
              <motion.div className="iv-eg-details" {...reveal(.25+delay)}>
                <div className="iv-eg-meta"><span>{String(current*2+i+1).padStart(2,'0')} / ACADEMIC MILESTONE</span><span>{[item.startYear||item.startDate,item.endYear||item.endDate].filter(Boolean).join(' — ')}</span></div>
                <h3>{parts?'B.TECH.':degree}</h3><p className="iv-eg-field">{field}</p><p>{item.college||item.institution||item.school}</p>
                {grade!=='' && <div className="iv-eg-score"><strong>{grade}{item.percentage&&!String(grade).includes('%')?'%':''}</strong><small>{label}</small></div>}
              </motion.div>
            </article>;
          })}
          {!entries.length && <p>No education details added yet.</p>}
        </motion.div>}
      </AnimatePresence>
    </div>
    <footer className="iv-eg-mast iv-eg-footer"><span>{String(entries.length).padStart(2,'0')} ACADEMIC MILESTONES</span>{pages>1&&<div className="iv-eg-controls"><button type="button" disabled={current===0} onClick={()=>setPage(current-1)} aria-label="Previous qualifications">←</button><span>{current+1} / {pages}</span><button type="button" disabled={current===pages-1} onClick={()=>setPage(current+1)} aria-label="Next qualifications">→</button></div>}<button type="button" onClick={next}>NEXT — CERTIFICATIONS →</button></footer>
  </div>;
}

function IvoryContact({ data, name, role, active, demo, restart }) {
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const email = clean(data.email) || (demo ? "alex@example.com" : "");
  const phone = clean(data.phone);
  const socialNames = { github: "GitHub", linkedin: "LinkedIn", instagram: "Instagram", website: "Website", twitter: "X", facebook: "Facebook", youtube: "YouTube" };
  const links = Object.keys(socialNames).filter(key => safeUrl(data[key]));
  function magnet(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mag-x", `${Math.max(-9, Math.min(9, (event.clientX - rect.left - rect.width / 2) * .16))}px`);
    el.style.setProperty("--mag-y", `${Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * .22))}px`);
  }
  function resetMagnet(event) {
    event.currentTarget.style.setProperty("--mag-x", "0px");
    event.currentTarget.style.setProperty("--mag-y", "0px");
  }
  const magnetic = { onPointerMove: magnet, onPointerLeave: resetMagnet, onBlur: resetMagnet };
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setCopied(false); setCopyError(false); }, 2500);
  }
  const enter = { initial: { opacity: 0, y: reduced ? 0 : 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduced ? 0 : .65 } };
  return <div className={`iv-finale ${active ? "iv-finale-active" : ""}`}>
    <div className="iv-finale-marquee" aria-hidden="true"><span>{name} — {name} — {name} — {name} — </span></div>
    <header className="iv-finale-mast"><span>08 / CONTACT</span><span>IVORY STUDIO — THE FINAL CHAPTER</span></header>
    <div className="iv-finale-main">
      <motion.div key={active ? "open" : "closed"} className="iv-finale-copy" {...enter}>
        <span className="iv-finale-kicker">THE NEXT CHAPTER STARTS HERE</span>
        <h2>LET’S MAKE<br/>SOMETHING<br/><em>MATTER.</em></h2>
        <p>Have an idea, an opportunity, or something worth creating? Let’s start a conversation.</p>
        {email && <div className="iv-finale-actions"><a className="iv-finale-cta" {...magnetic} href={`mailto:${email}`}>SAY HELLO <span>↗</span></a><button type="button" onClick={copyEmail} {...magnetic}>{copied ? "COPIED ✓" : "COPY EMAIL"}</button></div>}
        {email && <div className="iv-finale-email">{email}</div>}
        <span role="status" className="iv-finale-status">{copyError ? "Copy unavailable. Select the email address manually." : copied ? "Email copied to clipboard." : ""}</span>
        {phone && <a className="iv-finale-phone" href={`tel:${phone.replace(/[^+0-9]/g, "")}`}>{phone}</a>}
        {!email && !phone && !links.length && <p>Contact details have not been provided.</p>}
      </motion.div>
      <div className="iv-finale-visual">
        <div className="iv-finale-portal" aria-hidden="true"><div className="iv-finale-halo"/><div className="iv-finale-orbit"/><div className="iv-finale-orbit iv-finale-orbit-two"/><div className="iv-finale-orbit iv-finale-orbit-three"/><div className="iv-finale-core"><span>↗</span></div><span className="iv-finale-coordinate">08 / ∞</span></div>
        <div className="iv-finale-signature"><strong>{name}</strong><span>{role}</span></div>
      </div>
    </div>
    <footer className="iv-finale-footer"><div className="iv-finale-social">{links.map(key => <External key={key} href={data[key]}>{socialNames[key]} <span aria-hidden="true">↗</span></External>)}</div><button type="button" onClick={restart} {...magnetic}>BACK TO HOME ↑</button></footer>
  </div>;
}

function IvoryOpening({ name, reduced, visible, onClose }) {
  useEffect(() => {
    if (!visible) return;
    if (reduced) { onClose(); return; }
    const timer = window.setTimeout(onClose, 1650);
    return () => window.clearTimeout(timer);
  }, [visible, reduced, onClose]);
  return <AnimatePresence>{visible && !reduced && <motion.div
    className="iv-signature-opening"
    style={{position:"fixed",inset:0,zIndex:2147483000,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"24px",background:"#e8e3d7",color:"#171714",overflow:"hidden",padding:"6vw",textAlign:"center"}}
    initial={{y:0}} exit={{y:"-100%"}} transition={{duration:.65,ease:[.76,0,.24,1]}}>
    <motion.span initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.35}} style={{fontSize:12,letterSpacing:".22em"}}>IVORY STUDIO — SIGNATURE EDITION</motion.span>
    <div className="iv-opening-mask" style={{overflow:"hidden",width:"100%"}}><motion.h2 initial={{y:"110%"}} animate={{y:0}} transition={{delay:.35,duration:.7,ease:[.22,1,.36,1]}} style={{fontSize:"clamp(32px,7vw,110px)",lineHeight:1.05,margin:0,textTransform:"uppercase"}}>{name}</motion.h2></div>
    <motion.div className="iv-opening-line" style={{width:"min(420px,70vw)",height:2,background:"currentColor"}} initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.4}} />
    <button type="button" onClick={onClose} style={{position:"absolute",bottom:32,right:32,color:"inherit",background:"transparent",border:"1px solid currentColor",padding:"10px 16px",cursor:"pointer"}}>SKIP INTRO →</button>
  </motion.div>}</AnimatePresence>;
}

export default function IvoryStudio({
  portfolio = {},
  demo = false,
}) {
  const data = demo
    ? {
        ...sample,
        title: portfolio?.title || sample.title,
      }
    : portfolio || {};

  const name =
    capitalize(data.fullName) || "Your Name";

  const role =
    capitalize(data.title) ||
    "Your Professional Title";

  const about =
    clean(data.about) ||
    clean(data.aboutMe) ||
    clean(data.bio) ||
    clean(data.summary);

  const words = name.split(/\s+/);

  const initials = words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const displayName = name.toUpperCase();

  const photo = clean(data.profileImage);

  const reduced = useReducedMotion();

  const [opening, setOpening] = useState(true);
  const closeOpening = useCallback(() => setOpening(false), []);
  const homeReady = !opening || reduced;

  const [failedImage, setFailedImage] =
    useState("");

  const [menuOpen, setMenuOpen] =
    useState(false);

  const hasPhoto =
    Boolean(photo) && failedImage !== photo;

  const uid = useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );

  const id = (section) =>
    `iv-${uid}-${section.toLowerCase()}`;

  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const wheelTime = useRef(0);
  const coverProgress = useMotionValue(0);
  const coverShift = useTransform(coverProgress, [0, 1], [0, -100]);
  const portraitShift = useTransform(coverProgress, [0, 1], [0, 65]);
  const goTo = useCallback((index) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(sections.length - 1, index));
    wheelTime.current = performance.now();
    track.scrollTo({ left: next * track.clientWidth, behavior: reduced ? "instant" : "smooth" });
    setMenuOpen(false);
  }, [reduced]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      coverProgress.set(Math.min(1, Math.max(0, track.scrollLeft / Math.max(1, track.clientWidth))));
      const index = Math.max(0, Math.min(sections.length - 1,
        Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
      activeRef.current = index;
      setActive(index);
    };
    const wheel = (event) => {
      
      const gallery = event.target.closest(".iv-agency-gallery");
      if (gallery && !event.ctrlKey && !event.metaKey && gallery.scrollWidth > gallery.clientWidth + 2) {
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if ((delta > 0 && gallery.scrollLeft + gallery.clientWidth < gallery.scrollWidth - 2) || (delta < 0 && gallery.scrollLeft > 2)) { event.preventDefault(); gallery.scrollLeft += delta; return; }
      }
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const panel = event.target.closest(".iv-chapter");
      const down = event.deltaY > 0;
      const inner = event.target.closest(".iv-exp-list, .iv-exp-article");
      if (inner && inner.scrollHeight > inner.clientHeight + 2 &&
          (down ? inner.scrollTop + inner.clientHeight < inner.scrollHeight - 2 : inner.scrollTop > 2)) return;
      if (panel && panel.scrollHeight > panel.clientHeight + 2 &&
          (down ? panel.scrollTop + panel.clientHeight < panel.scrollHeight - 2 : panel.scrollTop > 2)) return;
      event.preventDefault();
      if (Math.abs(event.deltaY) < 3 || performance.now() - wheelTime.current < 650) return;
      goTo(activeRef.current + (down ? 1 : -1));
    };
    const resize = () => track.scrollTo({ left: activeRef.current * track.clientWidth, behavior: "instant" });
    track.addEventListener("scroll", sync, { passive: true });
    track.addEventListener("wheel", wheel, { passive: false });
    const observer = new ResizeObserver(resize);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", sync);
      track.removeEventListener("wheel", wheel);
      observer.disconnect();
    };
  }, [goTo, coverProgress]);

  const navigate = (event, label) => {
    event.preventDefault();
    goTo(sections.indexOf(label));
  };

  const handleKeys = (event) => {
    if (event.target.closest(".iv-agency-gallery, .iv-career-detail, .iv-work-detail")) return;
    if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      goTo(event.key === "Home" ? 0 : event.key === "End" ? 7 : activeRef.current + (event.key === "ArrowRight" ? 1 : -1));
    }
  };

  /* =========================================
     MOUSE PARALLAX
  ========================================= */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 65,
    damping: 24,
  });

  const y = useSpring(mouseY, {
    stiffness: 65,
    damping: 24,
  });

  const handlePointerMove = (event) => {
    if (
      reduced ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    mouseX.set(
      (event.clientX -
        rect.left -
        rect.width / 2) *
        0.012
    );

    mouseY.set(
      (event.clientY -
        rect.top -
        rect.height / 2) *
        0.012
    );
  };

  const resetPointer = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  /* =========================================
     ANIMATION SETTINGS
  ========================================= */

  const ease = [0.22, 1, 0.36, 1];

  const reveal = (delay = 0) => ({
    initial: reduced
      ? false
      : {
          opacity: 0,
          y: 25,
        },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reduced ? 0 : 1,
      delay: reduced ? 0 : delay,
      ease,
    },
  });

  /* =========================================
     REUSABLE SECTION
  ========================================= */

  const renderSection = (
    label,
    heading,
    children
  ) => (
    <section
      id={id(label)}
      className="iv-section iv-chapter"
    >
      <motion.div
        initial={
          reduced
            ? false
            : {
                opacity: 0,
                y: 30,
              }
        }
        animate={reduced || active === sections.indexOf(label) ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        transition={{
          duration: reduced ? 0 : 0.8,
          ease,
        }}
      >
        <div className="iv-kicker">
          {String(
            sections.indexOf(label) + 1
          ).padStart(2, "0")}

          <span> / {label}</span>
        </div>

        <h2>{heading}</h2>

        {children}
      </motion.div>
    </section>
  );

  const renderEntries = (items, render) => {
    if (!items.length) {
      return (
        <p className="iv-muted">
          No entries added yet.
        </p>
      );
    }

    return (
      <div className="iv-entries">
        {items.map((item, index) => (
          <article key={index}>
            <span className="iv-index">
              {String(index + 1).padStart(
                2,
                "0"
              )}
            </span>

            <div>{render(item)}</div>
          </article>
        ))}
      </div>
    );
  };

  /* =========================================
     PORTFOLIO
  ========================================= */

  return (
    <div className="iv-root iv-horizontal" onKeyDown={handleKeys}>
      <IvoryOpening name={name} reduced={reduced} visible={opening} onClose={closeOpening} />

      {/* ================= NAVIGATION ================= */}

      <motion.header
        className="iv-nav"
        initial={false}
      >
        <a
          href={`#${id("Home")}`}
          className="iv-brand"
          onClick={(event) => navigate(event, "Home")}
        >
          <span className="iv-brand-dot" />
          IVORY STUDIO
        </a>

        <button
          type="button"
          className="iv-menu"
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>

        <nav
          className={menuOpen ? "iv-open" : ""}
          aria-label="Portfolio navigation"
        >
          {sections.map((section) => (
            <a
              key={section}
              href={`#${id(section)}`}
              aria-current={sections[active] === section ? "page" : undefined}
              onClick={(event) => navigate(event, section)}
            >
              {section}
            </a>
          ))}
        </nav>
      </motion.header>
      <div className="iv-track" ref={trackRef} tabIndex={0} aria-label="Horizontal portfolio chapters">

      {/* ================= HOME ================= */}

      <section
        id={id("Home")}
        className={`iv-home iv-chapter ${active === 0 ? "is-home-active" : ""}`}
      >
        <div
          
          className="iv-cover"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >

          <div className="iv-cover-masthead"><span>THE PERSONAL EDITION</span><span>CHAPTER 01 — 08</span></div>

          {/* Giant background name */}

          <motion.h1
            className="iv-hero-name"
            style={reduced ? {} : { x: coverShift }}
            initial={
              reduced
                ? false
                : {
                    clipPath:
                      "inset(100% 0 0 0)",
                    opacity: 0,
                  }
            }
            animate={homeReady ? {clipPath:"inset(0% 0 0 0)",opacity:1} : {clipPath:"inset(100% 0 0 0)",opacity:0}}
            transition={{
              duration: reduced ? 0 : 1.8,
              delay: reduced ? 0 : 0.15,
              ease,
            }}
          >
            <svg
              className="iv-name-svg"
              viewBox="0 0 1200 420"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <text
                x="10"
                y="385"
                textLength="1180"
                lengthAdjust="spacingAndGlyphs"
              >
                {displayName}
              </text>
            </svg>

            <span className="iv-sr-only">
              {name}
            </span>
          </motion.h1>

          {/* Profile photograph */}

          <motion.div
            className="iv-portrait"
            style={reduced ? {} : { x: portraitShift }}
            initial={
              reduced
                ? false
                : {
                    opacity: 0,
                    y: 32,
                    clipPath:
                      "inset(100% 0 0 0)",
                  }
            }
            animate={homeReady ? {opacity:1,y:0,clipPath:"inset(0% 0 0 0)"} : {opacity:0,y:32,clipPath:"inset(100% 0 0 0)"}}
            transition={{
              duration: reduced ? 0 : 1.9,
              delay: reduced ? 0 : 0.45,
              ease,
            }}
          >
            {hasPhoto ? (
              <motion.img
                src={photo}
                alt={name}
                style={
                  reduced ? {} : { x, y }
                }
                onError={() =>
                  setFailedImage(photo)
                }
              />
            ) : (
              <div className="iv-monogram">
                <span className="iv-monogram-label">
                  THE PERSONAL EDITION
                </span>

                <motion.span
                  className="iv-initials"
                  style={
                    reduced ? {} : { x, y }
                  }
                  aria-hidden="true"
                >
                  {initials}
                </motion.span>

                <span className="iv-monogram-bottom">
                  IVORY STUDIO / 01
                </span>
              </div>
            )}
          </motion.div>

          {/* Bottom left professional title */}

          <motion.div
            className="iv-role"
            {...reveal(0.85)} animate={homeReady ? {opacity:1,y:0} : {opacity:0,y:25}} transition={{duration: reduced ? 0 : 1.6, delay: reduced ? 0 : 0.85, ease}}
          >
            <span className="iv-small-label">
              01 / THE INTRODUCTION
            </span>

            <h2>{role}</h2>

            <span className="iv-role-line" />
          </motion.div>

          {/* Bottom right details */}

          <motion.div
            className="iv-edition"
            {...reveal(1.1)} animate={homeReady ? {opacity:1,y:0} : {opacity:0,y:25}} transition={{duration: reduced ? 0 : 1.6, delay: reduced ? 0 : 1.1, ease}}
          >
            <span className="iv-small-label">
              THE STORY CONTINUES
            </span>

            <span className="iv-edition-number">
              EDITION 01
            </span>

            <a href={`#${id("About")}`} onClick={(event) => navigate(event, "About")}>
              NEXT CHAPTER

              <span className="iv-arrow">
                →
              </span>
            </a>
          </motion.div>
        </div>

        {/* Editorial footer */}

        <motion.div
          
          className="iv-cover-footer"
          initial={false}
        >
          <span>INDEPENDENT PROFILE</span>

          <a href={`#${id("Projects")}`} onClick={(event) => navigate(event, "Projects")}>
            SELECTED WORKS ↗
          </a>

          <span>IVORY STUDIO — VOL. 01</span>
        </motion.div>
      </section>

      {/* ================= ABOUT ================= */}

      <section id={id("About")} className="iv-chapter iv-about-spread">
        <MagazineAbout active={active === 1} name={name} role={role} about={about} objective={clean(data.objective)} reduced={reduced} next={() => goTo(sections.indexOf("Experience"))}/>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section id={id("Experience")} className="iv-chapter iv-experience-spread">
        <IvoryExperience experiences={arr(data.experiences)} active={active === 2} next={() => goTo(sections.indexOf("Skills"))} />
      </section>

      {/* ================= SKILLS ================= */}

      <section id={id("Skills")} className="iv-chapter iv-toolkit-spread">
        <IvoryToolkit skills={data.skills} active={active === 3} next={() => goTo(sections.indexOf("Projects"))} />
      </section>

      {/* ================= PROJECTS ================= */}

      <section id={id("Projects")} className="iv-chapter iv-works-spread">
        <IvoryWorks projects={data.projects} active={active === 4} next={() => goTo(5)} />
      </section>

      {/* ================= EDUCATION ================= */}

      <section id={id("Education")} className="iv-chapter iv-academic-spread">
        <IvoryEducation education={data.education} active={active === 5} next={() => goTo(6)} />
      </section>

      {/* ================= CERTIFICATIONS ================= */}

      <section id={id("Certifications")} className="iv-chapter iv-achievement-spread">
        <IvoryAchievements certificates={data.certificates} active={active === 6} next={()=>goTo(7)}/>
      </section>

      {/* ================= CONTACT ================= */}

      <section id={id("Contact")} className="iv-chapter iv-finale-spread">
        <IvoryContact data={data} name={name} role={role} active={active === 7} demo={demo} restart={() => goTo(0)} />
      </section>

      </div>
      {/* ================= FOOTER ================= */}

      <footer className="iv-reader">
        <div className="iv-reader-label"><strong>{String(active + 1).padStart(2, "0")} / 08</strong><span>{sections[active]}</span></div>
        <div className="iv-progress" aria-label="Chapter navigation">
          {sections.map((section, index) => <button key={section} type="button" aria-label={`Go to ${section}`} aria-current={active === index ? "step" : undefined} onClick={() => goTo(index)} className={index <= active ? "iv-filled" : ""} />)}
        </div>
        <div className="iv-reader-controls">
          <button type="button" aria-label="Previous chapter" disabled={active === 0} onClick={() => goTo(active - 1)}>←</button>
          <button type="button" aria-label="Next chapter" disabled={active === 7} onClick={() => goTo(active + 1)}>→</button>
        </div>
      </footer>
    </div>
  );
}