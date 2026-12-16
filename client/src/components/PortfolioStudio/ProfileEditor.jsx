
import { useRef, useState } from "react";
import Cropper from "react-easy-crop";
import { api } from "/src/api/apiClient.js";

import {
  FiUser,
  FiCamera,
  FiMail,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiBriefcase,
  FiLink,
  FiCrop,
  FiTrash2,
  FiRotateCcw,
  FiRotateCw,
} from "react-icons/fi";

import "./ProfileEditor.css";

/* =========================================
   LOAD IMAGE
========================================= */

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();

    if (
      !src.startsWith("data:") &&
      !src.startsWith("blob:")
    ) {
      image.crossOrigin = "anonymous";
    }

    image.onload = () => resolve(image);

    image.onerror = () =>
      reject(new Error("Unable to load image."));

    image.src = src;
  });

/* =========================================
   GENERATE CROPPED IMAGE
========================================= */

async function exportCrop(src, area, rotation) {
  const image = await loadImage(src);

  const radians = (rotation * Math.PI) / 180;

  const width = image.naturalWidth;
  const height = image.naturalHeight;

  const rotatedWidth =
    Math.abs(Math.cos(radians) * width) +
    Math.abs(Math.sin(radians) * height);

  const rotatedHeight =
    Math.abs(Math.sin(radians) * width) +
    Math.abs(Math.cos(radians) * height);

  const scale = Math.min(
    1,
    1000 / Math.max(area.width, area.height)
  );

  const canvas = document.createElement("canvas");

  canvas.width = Math.max(
    1,
    Math.round(area.width * scale)
  );

  canvas.height = Math.max(
    1,
    Math.round(area.height * scale)
  );

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Image editing is unavailable.");
  }

  ctx.fillStyle = "#ffffff";

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  ctx.scale(
    canvas.width / area.width,
    canvas.height / area.height
  );

  ctx.translate(
    rotatedWidth / 2 - area.x,
    rotatedHeight / 2 - area.y
  );

  ctx.rotate(radians);

  ctx.drawImage(
    image,
    -width / 2,
    -height / 2
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error("Unable to export photo."));
      resolve(blob);
    }, "image/jpeg", 0.85);
  });
}

/* =========================================
   PROFILE EDITOR
========================================= */

