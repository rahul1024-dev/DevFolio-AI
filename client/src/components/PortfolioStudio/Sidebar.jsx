import {
  FaUser,
  FaFileAlt,
  FaBriefcase,
  FaCode,
  FaFolderOpen,
  FaGraduationCap,
  FaCertificate,
  FaGlobe,
  FaPalette,
  FaRocket,
} from "react-icons/fa";

import "./PortfolioStudio.css";

function Sidebar({ activeSection, setActiveSection }) {
  return (
    <div className="studio-sidebar">

      <div>

        <div className="studio-logo">
          🌐 DevFolio AI
        </div>

        <div className="studio-menu">

          <div
            className={`menu-item ${activeSection==="profile"?"active":""}`}
            onClick={()=>setActiveSection("profile")}
          >
            <FaUser/>
            <span>Profile</span>
          </div>

          <div
            className={`menu-item ${activeSection==="about"?"active":""}`}
            onClick={()=>setActiveSection("about")}
          >
            <FaFileAlt/>
            <span>About</span>
          </div>

          <div
            className={`menu-item ${activeSection==="experience"?"active":""}`}
            onClick={()=>setActiveSection("experience")}
          >
            <FaBriefcase/>
            <span>Experience</span>
          </div>

          <div
            className={`menu-item ${activeSection==="skills"?"active":""}`}
            onClick={()=>setActiveSection("skills")}
          >
            <FaCode/>
            <span>Skills</span>
          </div>

          <div
            className={`menu-item ${activeSection==="projects"?"active":""}`}
            onClick={()=>setActiveSection("projects")}
          >
            <FaFolderOpen/>
            <span>Projects</span>
          </div>

          <div
            className={`menu-item ${activeSection==="education"?"active":""}`}
            onClick={()=>setActiveSection("education")}
          >
            <FaGraduationCap/>
            <span>Education</span>
          </div>

          <div
            className={`menu-item ${activeSection==="certificates"?"active":""}`}
            onClick={()=>setActiveSection("certificates")}
          >
            <FaCertificate/>
            <span>Certificates</span>
          </div>

          <div
            className={`menu-item ${activeSection==="social"?"active":""}`}
            onClick={()=>setActiveSection("social")}
          >
            <FaGlobe/>
            <span>Social Links</span>
          </div>

          <div
            className={`menu-item ${activeSection==="themes"?"active":""}`}
            onClick={()=>setActiveSection("themes")}
          >
            <FaPalette/>
            <span>Themes</span>
          </div>

        </div>

      </div>

      <div
        className="menu-item publish"
        onClick={()=>setActiveSection("publish")}
      >
        <FaRocket/>
        <span>Publish Portfolio</span>
      </div>

    </div>
  );
}

export default Sidebar;