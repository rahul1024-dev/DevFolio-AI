import "./ProfileEditor.css";

function ProfileEditor({ portfolio, setPortfolio }) {

  const handleChange = (e) => {
    setPortfolio({
      ...portfolio,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

      setPortfolio({
        ...portfolio,
        profileImage: reader.result,
      });

    };

    reader.readAsDataURL(file);

  };

  return (

    <div className="profile-editor">

      <h1>👤 Profile</h1>

      <div className="profile-form">

        {/* Premium Profile Upload */}

        <div className="profile-upload">

          <input
            id="profileImage"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            hidden
          />

          <label htmlFor="profileImage">

            {portfolio.profileImage ? (

              <img
                src={portfolio.profileImage}
                alt="Profile"
                className="upload-preview"
              />

            ) : (

              <div className="upload-placeholder">

                <span>📷</span>

                <p>Upload Photo</p>

              </div>

            )}

          </label>

        </div>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={portfolio.fullName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="title"
          placeholder="Professional Title"
          value={portfolio.title}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={portfolio.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={portfolio.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="github"
          placeholder="GitHub Profile"
          value={portfolio.github}
          onChange={handleChange}
        />

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn Profile"
          value={portfolio.linkedin}
          onChange={handleChange}
        />

        <input
          type="text"
          name="website"
          placeholder="Portfolio Website"
          value={portfolio.website}
          onChange={handleChange}
        />

      </div>

    </div>

  );

}

export default ProfileEditor;