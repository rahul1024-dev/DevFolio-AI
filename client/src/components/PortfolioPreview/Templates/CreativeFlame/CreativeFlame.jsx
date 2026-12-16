import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion, useMotionValue, useSpring, useInView } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaJava, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaLinkedin, FaInstagram, FaDocker, FaAws, FaDatabase, FaCode, FaEnvelope, FaArrowDown, FaArrowUpRightFromSquare, FaBriefcase, FaGraduationCap, FaCertificate, FaPhone } from "react-icons/fa6";
import { SiMongodb, SiExpress, SiTypescript, SiNextdotjs, SiTailwindcss, SiMysql, SiPostgresql, SiFigma, SiVite, SiPostman } from "react-icons/si";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./CreativeFlame.css";
const smoothEase = [0.22, 1, 0.36, 1];

const sections = [["home","Home"],["about","About"],["experience","Experience"],["skills","Skills"],["work","Projects"],["education","Education"],["certifications","Certifications"],["contact","Contact"]];
const icons = { react:[FaReact,"#61dafb"], reactjs:[FaReact,"#61dafb"], nodejs:[FaNodeJs,"#83cd29"], javascript:[FaJs,"#f7df1e"], js:[FaJs,"#f7df1e"], python:[FaPython,"#3776ab"], java:[FaJava,"#f89820"], html:[FaHtml5,"#e34f26"], html5:[FaHtml5,"#e34f26"], css:[FaCss3Alt,"#1572b6"], css3:[FaCss3Alt,"#1572b6"], mongodb:[SiMongodb,"#47a248"], express:[SiExpress,"#fff"], expressjs:[SiExpress,"#fff"], typescript:[SiTypescript,"#3178c6"], nextjs:[SiNextdotjs,"#fff"], tailwindcss:[SiTailwindcss,"#38bdf8"], mysql:[SiMysql,"#4479a1"], postgresql:[SiPostgresql,"#4169e1"], sql:[FaDatabase,"#60a5fa"], git:[FaGitAlt,"#f05032"], github:[FaGithub,"#fff"], docker:[FaDocker,"#2496ed"], aws:[FaAws,"#ff9900"], figma:[SiFigma,"#f24e1e"], vite:[SiVite,"#a855f7"], postman:[SiPostman,"#ff6c37"] };
const keyOf = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const technology = s => icons[keyOf(s)] || [FaCode,"#ff7945"];
const list = v => Array.isArray(v) ? v.filter(Boolean) : [];
function skillsOf(v) {
  const collect = x => Array.isArray(x) ? x.flatMap(collect) : typeof x === "string" ? x.split(/[,;\n]+/) : x && typeof x === "object" ? (typeof x.name === "string" ? [x.name] : Object.values(x).flatMap(collect)) : [];
  return [...new Map(collect(v).map(s=>s.trim()).filter(Boolean).map(s=>[keyOf(s),s])).values()];
}
function safeLink(v) {
  if(typeof v !== "string" || !v.trim()) return "";
  try { const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v.trim()) ? v.trim() : `https://${v.trim()}`); return ["http:","https:"].includes(u.protocol) ? u.href : ""; } catch { return ""; }
}
function External({url,children}) { const href=safeLink(url); return href ? <a className="cf-project-link" href={href} target="_blank" rel="noopener noreferrer">{children} <FaArrowUpRightFromSquare/></a> : null; }
const sample = {fullName:"Alex Morgan",title:"Full Stack Developer",about:"I build thoughtful digital products with accessible interfaces and reliable engineering.",objective:"Create useful software and keep learning.",skills:{frontend:["React.js","JavaScript","HTML","CSS"],backend:["Node.js","Python"],database:["MongoDB"],tools:["Git"]},experiences:[{jobTitle:"Software Developer Intern",company:"Example Studio",startDate:"2025-01",endDate:"2025-06",description:"Built reusable interfaces and collaborated on API integrations."}],projects:[{title:"Workspace",description:"A sample productivity dashboard with a modular interface.",tech:"React.js, Node.js"},{title:"Data Explorer",description:"A sample interface for exploring structured data.",tech:"Python, MongoDB"}],education:[{degree:"B.Tech — Computer Science",college:"Example University",startYear:"2022",endYear:"2026",cgpa:"8.5"}],certificates:[{name:"Web Development",issuer:"Example Learning Academy",date:"2025"}]};
function Orbit({skills,reduced}) {
  const visible=skills.slice(0,8);
  const orbitRef=useRef(null);
  const inView=useInView(orbitRef);
  return <div ref={orbitRef} className={`cf-orbit cf-reactor ${inView ? "" : "cf-motion-paused"}`}>
    <div className="cf-orbit-glow"/><div className="cf-orbit-grid"/>
    <div className="cf-reactor-trails" aria-hidden="true">{[0,1,2].map(i=><div key={i} style={{"--trail":i}}/>)}</div>
    {["one","two","three","four"].map(n=><div key={n} className={`cf-orbit-ring cf-ring-${n}`}/>)}
    <div className="cf-reactor-embers" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:`${8+(i*37)%84}%`,"--drift":`${(i%7-3)*12}px`,animationDelay:`-${i*.43}s`,animationDuration:`${5+i%5}s`}}/>)}</div>
    <div className="cf-orbit-core"><div className="cf-reactor-shell" aria-hidden="true"/><div className="cf-core-inner"><FaCode/><span>TECH STACK</span></div></div>
    <div className="cf-reactor-wheel">{visible.map((s,i)=>{const [Icon,color]=technology(s);const a=i/visible.length*Math.PI*2-Math.PI/2;return <div key={s} className="cf-tech-position" style={{left:`${50+Math.cos(a)*38}%`,top:`${50+Math.sin(a)*38}%`,"--tech-color":color}}><div className="cf-reactor-upright"><motion.div className="cf-tech-node" initial={reduced?false:{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.7,delay:reduced?0:i*.07,ease:smoothEase}} whileHover={reduced?{}:{scale:1.12}}><div className="cf-tech-icon"><Icon/></div><span className="cf-tech-name">{s}</span></motion.div></div></div>})}</div>
    <div className="cf-orbit-caption"><span className="cf-status-dot"/>{skills.length} TECHNOLOGIES</div>
  </div>;
}
function Section({id,number,label,title,accent,children}) {
  const reduced=useReducedMotion();
  return <section id={`cf-${id}`} className={`cf-section cf-${id}-section`}><motion.div className="cf-section-inner" initial={reduced?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:reduced?0:.8,ease:smoothEase}}><small>{number} / {label}</small><h2>{title} <em>{accent}</em></h2>{children}</motion.div></section>;
}
function Empty({children}) {return <p className="cf-empty">{children}</p>}
function careerDate(value) {
  const text = String(value || "").trim();
  const match = /^(\d{4})-(0[1-9]|1[0-2])(?:-\d{2})?$/.exec(text);
  return match ? `${new Date(Number(match[1]), Number(match[2])-1, 1).toLocaleString("en", {month:"short"})} ${match[1]}` : text;
}