function ProfileEditor({ portfolio, setPortfolio }) {
  const fileInputRef = useRef(null);

  const [source, setSource] = useState("");

  const [crop, setCrop] = useState({
    x: 0,
    y: 0,
  });

  const [zoom, setZoom] = useState(1);

  const [rotation, setRotation] = useState(0);

  const [ratio, setRatio] = useState("original");

  const [originalRatio, setOriginalRatio] =
    useState(1);

  const [area, setArea] = useState(null);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  /* =========================================
     RESET IMAGE ADJUSTMENTS
  ========================================= */

  const reset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setRatio("original");
  };

  /* =========================================
     OPEN PHOTO EDITOR
  ========================================= */

  const openEditor = async (src) => {
    setError("");

    try {
      const image = await loadImage(src);

      reset();

      setArea(null);

      setOriginalRatio(
        image.naturalWidth / image.naturalHeight
      );

      setSource(src);
    } catch (err) {
      setError(err.message);
    }
  };

  /* =========================================
     UPLOAD PROFILE PHOTO
  ========================================= */

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPEG, PNG or WebP image.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setError("Please select an image below 20 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      openEditor(String(reader.result));
    };

    reader.onerror = () => {
      setError("Unable to read the selected photo.");
    };

    reader.readAsDataURL(file);
  };

  /* =========================================
     APPLY EDITED PHOTO
  ========================================= */

  const applyPhoto = async () => {
    if (!area || busy) return;

    setBusy(true);
    setError("");

    try {
      const croppedBlob = await exportCrop(
        source,
        area,
        rotation
      );

      const formData = new FormData();
      formData.append("image", croppedBlob, "profile.jpg");

      const result = await api.post("/api/media/upload/profile", formData);

      if (!result.success || !result.image?.url) {
        throw new Error("Image upload failed. Please try again.");
      }

      const profileImage = result.image.url;

      setPortfolio((prev) => ({
        ...prev,
        profileImage,
      }));

      setSource("");
    } catch (err) {
      setError(
        err.message || "Unable to upload photo."
      );
    } finally {
      setBusy(false);
    }
  };

  /* =========================================
     REMOVE PROFILE PHOTO
  ========================================= */

  const removePhoto = () => {
    const confirmed = window.confirm(
      "Are you sure you want to remove your profile photo?"
    );

    if (!confirmed) return;

    setPortfolio((prev) => ({
      ...prev,
      profileImage: "",
    }));

    setSource("");
    setError("");
  };

  /* =========================================
     CANCEL PHOTO EDITING
  ========================================= */

  const cancelEditing = () => {
    setSource("");
    setError("");
    reset();
    setArea(null);
  };

  /* =========================================
     PERSONAL DETAILS
  ========================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPortfolio((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-_]/g, "");

    setPortfolio((prev) => ({
      ...prev,
      username: value,
    }));
  };

  /* =========================================
     FORM FIELDS
  ========================================= */

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      icon: FiUser,
      type: "text",
    },
    {
      name: "title",
      label: "Professional Title",
      placeholder: "e.g. Full Stack Developer",
      icon: FiBriefcase,
      type: "text",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "yourname@example.com",
      icon: FiMail,
      type: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Enter your phone number",
      icon: FiPhone,
      type: "tel",
    },
    {
      name: "github",
      label: "GitHub Profile",
      placeholder: "https://github.com/username",
      icon: FiGithub,
      type: "text",
    },
    {
      name: "linkedin",
      label: "LinkedIn Profile",
      placeholder: "https://linkedin.com/in/username",
      icon: FiLinkedin,
      type: "text",
    },
    {
      name: "website",
      label: "Personal Website",
      placeholder: "https://yourwebsite.com",
      icon: FiGlobe,
      type: "text",
    },
  ];

  /* =========================================
     REUSABLE FORM FIELD
  ========================================= */

  const renderFields = (items) => {
    return items.map((field) => {
      const Icon = field.icon;

      return (
        <div
          className="profile-field"
          key={field.name}
        >
          <label htmlFor={`profile-${field.name}`}>
            {field.label}
          </label>

          <div className="profile-input-wrapper">
            <Icon className="profile-input-icon" aria-hidden="true" />

            <input
              id={`profile-${field.name}`}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={portfolio[field.name] || ""}
              onChange={handleChange}
            />
          </div>
        </div>
      );
    });
  };

  /* =========================================
     ASPECT RATIO
  ========================================= */

  const cropAspect =
    ratio === "original"
      ? rotation % 180
        ? 1 / originalRatio
        : originalRatio
      : Number(ratio);

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="profile-editor">

      {/* ================= HEADER ================= */}

      <div className="profile-editor-header">
        <div className="profile-header-icon">
          <FiUser />
        </div>

        <div>
          <h1>Profile Information</h1>

          <p>
            Add your personal and professional
            details to build your portfolio.
          </p>
        </div>
      </div>

      {/* ================= PROFILE PHOTO ================= */}

      <div className="profile-editor-card">
        <div className="profile-section-title">
          <h2>Profile Photo</h2>

          <p>
            Upload and customize a professional
            photo for your portfolio.
          </p>
        </div>

        <div className="profile-upload">

          <input
            ref={fileInputRef}
            id="profileImage"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageUpload}
            hidden
          />

          <button
            type="button"
            className="profile-photo-button"
            disabled={busy || Boolean(source)}
            onClick={() =>
              portfolio.profileImage
                ? openEditor(portfolio.profileImage)
                : fileInputRef.current?.click()
            }
            aria-label="Edit or upload profile photo"
          >
            {portfolio.profileImage ? (
              <img
                src={portfolio.profileImage}
                alt="Profile preview"
                className="upload-preview"
              />
            ) : (
              <div className="upload-placeholder">
                <FiCamera />
                <span>Upload Photo</span>
              </div>
            )}

            <span className="profile-photo-overlay">
              <FiCamera />

              {portfolio.profileImage
                ? "Edit Photo"
                : "Upload Photo"}
            </span>
          </button>

          <div className="profile-upload-info">
            <h3>
              {portfolio.profileImage
                ? "Profile photo added"
                : "Add your profile photo"}
            </h3>

            <p>
              JPG, PNG or WebP · Up to 20 MB before cropping
            </p>

            <div className="pe-actions">

              {/* CHANGE PHOTO */}

              <button
                type="button"
                className="profile-upload-btn"
                disabled={busy || Boolean(source)}
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >
                <FiCamera />

                {portfolio.profileImage
                  ? "Change Photo"
                  : "Choose Photo"}
              </button>

              {portfolio.profileImage && (
                <>

                  {/* EDIT PHOTO */}

                  <button
                    type="button"
                    className="pe-secondary"
                    disabled={busy || Boolean(source)}
                    onClick={() =>
                      openEditor(portfolio.profileImage)
                    }
                  >
                    <FiCrop />
                    Edit & Crop
                  </button>

                  {/* REMOVE PHOTO */}

                  <button
                    type="button"
                    className="pe-remove"
                    disabled={busy || Boolean(source)}
                    onClick={removePhoto}
                  >
                    <FiTrash2 />
                    Remove
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* UPLOAD ERROR */}

        {error && !source && (
          <p
            className="pe-error"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* ================= PHOTO EDITOR ================= */}

        {source && (
          <div className="pe-editor">

            <div className="pe-editor-heading">
              <h3>Edit Profile Photo</h3>

              <p>
                Drag, zoom, rotate and crop your
                photograph before applying it.
              </p>
            </div>

            {/* IMAGE CROPPER */}

            <div className="pe-crop">
              <Cropper
                image={source}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={cropAspect}
                minZoom={1}
                maxZoom={3}
                showGrid={true}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) =>
                  setArea(pixels)
                }
              />
            </div>

            {/* ASPECT RATIO */}

            <div className="pe-ratio-section">
              <label>Aspect Ratio</label>

              <div className="pe-ratio-options">
                {[
                  {
                    label: "Original",
                    value: "original",
                  },
                  {
                    label: "Square",
                    value: "1",
                  },
                  {
                    label: "Portrait",
                    value: "0.75",
                  },
                  {
                    label: "Landscape",
                    value: "1.3333333333333333",
                  },
                ].map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    disabled={busy}
                    aria-pressed={ratio === option.value}
                    className={`pe-ratio-btn ${
                      ratio === option.value
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      setRatio(option.value);
                      setCrop({ x: 0, y: 0 });
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ZOOM CONTROL */}

            <div className="pe-zoom-section">
              <div className="pe-control-label">
                <label htmlFor="profile-photo-zoom">
                  Zoom
                </label>

                <span>{zoom.toFixed(1)}×</span>
              </div>

              <input
                id="profile-photo-zoom"
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                disabled={busy}
                onChange={(e) =>
                  setZoom(Number(e.target.value))
                }
              />
            </div>

            {/* ROTATION CONTROLS */}

            <div className="pe-rotation-section">
              <button
                type="button"
                className="pe-secondary"
                disabled={busy}
                onClick={() =>
                  setRotation(
                    (prev) => (prev - 90 + 360) % 360
                  )
                }
              >
                <FiRotateCcw />
                Rotate Left
              </button>

              <button
                type="button"
                className="pe-secondary"
                disabled={busy}
                onClick={() =>
                  setRotation(
                    (prev) => (prev + 90) % 360
                  )
                }
              >
                <FiRotateCw />
                Rotate Right
              </button>

              <button
                type="button"
                className="pe-secondary"
                disabled={busy}
                onClick={reset}
              >
                <FiRotateCcw />
                Reset
              </button>
            </div>

            {error && (
              <p
                className="pe-error"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* SAVE AND CANCEL */}

            <div className="pe-footer">
              <button
                type="button"
                className="pe-secondary"
                disabled={busy}
                onClick={cancelEditing}
              >
                Cancel
              </button>

              <button
                type="button"
                className="profile-upload-btn"
                disabled={busy || !area}
                onClick={applyPhoto}
              >
                {busy ? "Uploading..." : "Apply Photo"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================= PERSONAL DETAILS ================= */}

      <div className="profile-editor-card">
        <div className="profile-section-title">
          <h2>Personal Details</h2>

          <p>
            These details will appear on your portfolio.
          </p>
        </div>

        <div className="profile-form">
          {renderFields(fields.slice(0, 2))}

          <div className="profile-field profile-field-full">
            <label htmlFor="profile-username">
              Portfolio Username
            </label>

            <div className="profile-input-wrapper">
              <FiLink className="profile-input-icon" />

              <input
                id="profile-username"
                type="text"
                name="username"
                placeholder="your-username"
                value={portfolio.username || ""}
                onChange={handleUsernameChange}
                autoComplete="off"
                spellCheck={false}
              />
            </div>

            <small className="username-help">
              Public portfolio URL
              <span className="profile-url-preview">
                /portfolio/{portfolio.username || "your-username"}
              </span>
            </small>
          </div>
        </div>
      </div>

      {/* ================= CONTACT DETAILS ================= */}

      <div className="profile-editor-card">
        <div className="profile-section-title">
          <h2>Contact & Social Profiles</h2>

          <p>
            Help recruiters and visitors connect with you.
          </p>
        </div>

        <div className="profile-form">
          {renderFields(fields.slice(2))}
        </div>
      </div>
    </div>
  );
}

export default ProfileEditor;

