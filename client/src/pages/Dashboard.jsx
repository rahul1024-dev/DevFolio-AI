import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");
    navigate("/login");
  };

  // Fetch Resumes
  const fetchResumes = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/resume", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setResumes(data.resumes || []);
      } else {
        setResumes([]);
      }
    } catch (error) {
      console.log(error);
      setResumes([]);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // Delete Resume
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/resume/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Resume Deleted Successfully!");
        fetchResumes();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">

        <div>
          <h1>Welcome Back 👋</h1>
          <p>
            {user?.name || user?.fullName || "Developer"}, manage your resumes
            and build your career.
          </p>
        </div>

        <div className="header-buttons">
          <Link to="/resume">
            <button className="profile-btn">
              ➕ New Resume
            </button>
          </Link>

          <Link to="/ai-analyzer">
            <button className="ai-btn">
              🤖 AI Analyzer
            </button>
          </Link>

          <Link to="/profile">
            <button className="profile-btn">
              👤 Profile
            </button>
          </Link>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </div>

      {/* Stats */}

      <div className="stats-container">

        <div className="stat-card">
          <h2>{resumes.length}</h2>
          <p>Total Resumes</p>
        </div>

        <div className="stat-card">
         <h2>🚧</h2>
         <p>Portfolio (Coming Soon)</p>
        </div>

        <div className="stat-card">
          <h2>AI</h2>
          <p>Resume Analyzer</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Profile Status</p>
        </div>

      </div>

      {/* Resume Cards */}

      <h2 style={{ marginBottom: "20px" }}>
        My Resumes
      </h2>

      {resumes.length === 0 ? (
        <p>No resumes found.</p>
      ) : (
        <div className="cards">

          {resumes.map((resume) => (

            <div className="card" key={resume._id}>

              <h2>{resume.fullName}</h2>

              <p>
                <strong>Email:</strong> {resume.email}
              </p>

              <p>
                <strong>Phone:</strong> {resume.phone}
              </p>

              <p>
                <strong>Skills:</strong> {resume.skills}
              </p>

              <div className="button-group">

                <Link to={`/resume/${resume._id}`}>
                  <button>View</button>
                </Link>

                <Link to={`/edit/${resume._id}`}>
                  <button>Edit</button>
                </Link>

                <button
                  onClick={() => handleDelete(resume._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}
    </div>
  );
}

export default Dashboard;