function CareerEntry({entry, index, reduced}) {
  const [expanded, setExpanded] = useState(false);
  const start = careerDate(entry.startDate);
  const end = careerDate(entry.endDate);
  const year = String(entry.startDate || entry.endDate || "").match(/\d{4}/)?.[0];
  const description = Array.isArray(entry.description) ? entry.description.join("\n") : String(entry.description || "");
  const long = description.length > 220 || description.split("\n").length > 3;
  const chapter = String(index + 1).padStart(2, "0");
  return (
    <motion.article className="cf-career-entry" initial={reduced ? false : {opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:reduced?0:.65,ease:smoothEase,delay:reduced?0:Math.min(index*.08,.3)}}>
      <div className="cf-career-date">
        <span className="cf-career-kicker">CHAPTER / {chapter}</span>
        <strong>{year || chapter}</strong>
        <span>{[start,end].filter(Boolean).join(" — ") || "Professional experience"}</span>
      </div>
      <div className="cf-career-marker" aria-hidden="true"><span><FaBriefcase /></span></div>
      <div className="cf-career-card" onPointerMove={event => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--career-x", `${event.clientX-rect.left}px`);
        event.currentTarget.style.setProperty("--career-y", `${event.clientY-rect.top}px`);
      }}>
        <div className="cf-career-marquee" aria-hidden="true"><div className="cf-career-marquee-track">{[0,1].map(group => <div key={group}>{[0,1,2].map(i => <span key={i}>{entry.company || "CAREER JOURNEY"} <i/></span>)}</div>)}</div></div>
        <div className="cf-career-top"><span className="cf-career-kicker">{entry.company || "PROFESSIONAL EXPERIENCE"}</span><span className="cf-career-index">/{chapter}</span></div>
        <h3>{entry.jobTitle || entry.role || "Role"}</h3>
        {entry.location && <span className="cf-career-location">{entry.location}</span>}
        {description && <div className="cf-career-contribution">
          <span className="cf-career-kicker">MY CONTRIBUTION</span>
          <p>{long && !expanded ? description.slice(0,220).trimEnd()+"…" : description}</p>
          {long && <button type="button" className="cf-career-expand" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded ? "Show less −" : "Read more +"}</button>}
        </div>}
      </div>
    </motion.article>
  );
}

