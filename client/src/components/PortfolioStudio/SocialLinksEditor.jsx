import { useState } from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiGlobe, FiCode, FiLink, FiExternalLink, FiCheckCircle, FiX, FiInfo, FiAlertCircle, FiUsers } from 'react-icons/fi';
import './SocialLinksEditor.css';

const groups = [
  { title: 'Professional profiles', description: 'Connect with recruiters and showcase your work.', platforms: [
    ['github', 'GitHub', FaGithub, 'https://github.com/username', ['github.com']],
    ['linkedin', 'LinkedIn', FaLinkedin, 'https://linkedin.com/in/username', ['linkedin.com']],
    ['website', 'Personal Website', FiGlobe, 'https://yourwebsite.com', []],
  ] },
  { title: 'Coding platforms', description: 'Showcase your programming practice and achievements.', platforms: [
    ['leetcode', 'LeetCode', FiCode, 'https://leetcode.com/u/username/', ['leetcode.com', 'leetcode.cn']],
    ['hackerrank', 'HackerRank', FiCode, 'https://hackerrank.com/profile/username', ['hackerrank.com']],
    ['codechef', 'CodeChef', FiCode, 'https://codechef.com/users/username', ['codechef.com']],
    ['codeforces', 'Codeforces', FiCode, 'https://codeforces.com/profile/username', ['codeforces.com']],
  ] },
  { title: 'Social media', description: 'Share your professional updates and creative work.', platforms: [
    ['twitter', 'Twitter / X', FaTwitter, 'https://x.com/username', ['x.com', 'twitter.com']],
    ['instagram', 'Instagram', FaInstagram, 'https://instagram.com/username', ['instagram.com']],
  ] },
];
const platforms = groups.flatMap(group => group.platforms);
const getValue = (portfolio, name) => String(portfolio?.[name] ?? '');
function validate(value, domains) {
  if (!value.trim()) return '';
  try {
    const url = new URL(value.trim());
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error();
    if (domains.length && !domains.some(domain => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) return `Use a link from ${domains.join(' or ')}.`;
    return '';
  } catch { return 'Enter a valid HTTP or HTTPS URL.'; }
}
export default function SocialLinksEditor({ portfolio, setPortfolio }) {
  const [touched, setTouched] = useState({});
  const filled = platforms.filter(([name]) => getValue(portfolio, name).trim());
  const valid = filled.filter(([name, , , , domains]) => !validate(getValue(portfolio, name), domains));
  const percent = Math.round(valid.length / platforms.length * 100);
  const update = (name, value) => {
    setPortfolio(prev => getValue(prev, name) === value ? prev : ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
  };
  const stats = [[filled.length, 'Profiles added', FiUsers], [valid.length, 'Valid link formats', FiCheckCircle], [filled.length - valid.length, 'Need attention', FiAlertCircle]];
  return (
    <div className="social-editor">
      <header className="social-editor-header">
        <div className="social-header-icon"><FiLink /></div>
        <div><h1>Social Links</h1><p>Build your professional presence and connect with opportunities.</p></div>
      </header>
      <div className="social-stats">
        {stats.map(([number, label, Icon]) => <div className="social-stat" key={label}><span><Icon aria-hidden="true" /> {label}</span><strong>{number}</strong></div>)}
      </div>
      <div className="social-progress-card">
        <div className="social-progress-heading"><strong>Profile completion</strong><span>{percent}%</span></div>
        <div className="social-progress" role="progressbar" aria-label="Social profile completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${percent}%` }} /></div>
        <p>{valid.length} of {platforms.length} optional profiles have valid link formats.</p>
      </div>
      {groups.map(group => (
        <section className="social-editor-card" key={group.title}>
          <div className="social-section-title"><div><h2>{group.title}</h2><p>{group.description}</p></div><span className="social-count">{group.platforms.filter(([name]) => valid.some(([key]) => key === name)).length} / {group.platforms.length}</span></div>
          <div className="social-fields">
            {group.platforms.map(([name, label, Icon, placeholder, domains]) => {
              const value = getValue(portfolio, name);
              const error = validate(value, domains);
              const showError = Boolean(error && (touched[name] || value.trim()));
              return (
                <div className={`social-field ${value.trim() && !error ? 'is-valid' : ''}`} key={name}>
                  <div className="social-field-heading"><div className="social-platform-icon"><Icon aria-hidden="true" /></div><label htmlFor={`social-${name}`}>{label}</label>{value.trim() && !error && <FiCheckCircle className="social-valid-icon" aria-label="Valid link format" />}</div>
                  <div className="social-input-wrapper"><FiLink className="social-input-icon" aria-hidden="true" /><input id={`social-${name}`} type="url" autoComplete="off" spellCheck={false} value={value} placeholder={placeholder} onChange={e => update(name, e.target.value)} onBlur={() => update(name, value.trim())} aria-invalid={showError} aria-describedby={showError ? `social-error-${name}` : undefined} />{value && <button type="button" className="social-clear" aria-label={`Clear ${label} link`} onClick={() => update(name, '')}><FiX /></button>}</div>
                  {showError && <small id={`social-error-${name}`} className="social-error">{error}</small>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <div className="social-info"><FiInfo aria-hidden="true" /><p>Changes update your portfolio draft immediately. Use Save Changes or Save Draft to persist them. Correct invalid links before publishing. Format checks do not verify account ownership.</p></div>
      <section className="social-preview-section">
        <div className="social-section-title"><div><h2>Live profile preview</h2><p>Open any valid link to check your profile.</p></div><span className="social-count">{valid.length} valid</span></div>
        {valid.length ? <div className="social-preview-grid">{valid.map(([name, label, Icon]) => <a key={name} className="social-preview-card" href={getValue(portfolio, name).trim()} target="_blank" rel="noopener noreferrer"><div className="social-platform-icon"><Icon /></div><span>{label}</span><FiExternalLink /></a>)}</div> : <div className="social-empty"><FiLink /><h3>No valid social links yet</h3><p>Add a profile above to see it here.</p></div>}
      </section>
    </div>
  );
}


