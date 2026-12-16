import {
  FiUser,
  FiFileText,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiBookOpen,
  FiAward,
  FiGlobe,
  FiLayers,
  FiArrowUpRight,
  FiChevronDown,
} from "react-icons/fi";

import "./PortfolioStudio.css";

const menuItems = [
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "about", label: "About", icon: FiFileText },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "skills", label: "Skills", icon: FiCode },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "education", label: "Education", icon: FiBookOpen },
  { id: "certificates", label: "Certificates", icon: FiAward },
  { id: "social", label: "Social Links", icon: FiGlobe },
  { id: "themes", label: "Themes", icon: FiLayers },
];

function Sidebar({ activeSection, setActiveSection }) {
  return (
    <aside className="studio-sidebar">

      <div className="studio-mobile-navigation">
        <div className="studio-mobile-brand">
          <FiLayers aria-hidden="true" />
          <strong>Portfolio Studio</strong>
        </div>

        <div className="studio-mobile-select">
          <select
            aria-label="Select editing section"
            value={activeSection}
            onChange={(event) =>
              setActiveSection(event.target.value)
            }
          >
            {menuItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <FiChevronDown aria-hidden="true" />
        </div>
      </div>

      <div className="studio-sidebar-main">
        <div className="studio-logo">
          <div className="studio-logo-icon">
            <FiCode />
          </div>

          <div className="studio-logo-text">
            <strong>DevFolio AI</strong>
            <span>Portfolio Studio</span>
          </div>
        </div>

        <div className="studio-menu-heading">
          WORKSPACE
        </div>

        <nav
          className="studio-menu"
          aria-label="Portfolio editor sections"
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`menu-item ${
                  isActive ? "active" : ""
                }`}
                style={{
                  "--menu-index": index,
                }}
                onClick={() => setActiveSection(item.id)}
                aria-current={isActive ? "step" : undefined}
              >
                <Icon className="menu-icon" />

                <span className="menu-label">
                  {item.label}
                </span>

                {isActive && (
                  <span
                    className="menu-active-indicator"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="studio-sidebar-footer">
        <div className="studio-info-card">
          <div className="studio-info-top">
            <div className="studio-info-icon">
              <FiLayers />
            </div>

            <FiArrowUpRight
              className="studio-info-arrow"
              aria-hidden="true"
            />
          </div>

          <h4>Build your identity.</h4>

          <p>
            Your experience. Your skills.
            Your story. All in one place.
          </p>

          <div className="studio-info-decoration">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="studio-footer-text">
          <span className="studio-version-dot" />
          DevFolio AI · Early Access
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