function SkillDashboard({ groups, skills, reduced }) {
  const [filter, setFilter] = useState(null);
  const [position, setPosition] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const galleryRef = useRef(null);
  const inView = useInView(galleryRef, { amount: 0.25 });
  const selected = groups.some(([label]) => label === filter) ? filter : null;
  const visible = selected === null ? skills : groups.find(([label]) => label === selected)[1];
  const count = visible.length;
  const current = count ? ((position % count) + count) % count : 0;
  const labelOf = label => label.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ");
  const move = delta => setPosition(current + delta);
  useEffect(() => {
    if (reduced || paused || hovered || focused || !inView || count < 2) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) setPosition(p => (p + 1) % count);
      else setPosition(p => p + count);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [reduced, paused, hovered, focused, inView, count, position, selected]);
  if (!count) return <Empty>Technical skills will appear here.</Empty>;
  const offsets = Array.from({length: Math.min(7, count)}, (_, i) => i - Math.floor((Math.min(7, count)-1)/2));
  return <div className="cf-curved-skills" ref={galleryRef}
    onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
    <p className="cf-gallery-intro">Explore the technologies behind my work.</p>
    <div className="cf-toolkit-filters" role="group" aria-label="Filter skill categories">
      <button type="button" aria-pressed={selected === null} onClick={() => {setFilter(null);setPosition(0);}}>All</button>
      {groups.map(([label]) => <button type="button" key={label} aria-pressed={selected === label} onClick={() => {setFilter(label);setPosition(0);}}>{labelOf(label)}</button>)}
    </div>
    <div className="cf-gallery-stage" role="group" aria-label="Technology carousel" onKeyDown={e => {if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){e.preventDefault();move(e.key === 'ArrowLeft' ? -1 : 1);}}}>
      {offsets.map(offset => {
        const index = (current + offset + count) % count;
        const skill = visible[index];
        const [Icon,color] = technology(skill);
        return <motion.button type="button" key={skill} className="cf-gallery-card" aria-label={`Select ${skill}`} aria-pressed={offset === 0} onClick={() => setPosition(index)} style={{'--skill-color':color,'--offset':offset,'--distance':Math.abs(offset)}} initial={reduced?false:{opacity:0}} animate={{opacity:1}} transition={{duration:reduced?0:.65}}>
          <span className="cf-gallery-index">{String(index+1).padStart(2,'0')} / STACK</span>
          <Icon aria-hidden="true" className="cf-gallery-icon"/>
          <strong>{skill}</strong>
        </motion.button>;
      })}
    </div>
    <div className="cf-gallery-controls">
      <button type="button" aria-label="Previous technology" onClick={() => move(-1)} disabled={count < 2}>←</button>
      <div aria-live={paused || hovered || focused || reduced ? "polite" : "off"}><strong>{visible[current]}</strong><span>{String(current+1).padStart(2,'0')} / {String(count).padStart(2,'0')} TECHNOLOGIES</span></div>
      <button type="button" aria-label="Next technology" onClick={() => move(1)} disabled={count < 2}>→</button>
    </div>
    {!reduced && count > 1 && <button type="button" className="cf-gallery-autoplay" aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? "▶ Resume motion" : "Ⅱ Pause motion"}</button>}
  </div>;
}

