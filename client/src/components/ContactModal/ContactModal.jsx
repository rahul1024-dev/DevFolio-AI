import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes, FaEnvelope, FaLightbulb, FaBug, FaQuestionCircle } from "react-icons/fa";
import "./ContactModal.css";

const CONFIG = {
  email: { title: "Contact the Team", subtitle: "We'd love to hear from you.", icon: FaEnvelope },
  feedback: { title: "Share Feedback", subtitle: "Help us improve DevFolio-AI.", icon: FaLightbulb },
  issue: { title: "Report an Issue", subtitle: "Tell us what went wrong.", icon: FaBug },
  support: { title: "Get Support", subtitle: "Tell us how we can help.", icon: FaQuestionCircle },
};

const INITIAL = { name: "", email: "", subject: "", message: "", rating: 0, feature: "", priority: "Normal" };

export default function ContactModal({ action, onClose }) {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const config = CONFIG[action];

  useEffect(() => {
    if (!action) return;
    setForm(INITIAL);
    setStatus("idle");
    setError("");
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [action, onClose]);

  if (!config) return null;
  const Icon = config.icon;
  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const submit = async (event) => {
    event.preventDefault();
    if (action === "feedback" && !form.rating) {
      setError("Please select a rating.");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const base = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
      const response = await fetch(`${base}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: action, ...form }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Unable to send your request. Please try again.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong.");
    }
  };

  return createPortal(
    <div className="df-contact-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="df-contact-dialog" role="dialog" aria-modal="true" aria-labelledby="df-contact-title">
        <button type="button" className="df-contact-close" aria-label="Close contact form" onClick={onClose}><FaTimes /></button>
        <div className="df-contact-head">
          <div className="df-contact-icon"><Icon /></div>
          <div><span className="df-contact-eyebrow">DEVFOLIO-AI · GET IN TOUCH</span><h2 id="df-contact-title">{config.title}</h2><p>{config.subtitle}</p></div>
        </div>
        {status === "success" ? (
          <div className="df-contact-success" role="status"><div className="df-contact-success-icon">✓</div><h3>Request received!</h3><p>Your message has been recorded. Our team will review it.</p><button type="button" className="df-contact-submit" onClick={onClose}>Done</button></div>
        ) : (
          <form className="df-contact-form" onSubmit={submit}>
            <div className="df-contact-two">
              <label>Full name <span>*</span><input required maxLength={100} autoComplete="name" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Your name" /></label>
              <label>Email address <span>*</span><input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@example.com" /></label>
            </div>
            {action === "email" && <label>Subject <span>*</span><input required maxLength={160} value={form.subject} onChange={e => set("subject", e.target.value)} placeholder="What would you like to discuss?" /></label>}
            {action === "feedback" && <fieldset className="df-contact-rating"><legend>Your experience <span>*</span></legend><div className="df-contact-stars" aria-label="Rating out of five">{[1,2,3,4,5].map(n => <button type="button" key={n} aria-label={`${n} stars`} aria-pressed={form.rating === n} className={n <= form.rating ? "active" : ""} onClick={() => set("rating", n)}>★</button>)}</div></fieldset>}
            {action === "issue" && <div className="df-contact-two"><label>Affected feature <span>*</span><select required value={form.feature} onChange={e => set("feature", e.target.value)}><option value="">Select feature</option>{["Resume Builder","Resume Analyzer","Portfolio Builder","Login / Signup","Interview Practice","Group Discussion","Career Roadmap","Other"].map(f => <option key={f}>{f}</option>)}</select></label><label>Priority<select value={form.priority} onChange={e => set("priority", e.target.value)}><option>Low</option><option>Normal</option><option>High</option></select></label></div>}
            {action === "support" && <label>What do you need help with? <span>*</span><select required value={form.feature} onChange={e => set("feature", e.target.value)}><option value="">Select a topic</option>{["Account / Login","Resume Builder","Resume Analyzer","Portfolio","Career Preparation","Other"].map(f => <option key={f}>{f}</option>)}</select></label>}
            <label>{action === "feedback" ? "Your suggestions" : action === "issue" ? "Describe the issue" : action === "support" ? "Your question" : "Message"} <span>*</span><textarea required minLength={10} maxLength={5000} rows={5} value={form.message} onChange={e => set("message", e.target.value)} placeholder={action === "issue" ? "What happened? What did you expect? Steps to reproduce..." : "Write your message here..."} /></label>
            {error && <p className="df-contact-error" role="alert">{error}</p>}
            <div className="df-contact-actions"><span>We respect your privacy.</span><button className="df-contact-submit" type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending..." : "Submit Request →"}</button></div>
          </form>
        )}
      </section>
    </div>, document.body
  );
}
