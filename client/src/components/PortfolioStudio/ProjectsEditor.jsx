import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiFolder, FiCode, FiGithub, FiGlobe, FiImage, FiPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiCopy, FiArrowUp, FiArrowDown, FiExternalLink, FiInfo } from 'react-icons/fi';
import './ProjectsEditor.css';
import { api } from '/src/api/apiClient.js';

const empty = { title:'', tech:'', github:'', live:'', image:'', description:'' };
const clean = item => Object.fromEntries(Object.keys(empty).map(k => [k, String(item?.[k] ?? '').trim()]));
const tags = value => [...new Map(String(value || '').split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean).map(s=>[s.toLowerCase(),s])).values()];
const validUrl = value => { try { return ['https:', 'http:'].includes(new URL(value).protocol); } catch { return false; } };
const validImage = value => validUrl(value) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value || '');
async function compress(file) {
  if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 15*1024*1024) throw new Error('Choose a JPG, PNG or WebP under 15 MB.');
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const canvas = document.createElement('canvas');
    const ratio = Math.min(1,1200/Math.max(img.width,img.height));
    canvas.width = Math.max(1,Math.round(img.width*ratio)); canvas.height = Math.max(1,Math.round(img.height*ratio));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image processing is unavailable.');
    ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(img,0,0,canvas.width,canvas.height);
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('Unable to process screenshot.')), 'image/jpeg', 0.9);
    });
    if (blob.size <= 5 * 1024 * 1024) return blob;
    throw new Error('Image is still too large. Try a smaller screenshot.');
  } finally { URL.revokeObjectURL(url); }
}
function ProjectImage({src,title}) {
  const [failed,setFailed]=useState(false);
  return failed ? <div className="pe-placeholder"><FiImage/> Image unavailable</div> : <img src={src} alt={title} onError={()=>setFailed(true)} loading="lazy"/>;
}
export default function ProjectsEditor({portfolio,setPortfolio}) {
  const [draft,setDraft]=useState({...empty});
  const [editing,setEditing]=useState(null);
  const [message,setMessage]=useState('');
  const [error,setError]=useState(false);
  const [busy,setBusy]=useState(false);
  const [techInput,setTechInput]=useState('');
  const form=useRef(null), fileRef=useRef(null), titleRef=useRef(null);
  const reduced=useReducedMotion();
  const projects=Array.isArray(portfolio.projects)?portfolio.projects:[];
  const selected=tags(draft.tech);
  const suggestions=tags(Object.values(portfolio.skills||{}).filter(Array.isArray).flat().join(',')).filter(s=>!selected.some(t=>t.toLowerCase()===s.toLowerCase()) && s.toLowerCase().includes(techInput.toLowerCase())).slice(0,12);
  const notify=(text,bad=false)=>{setMessage(text);setError(bad)};
  const change=(key,value)=>{setDraft(p=>({...p,[key]:value}));notify('')};
  const reset=()=>{setDraft({...empty});setEditing(null);setTechInput('');notify('')};
  const addTech=value=>{change('tech',tags([...selected,value].join(',')).join(', '));setTechInput('')};
  const update=fn=>setPortfolio(p=>({...p,projects:fn(Array.isArray(p.projects)?p.projects:[])}));
  const focusForm=()=>{form.current?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});titleRef.current?.focus({preventScroll:true})};
  const upload=async e=>{const file=e.target.files?.[0];e.target.value='';if(!file||busy)return;setBusy(true);notify('');try{
    const blob = await compress(file);
    const formData = new FormData();
    formData.append('image', blob, 'project.jpg');
    const result = await api.post('/api/media/upload/project', formData);
    if (!result.success || !result.image?.url) throw new Error('Screenshot upload failed. Please try again.');
    change('image', result.image.url);
    notify('Screenshot uploaded successfully.');
  }catch(err){notify(err.message,true)}finally{setBusy(false)}};
  const save=e=>{e.preventDefault();if(busy)return;const next=clean(draft);next.tech=tags([next.tech,techInput].join(',')).join(', ');if(!next.title||!next.tech)return notify('Project name and technology stack are required.',true);if([next.github,next.live].some(v=>v&&!validUrl(v))||(next.image&&!validImage(next.image)))return notify('Use valid HTTP or HTTPS project links, and upload a valid screenshot.',true);update(list=>editing===null?[...list,next]:list.map((p,i)=>i===editing?{...p,...next}:p));reset();notify('Project saved to your portfolio draft.')};
  const edit=i=>{setDraft(clean(projects[i]));setEditing(i);setTechInput('');notify('');focusForm()};
  const remove=i=>{if(!window.confirm('Delete this project?'))return;update(list=>list.filter((_,j)=>j!==i));notify('Project removed from your draft.')};
  const move=(i,d)=>{const j=i+d;update(list=>{if(j<0||j>=list.length)return list;const next=[...list];[next[i],next[j]]=[next[j],next[i]];return next})};
  const locked=busy||editing!==null;
  return <motion.div className="projects-editor" initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.35}}>
    <header className="pe-header"><div className="pe-icon"><FiFolder/></div><div><h1>Projects</h1><p>Showcase your work and the technologies behind it.</p></div></header>
    <div className="pe-stats">{[[projects.length,'Projects',FiFolder],[projects.filter(p=>validUrl(p.live)).length,'Live demos',FiGlobe],[projects.filter(p=>validUrl(p.github)).length,'Repositories',FiGithub]].map(([n,label,Icon])=><div key={label}><span><Icon/> {label}</span><strong>{n}</strong></div>)}</div>
    <form className="pe-card pe-form-card" ref={form} onSubmit={save} noValidate>
      <div className="pe-heading"><div><h2>{editing===null?'Add project':'Edit project'}</h2><p>Build a clear, professional project presentation.</p></div><span className="pe-count">{editing===null?`${projects.length} added`:'Editing entry'}</span></div>
      <div className="pe-form">
        <label className="pe-wide">Project name *<input ref={titleRef} required value={draft.title} onChange={e=>change('title',e.target.value)} placeholder="e.g. DevFolio AI"/></label>
        <div className="pe-wide"><label htmlFor="pe-tech">Technology stack *</label><div className="pe-tags">{selected.map(s=><span key={s}>{s}<button type="button" aria-label={`Remove ${s}`} onClick={()=>change('tech',selected.filter(t=>t!==s).join(', '))}><FiX/></button></span>)}</div><div className="pe-row"><input id="pe-tech" value={techInput} onChange={e=>setTechInput(e.target.value)} placeholder="React.js, Node.js, MongoDB" onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addTech(techInput)}}}/><button type="button" onClick={()=>addTech(techInput)}><FiPlus/> Add</button></div>{suggestions.length>0&&<div className="pe-suggestions"><small>From your skills</small>{suggestions.map(s=><button type="button" key={s} onClick={()=>addTech(s)}>+ {s}</button>)}</div>}</div>
        <label>GitHub repository<input type="url" value={draft.github} onChange={e=>change('github',e.target.value)} placeholder="https://github.com/..."/></label>
        <label>Live demo<input type="url" value={draft.live} onChange={e=>change('live',e.target.value)} placeholder="https://your-project.vercel.app"/></label>
        <div className="pe-wide pe-media"><label htmlFor="pe-image">Project screenshot</label><input id="pe-image" value={draft.image.startsWith('data:')?'':draft.image} readOnly placeholder="Upload a screenshot to generate its URL" disabled={busy}/><input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={upload}/><div className="pe-actions"><button type="button" disabled={busy} onClick={()=>fileRef.current?.click()}><FiImage/> {busy?'Uploading…':'Upload screenshot'}</button>{draft.image&&<button type="button" disabled={busy} onClick={()=>change('image','')}><FiX/> Remove image</button>}</div><small>JPG, PNG or WebP · Up to 15 MB</small>{validImage(draft.image)&&<div className="pe-image"><ProjectImage key={draft.image} src={draft.image} title="Screenshot preview"/></div>}</div>
        <label className="pe-wide">Project description<textarea rows={5} value={draft.description} onChange={e=>change('description',e.target.value)} placeholder="Describe the problem, your contribution, features and results."/><span className="pe-field-footer"><small>Focus on your contribution and impact.</small><small>{draft.description.length} characters</small></span></label>
      </div>
      <div className="pe-actions pe-form-actions"><button type="submit" className="pe-primary" disabled={busy}>{editing===null?<FiPlus/>:<FiCheck/>} {editing===null?'Add Project':'Save Entry'}</button><button type="button" disabled={busy} onClick={reset}><FiX/> {editing===null?'Clear':'Cancel'}</button></div>
      <small className="pe-hint"><FiInfo/> Use the builder's save button to persist your portfolio.</small>
      {message&&<p className={`pe-message ${error?'is-error':'is-success'}`} role={error?'alert':'status'}>{message}</p>}
    </form>
    <div className="pe-heading pe-history"><div><h2>Your projects</h2><p>Manage your selected work.</p></div><span className="pe-count">{projects.length} total</span></div>
    {!projects.length&&<div className="pe-card pe-placeholder"><FiFolder/><h3>No projects added yet</h3><p>Add your first project to showcase your work.</p><button type="button" onClick={focusForm}><FiPlus/> Add project</button></div>}
    <div className="pe-list">{projects.map((p,i)=><motion.article layout={!reduced} className={`pe-card pe-project ${editing===i?'is-editing':''}`} key={p._id||i}><div className="pe-project-head"><div><small>PROJECT {String(i+1).padStart(2,'0')}</small><h3>{p.title}</h3></div><div className="pe-actions pe-reorder"><button type="button" disabled={locked||i===0} aria-label="Move up" onClick={()=>move(i,-1)}><FiArrowUp/></button><button type="button" disabled={locked||i===projects.length-1} aria-label="Move down" onClick={()=>move(i,1)}><FiArrowDown/></button></div></div>{validImage(p.image)&&<div className="pe-image"><ProjectImage key={p.image} src={p.image} title={p.title}/></div>}<div className="pe-tags">{tags(p.tech).map(t=><span key={t}><FiCode/> {t}</span>)}</div>{p.description&&<p className="pe-description">{p.description}</p>}<div className="pe-actions pe-links">{validUrl(p.github)&&<a href={p.github} target="_blank" rel="noopener noreferrer"><FiGithub/> GitHub <FiExternalLink/></a>}{validUrl(p.live)&&<a href={p.live} target="_blank" rel="noopener noreferrer"><FiGlobe/> Live demo <FiExternalLink/></a>}</div><div className="pe-actions pe-entry-actions"><button type="button" disabled={locked} onClick={()=>edit(i)}><FiEdit2/> Edit</button><button type="button" disabled={locked} onClick={()=>{update(list=>[...list,{...clean(p),title:`${p.title} (Copy)`}]);notify('Project duplicated in your draft.')}}><FiCopy/> Duplicate</button><button className="pe-delete" type="button" disabled={locked} onClick={()=>remove(i)}><FiTrash2/> Delete</button></div></motion.article>)}</div>
  </motion.div>;
}