function ProjectShowcase({ projects, reduced }) {
  const [selected, setSelected] = useState(0);
  const index = Math.min(selected, Math.max(0, projects.length - 1));
  const project = projects[index];
  if (!project) return <Empty>Selected projects will appear here.</Empty>;
  const tech = skillsOf(project.tech || project.technologies);
  const image = project.image || project.projectImage;
  const move = direction => setSelected((index + direction + projects.length) % projects.length);
  return <div className="cf-exhibition">
    <div className="cf-exhibition-bar">
      <span>THE WORK / {String(projects.length).padStart(2, "0")} PROJECTS</span>
      <div className="cf-exhibition-controls">
        <button type="button" aria-label="Previous project" disabled={projects.length < 2} onClick={() => move(-1)}>←</button>
        <span aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <button type="button" aria-label="Next project" disabled={projects.length < 2} onClick={() => move(1)}>→</button>
      </div>
    </div>
    <motion.article key={index} className="cf-exhibition-stage" initial={reduced ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.55,ease:smoothEase}}>
      <div className="cf-exhibition-art cf-volcanic-stage" onPointerMove={e=>{if(reduced || e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--tilt-x",`${(0.5-(e.clientY-r.top)/r.height)*12}deg`);e.currentTarget.style.setProperty("--tilt-y",`${((e.clientX-r.left)/r.width-0.5)*18}deg`);}} onPointerLeave={e=>{e.currentTarget.style.setProperty("--tilt-x","0deg");e.currentTarget.style.setProperty("--tilt-y","0deg");}}>
        <div className="cf-volcanic-title" aria-hidden="true"><span>{project.title} / {project.title} / </span><span>{project.title} / {project.title} / </span></div>
        <div className="cf-volcanic-ground" aria-hidden="true"/>
        <div className="cf-volcanic-debris" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} className={i%3===0?"cf-volcanic-rock":"cf-volcanic-ember"} style={{"--px":`${(i*37+7)%97}%`,"--py":`${(i*23+9)%85}%`,"--sz":`${i%3===0?12+i%5*5:2+i%4}px`,"--delay":`${-i*.73}s`,"--speed":`${5+i%6}s`}}/>)}</div>
        <div className="cf-laptop-float"><div className="cf-laptop-tilt">
        <div className="cf-exhibition-window"><div className="cf-exhibition-windowbar"><i/><i/><i/><span>PROJECT / {String(index+1).padStart(2,"0")}</span></div>
          {image ? <img src={image} alt={project.title || "Project preview"} loading="lazy"/> : <div className="cf-exhibition-placeholder"><FaCode/><strong>{project.title || "Untitled project"}</strong><span>PROJECT PREVIEW</span></div>}
        </div>
          <div className="cf-laptop-deck" aria-hidden="true"><div className="cf-laptop-keys"/><div className="cf-laptop-trackpad"/></div><div className="cf-laptop-lip" aria-hidden="true"/>
        </div></div>
      </div>
      <div className="cf-exhibition-copy">
        <span className="cf-exhibition-kicker">SELECTED WORK / {String(index+1).padStart(2,"0")}</span>
        <h3>{project.title || "Untitled project"}</h3>
        {project.description && <p>{project.description}</p>}
        <div className="cf-exhibition-tags">{tech.map(skill=>{const [Icon,color]=technology(skill);return <span key={skill}><Icon style={{color}}/>{skill}</span>})}</div>
        <div className="cf-exhibition-links"><External url={project.github || project.githubLink}>GitHub</External><External url={project.live || project.liveLink || project.link}>Live demo</External></div>
      </div>
    </motion.article>
    {projects.length > 1 && <div className="cf-exhibition-index" aria-label="Select project">{projects.map((p,i)=><button type="button" key={p._id||i} aria-pressed={index===i} onClick={()=>setSelected(i)}><span>{String(i+1).padStart(2,"0")}</span>{p.title||"Untitled project"}</button>)}</div>}
  </div>;
}

function ContactShowcase({data, name, role, socials, demo}) {
  const [status, setStatus] = useState("");
  const email = String(data.email || (demo ? "alex@example.com" : "")).trim();
  const phone = String(data.phone || "").trim();
  const links = [...socials, ...[["Website", FaCode, data.website], ["X / Twitter", FaCode, data.twitter], ["LeetCode", FaCode, data.leetcode], ["HackerRank", FaCode, data.hackerrank], ["CodeChef", FaCode, data.codechef], ["Codeforces", FaCode, data.codeforces]].filter(([, ,url]) => safeLink(url))];
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setStatus("Email copied!"); }
    catch { setStatus("Unable to copy. Select the email address manually."); }
  }
  return <div className="cf-contact-showcase cf-inferno">
    <div className="cf-inferno-art" aria-hidden="true">
      <div className="cf-inferno-marquee"><span>LET’S CONNECT — LET’S CONNECT — </span><span>LET’S CONNECT — LET’S CONNECT — </span></div>
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" className="cf-inferno-waves">{Array.from({length:9},(_,i)=><path key={i} d={`M -100 ${220+i*9} C 180 ${40+i*12}, 380 ${380-i*8}, 650 ${190+i*5} S 1050 ${20+i*12}, 1300 ${160+i*10}`} style={{animationDelay:`${-i*.65}s`}}/>)}</svg>
      {Array.from({length:24},(_,i)=><i key={i} className="cf-inferno-ember" style={{left:`${(i*37)%100}%`,animationDelay:`-${i*.73}s`,animationDuration:`${5+i%5}s`}}/>)}
    </div>
    <div className="cf-contact-intro"><span className="cf-contact-kicker">THE NEXT CHAPTER / 08</span><h3>Let’s create <em>something.</em></h3><p>Have an opportunity, a project or an idea? Let's connect.</p>{email && <a className="cf-contact-primary" href={`mailto:${email}`}>Start a conversation <FaArrowUpRightFromSquare/></a>}<div className="cf-contact-signature">{name}<span>{role}</span></div></div>
    <div className="cf-contact-channels">
      {email && <div className="cf-contact-channel"><FaEnvelope/><div><small>EMAIL</small><a href={`mailto:${email}`}>{email}</a></div><button type="button" onClick={copyEmail}>Copy</button></div>}
      {phone && <div className="cf-contact-channel"><FaPhone/><div><small>PHONE</small><a href={`tel:${phone}`}>{phone}</a></div></div>}
      <span className="cf-copy-status" role="status">{status}</span>
      {links.length > 0 && <div className="cf-contact-network"><small>FIND ME ONLINE</small><div>{links.map(([label,Icon,url]) => <a key={label} href={safeLink(url)} target="_blank" rel="noopener noreferrer"><Icon/>{label}<FaArrowUpRightFromSquare/></a>)}</div></div>}
      {!email && !phone && !links.length && <Empty>Contact details will appear here.</Empty>}
      {demo && <p className="cf-contact-demo">Fictional sample contact details.</p>}
    </div>
  </div>;
}

function AcademicFlame({entry:e,index,reduced}) {
  const ref=useRef(null);
  const visible=useInView(ref,{amount:.1});
  const ongoing=Boolean(e.startYear&&!e.endYear);
  const year=ongoing?"NOW":String(e.endYear||e.startYear||"—");
  const grade=String(e.cgpa??"").trim();
  const [display,setDisplay]=useState(grade);
  useEffect(()=>{
    const target=Number(grade);
    if(!visible||reduced||!grade||!Number.isFinite(target)){setDisplay(grade);return;}
    let frame; const start=performance.now(); const decimals=(grade.split(".")[1]||"").length;
    const tick=now=>{const t=Math.min(1,(now-start)/900);setDisplay(t===1?grade:(target*(1-Math.pow(1-t,3))).toFixed(Math.min(decimals,8)));if(t<1)frame=requestAnimationFrame(tick);};
    frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
  },[visible,reduced,grade]);
  return <motion.article ref={ref} className={`cf-academic-flame ${visible&&!reduced?"cf-academic-running":""}`} initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduced?0:.65,ease:smoothEase}}>
    <div className="cf-academic-art" aria-hidden="true">
      <div className="cf-academic-marquee">{[0,1].map(n=><div key={n}>{Array.from({length:4},(_,j)=><span key={j}>{year} · </span>)}</div>)}</div>
      <div className="cf-academic-halo"/><div className="cf-academic-ring cf-academic-ring-a"/><div className="cf-academic-ring cf-academic-ring-b"/>
      {Array.from({length:14},(_,j)=><i className="cf-academic-ember" key={j} style={{left:`${8+(j*37)%84}%`,"--delay":`${-j*.41}s`,"--drift":`${(j%5-2)*18}px`}}/>)}
      <div className="cf-academic-cap"><svg viewBox="0 0 160 120"><path d="M35 59V85Q80 115 125 85V59L80 80Z" fill="#74301c" stroke="#ff9c6c" strokeWidth="1.5"/><path d="M5 48L80 13L155 48L80 83Z" fill="#e36a38" stroke="#ffd0a5" strokeWidth="1.5"/><path d="M5 48L80 83L155 48L155 54L80 89L5 54Z" fill="#963b20"/><path d="M80 48L139 58V94" fill="none" stroke="#ffd0a5" strokeWidth="2.5"/><path d="M135 94H143L145 108H133Z" fill="#ffac70"/></svg></div>
      <span className="cf-academic-art-label">CHAPTER / {String(index+1).padStart(2,"0")}</span>
    </div>
    <div className="cf-academic-details"><span className="cf-edu-kicker">{ongoing?"CURRENTLY STUDYING":"ACADEMIC JOURNEY"}</span><h3>{e.degree||"Qualification"}</h3>{(e.college||e.institution)&&<h4>{e.college||e.institution}</h4>}<p>{[e.startYear,e.endYear||(ongoing?"Present":"")].filter(Boolean).join(" — ")}</p>{e.location&&<p>{e.location}</p>}{grade&&<div className="cf-academic-grade"><strong aria-hidden="true">{display}</strong><span aria-label={`Academic grade ${grade}`}>ACADEMIC GRADE</span></div>}</div>
  </motion.article>;
}

function FlameLegends({certificates, reduced}) {
  const [selected,setSelected]=useState(0);
  const index=Math.min(selected,Math.max(0,certificates.length-1));
  const c=certificates[index];
  if(!c) return <Empty>Certifications will appear here.</Empty>;
  const issuer=String(c.issuer||c.organization||"");
  const title=c.name||c.title||"Credential";
  const initials=issuer.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("")||"ID";
  const date=careerDate(c.date||c.issueDate);
  return <div className="cf-legends">
    <div className="cf-legends-count">{String(certificates.length).padStart(2,"0")} / CREDENTIALS</div>
    <motion.article key={index} className="cf-legends-stage" initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.55,ease:smoothEase}}>
      <div className="cf-legends-art" aria-hidden="true">
        <div className="cf-legends-marquee">{[0,1].map(n=><span key={n}>{title} — {title} — </span>)}</div>
        <div className="cf-legends-ring cf-legends-ring-a"/><div className="cf-legends-ring cf-legends-ring-b"/>
        {Array.from({length:12},(_,n)=><i className="cf-legends-ember" key={n} style={{left:`${12+n*7}%`,animationDelay:`-${n*.53}s`}}/>)}
        <div className="cf-legends-medal"><div className="cf-legends-face"><span>ACHIEVEMENT</span><strong>{initials}</strong><span>{date||"CREDENTIAL"}</span></div></div>
      </div>
      <div className="cf-legends-copy"><small>CREDENTIAL / {String(index+1).padStart(2,"0")}</small><h3>{title}</h3>{issuer&&<p>{issuer}</p>}{date&&<p>Issued: {date}</p>}{c.credentialId&&<p>ID: {c.credentialId}</p>}<External url={c.url||c.credentialUrl||c.link}>View credential</External></div>
    </motion.article>
    {certificates.length>1&&<div className="cf-legends-controls" aria-label="Select certification">{certificates.map((item,n)=><button type="button" key={item._id||n} aria-pressed={index===n} onClick={()=>setSelected(n)}>{String(n+1).padStart(2,"0")} / {item.name||item.title||"Credential"}</button>)}</div>}
  </div>;
}

export default function CreativeFlame({portfolio={},demo=false}) {
  const data=demo?{...sample,title:String(portfolio?.title||"").trim()||sample.title}:portfolio||{};
  const reduced=useReducedMotion();
  const [menu,setMenu]=useState(false);
  const rootRef=useRef(null);
  const rawX=useMotionValue(0), rawY=useMotionValue(0);
  const x=useSpring(rawX,{stiffness:65,damping:22,mass:1});
  const y=useSpring(rawY,{stiffness:65,damping:22,mass:1});
  useEffect(()=>{
    if(reduced) return;
    const root=rootRef.current;
    if(!root) return;
    // Use native touch scrolling on mobile devices.
    const isMobile = window.matchMedia(
      "(max-width: 850px), (pointer: coarse)"
    ).matches;
    if (isMobile) return;

    const lenis=new Lenis({duration:1.15,smoothWheel:true,syncTouch:false});
    let frame;
    const tick=t=>{lenis.raf(t);frame=requestAnimationFrame(tick);};
    frame=requestAnimationFrame(tick);
    const click=e=>{
      const a=e.target.closest?.("a[href^=\"#cf-\"]");
      if(!a || e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const hash=a.getAttribute("href");
      const target=document.getElementById(hash.slice(1));
      if(!target || !root.contains(target)) return;
      e.preventDefault();
      const offset=hash==="#cf-home"?0:-(root.querySelector(".cf-nav")?.offsetHeight||72)-8;
      lenis.scrollTo(target,{offset});
      if(location.hash!==hash) history.pushState(null,"",hash);
    };
    root.addEventListener("click",click);
    return ()=>{root.removeEventListener("click",click);cancelAnimationFrame(frame);lenis.destroy();};
  },[reduced]);
  const [active,setActive]=useState("home");
  const capitalize = value => String(value || "").trim().replace(/(^|[\s-])(\p{Ll})/gu, (_, prefix, letter) => prefix + letter.toUpperCase());
  const name=capitalize(data.fullName)||"Your Name";
  const aboutText = [data.about, data.aboutMe, data.bio, data.summary].find(value => typeof value === "string" && value.trim())?.trim() || "";
  const [first,...rest]=name.split(/\s+/);
  const role=capitalize(data.title)||"Your Professional Title";
  const skills=skillsOf(data.skills), experiences=list(data.experiences), projects=list(data.projects), education=list(data.education), certificates=list(data.certificates);
  const groups=data.skills && !Array.isArray(data.skills) && typeof data.skills==="object" ? Object.entries(data.skills).map(([k,v])=>[k,skillsOf(v)]).filter(([,v])=>v.length) : [["Technologies",skills]];
  const socials=[["GitHub",FaGithub,data.github],["LinkedIn",FaLinkedin,data.linkedin],["Instagram",FaInstagram,data.instagram]].filter(([, ,url])=>safeLink(url));
  useEffect(()=>{const update=()=>{let current="home";for(const [id] of sections){const el=document.getElementById(`cf-${id}`);if(el&&el.getBoundingClientRect().top<=140)current=id;}setActive(current);};window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update);},[]);
  const entrance=delay=>({initial:reduced?false:{opacity:0,y:35},animate:{opacity:1,y:0},transition:{duration:reduced?0:.95,ease:smoothEase,delay:reduced?0:delay}});
  return <div ref={rootRef} className="cf-root" id="cf-home">
    <header className="cf-nav"><a className="cf-logo" href="#cf-home">{name}<span>.</span></a><button type="button" className="cf-menu" aria-expanded={menu} aria-controls="cf-navigation" onClick={()=>setMenu(v=>!v)}>{menu?"Close":"Menu"}</button><nav id="cf-navigation" className={menu?"cf-open":""}>{sections.map(([id,label])=><a key={id} href={`#cf-${id}`} aria-current={active===id?"location":undefined} onClick={()=>{setMenu(false);setActive(id)}}>{label}</a>)}</nav><a className="cf-outline" href="#cf-contact">Let's talk <FaArrowUpRightFromSquare/></a></header>
    <section className="cf-hero" onPointerMove={e=>{if(!reduced&&e.pointerType==="mouse"){const r=e.currentTarget.getBoundingClientRect();rawX.set((e.clientX-r.left-r.width/2)*.035);rawY.set((e.clientY-r.top-r.height/2)*.035)}}} onPointerLeave={()=>{rawX.set(0);rawY.set(0);}}><div className="cf-hero-background"/><div className="cf-hero-noise"/><div className="cf-meta"><span>{demo?"FICTIONAL SAMPLE PREVIEW":"INDEPENDENT PORTFOLIO"}</span><span>01 / INTRODUCTION</span></div><div className="cf-hero-layout"><motion.div className="cf-identity" {...entrance(.1)}><div className="cf-intro-label"><span/>HELLO, I'M</div><h1 className="cf-name cf-fit-name"><span style={{"--name-length":Math.max(1,Array.from(first).length)}}>{first}</span>{rest.length>0&&<span style={{"--name-length":Math.max(1,Array.from(rest.join(" ")).length)}}>{rest.join(" ")}</span>}</h1><div className="cf-name-line"/><p className="cf-identity-caption">Passion. Purpose. Possibilities.</p><a className="cf-cta" href="#cf-work">Explore my work <FaArrowUpRightFromSquare/></a></motion.div><motion.div className="cf-orbit-container" style={reduced?{x:0,y:0}:{x,y}}><Orbit skills={skills} reduced={reduced}/></motion.div><motion.div className="cf-profession" {...entrance(.3)}><span className="cf-profession-label">WHAT I DO</span><h2 className="cf-profession-title">{role}</h2><div className="cf-profession-line"/><p>Explore my skills, selected projects and professional journey.</p><a className="cf-profession-link" href="#cf-about">Discover my story <FaArrowUpRightFromSquare/></a></motion.div></div>{socials.length>0&&<div className="cf-socials">{socials.map(([label,Icon,url])=><a key={label} href={safeLink(url)} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon/></a>)}</div>}<div className="cf-hero-footer"><span className="cf-footer-label">PERSONAL PORTFOLIO</span><a className="cf-scroll" href="#cf-about">SCROLL TO EXPLORE <FaArrowDown/></a><span className="cf-footer-label">CREATIVE FLAME</span></div></section>
    <Section id="about" number="02" label="ABOUT" title="Behind the" accent="work.">
      <div className="cf-about-editorial">
        <div className="cf-about-portrait">
          {!data.profileImage && <div className="cf-portrait-marquee" aria-hidden="true">
            <div className="cf-portrait-marquee-track">
              {[0, 1].map(group => <div className="cf-portrait-marquee-group" key={group}>{[0, 1, 2].map(i => <span key={i}>{role} <b aria-hidden="true">—</b></span>)}</div>)}
            </div>
          </div>}
          {data.profileImage ? (
            <img src={data.profileImage} alt={name} loading="lazy" />
          ) : (
            <div className="cf-about-monogram" aria-hidden="true">
              {name.split(/\s+/).slice(0, 2).map(part => part[0]).join("")}
            </div>
          )}
          <div className="cf-about-portrait-label">
            <span>PERSONAL PROFILE / 02</span>
            <strong>{name}</strong>
            <span>{role}</span>
          </div>
        </div>
        <div className="cf-about-story">
          <small>THE PERSON BEHIND THE PORTFOLIO</small>
          <h3>Meet <em>{name}.</em></h3>
          {aboutText && <p className="cf-about-biography">{aboutText}</p>}
          {data.objective && (
            <div className="cf-about-objective">
              <small>CAREER OBJECTIVE</small>
              <p>{data.objective}</p>
            </div>
          )}
          <a className="cf-about-action" href="#cf-experience">Explore my journey <FaArrowUpRightFromSquare /></a>
        </div>
      </div>
      <div className="cf-about-metrics">
        {[[projects.length,"Projects","work"],[skills.length,"Technologies","skills"],[experiences.length,"Experience entries","experience"],[certificates.length,"Credentials","certifications"]].map(([count,label,target],index) => (
          <motion.a key={target} href={`#cf-${target}`} className="cf-about-metric" initial={reduced ? false : {opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduced?0:.65,ease:smoothEase,delay:reduced?0:index*.08}}>
            <span className="cf-about-metric-index">0{index+1} <FaArrowUpRightFromSquare /></span>
            <strong>{String(count).padStart(2,"0")}</strong>
            <span>{label}</span>
          </motion.a>
        ))}
      </div>
    </Section>
    <Section id="experience" number="03" label="EXPERIENCE" title="Experience that" accent="shapes me.">
      {experiences.length ? <div className="cf-career-showcase">
        {experiences.map((entry,index)=><CareerEntry key={entry._id||index} entry={entry} index={index} reduced={reduced}/>)}
        <div className="cf-career-end"><span/>THE JOURNEY CONTINUES</div>
      </div> : <div className="cf-career-empty"><FaBriefcase/><div><h3>The journey begins.</h3><p>Professional experience will be shared here when available.</p><a href="#cf-work">Explore projects <FaArrowUpRightFromSquare/></a></div></div>}
    </Section>
    <Section id="skills" number="04" label="TECHNOLOGIES" title="My technical" accent="toolkit.">
      <SkillDashboard groups={groups} skills={skills} reduced={reduced}/>
    </Section>
    <Section id="work" number="05" label="PROJECTS" title="Selected" accent="projects.">
      <ProjectShowcase projects={projects} reduced={reduced} />
    </Section>
    <Section id="education" number="06" label="EDUCATION" title="Built on" accent="knowledge.">
      {education.length ? <div className="cf-edu-journey">{education.map((e,i)=><AcademicFlame key={e._id||i} entry={e} index={i} reduced={reduced}/>)}</div>:<Empty>Education details will appear here.</Empty>}
    </Section>
    <Section id="certifications" number="07" label="CERTIFICATIONS" title="Proof of" accent="learning.">
      <FlameLegends certificates={certificates} reduced={reduced}/>
    </Section>
    <Section id="contact" number="08" label="CONTACT" title="Let's" accent="create."><ContactShowcase key={String(demo)+String(data.email)} data={data} name={name} role={role} socials={socials} demo={demo}/></Section>
    <footer className="cf-bottom-footer cf-final-footer"><div><strong>{name}<em>.</em></strong><span className="cf-copyright">© {new Date().getFullYear()} {name}. All rights reserved.</span><span className="cf-powered-by">Powered by <b>DevFolio-AI</b></span></div><nav aria-label="Footer navigation">{sections.map(([id,label])=><a key={id} href={`#cf-${id}`}>{label}</a>)}</nav><a className="cf-back-top" href="#cf-home">Back to top ↑</a></footer>
  </div>;
}