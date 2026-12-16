
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiBookOpen,
  FiBook,
  FiMapPin,
  FiCalendar,
  FiAward,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiX,
  FiCopy,
  FiArrowUp,
  FiArrowDown,
  FiInfo,
  FiCheckCircle,
} from "react-icons/fi";

import "./EducationEditor.css";

const empty = {
  degree: "",
  college: "",
  location: "",
  startYear: "",
  endYear: "",
  cgpa: "",
};

const suggestions = [
  "B.Tech",
  "B.Sc",
  "B.Com",
  "BBA",
  "M.Tech",
  "MBA",
  "Diploma",
  "Intermediate",
  "SSC",
];

const clean = (item) =>
  Object.fromEntries(
    Object.keys(empty).map((key) => [
      key,
      String(item?.[key] ?? "").trim(),
    ])
  );

const ongoing = (item) =>
  Boolean(item.startYear && !item.endYear);

const fields = [
  {
    key: "degree",
    label: "Degree / Qualification",
    placeholder: "e.g. B.Tech in ECE",
    icon: FiBookOpen,
    required: true,
  },
  {
    key: "college",
    label: "College / University",
    placeholder: "e.g. CMR Institute of Technology",
    icon: FiBook,
  },
  {
    key: "location",
    label: "Location",
    placeholder: "e.g. Hyderabad, Telangana",
    icon: FiMapPin,
    wide: true,
  },
  {
    key: "startYear",
    label: "Start year",
    placeholder: "2022",
    icon: FiCalendar,
  },
  {
    key: "endYear",
    label: "End year / Expected graduation",
    placeholder: "2026",
    icon: FiCalendar,
  },
  {
    key: "cgpa",
    label: "CGPA / Grade / Percentage",
    placeholder: "e.g. 7.67/10 or 85%",
    icon: FiAward,
    wide: true,
  },
];

export default function EducationEditor({
  portfolio,
  setPortfolio,
}) {
  const list = Array.isArray(portfolio.education)
    ? portfolio.education
    : [];

  const [draft, setDraft] = useState({ ...empty });
  const [editing, setEditing] = useState(null);
  const [current, setCurrent] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const formRef = useRef(null);
  const degreeRef = useRef(null);

  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  /* UPDATE FIELD */

  const update = (key, value) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
    }));

    setError("");
    setMessage("");
  };

  /* RESET FORM */

  const reset = () => {
    setDraft({ ...empty });
    setEditing(null);
    setCurrent(false);
    setError("");
  };

  /* UPDATE PORTFOLIO */

  const changeList = (fn) =>
    setPortfolio((prev) => ({
      ...prev,
      education: fn(
        Array.isArray(prev.education)
          ? prev.education
          : []
      ),
    }));

  /* SAVE EDUCATION */

  const save = (event) => {
    event.preventDefault();

    const item = clean(draft);

    if (current) item.endYear = "";

    if (!item.degree) {
      setError("Enter your degree or qualification.");
      degreeRef.current?.focus();
      return;
    }

    const validYear = (value) =>
      !value ||
      (
        /^\d{4}$/.test(value) &&
        Number(value) >= 1900 &&
        Number(value) <= year + 15
      );

    if (
      !validYear(item.startYear) ||
      !validYear(item.endYear)
    ) {
      return setError("Enter valid four-digit years.");
    }

    if (
      item.startYear &&
      Number(item.startYear) > year
    ) {
      return setError(
        "Start year cannot be in the future."
      );
    }

    if (current && !item.startYear) {
      return setError(
        "Enter a start year for ongoing education."
      );
    }

    if (
      item.startYear &&
      item.endYear &&
      Number(item.endYear) < Number(item.startYear)
    ) {
      return setError(
        "End year cannot be before start year."
      );
    }

    if (
      item.startYear &&
      !item.endYear &&
      !current
    ) {
      return setError(
        "Enter an end year or select Currently studying."
      );
    }

    if (item.endYear && !item.startYear) {
      return setError("Enter the start year as well.");
    }

    changeList((old) =>
      editing === null
        ? [...old, item]
        : old.map((entry, i) =>
            i === editing
              ? { ...entry, ...item }
              : entry
          )
    );

    setMessage(
      editing === null
        ? "Education added to your draft."
        : "Education updated in your draft."
    );

    reset();
  };

  /* EDIT EDUCATION */

  const edit = (i) => {
    setDraft(clean(list[i]));
    setEditing(i);
    setCurrent(ongoing(list[i]));
    setError("");
    setMessage("");

    formRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    degreeRef.current?.focus({
      preventScroll: true,
    });
  };

  /* DELETE EDUCATION */

  const remove = (i) => {
    if (!window.confirm("Delete this education entry?")) {
      return;
    }

    changeList((old) =>
      old.filter((_, index) => index !== i)
    );

    setMessage("Education removed from your draft.");
  };

  /* DUPLICATE EDUCATION */

  const duplicate = (i) => {
    changeList((old) => [
      ...old,
      clean(old[i]),
    ]);

    setMessage("Education duplicated in your draft.");
  };

  /* REORDER EDUCATION */

  const move = (i, delta) => {
    changeList((old) => {
      const next = [...old];
      const j = i + delta;

      if (j < 0 || j >= next.length) {
        return old;
      }

      [next[i], next[j]] = [next[j], next[i]];

      return next;
    });
  };

  const stats = [
    {
      label: "Qualifications",
      value: list.length,
      icon: FiBookOpen,
    },
    {
      label: "Currently studying",
      value: list.filter(ongoing).length,
      icon: FiBook,
    },
    {
      label: "Grades added",
      value: list.filter((item) =>
        String(item.cgpa ?? "").trim()
      ).length,
      icon: FiAward,
    },
  ];

  return (
    <motion.div
      className="ed-editor"
      initial={
        reduced
          ? false
          : { opacity: 0, y: 8 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.35,
      }}
    >
      {/* HEADER */}

      <header className="ed-header">
        <span className="ed-icon">
          <FiBookOpen />
        </span>

        <div>
          <h1>Education</h1>
          <p>
            Showcase your academic background and
            qualifications.
          </p>
        </div>
      </header>

      {/* STATISTICS */}

      <div className="ed-stats">
        {stats.map(({ label, value, icon: Icon }) => (
          <div className="ed-panel ed-stat" key={label}>
            <div className="ed-stat-label">
              <Icon />
              <span>{label}</span>
            </div>

            <strong>{value}</strong>
          </div>
        ))}
      </div>

      {/* EDUCATION FORM */}

      <form
        className="ed-panel ed-form"
        ref={formRef}
        onSubmit={save}
        noValidate
      >
        <div className="ed-heading ed-form-heading">
          <div>
            <h2>
              {editing === null
                ? "Add education"
                : "Edit education"}
            </h2>

            <p>
              Enter your qualification and academic details.
            </p>
          </div>

          <span className="ed-tag">
            {editing === null
              ? `${list.length} added`
              : "Editing entry"}
          </span>
        </div>

        {/* QUICK QUALIFICATIONS */}

        <div className="ed-suggestions">
          <span>Quick qualifications</span>

          <div>
            {suggestions.map((value) => (
              <button
                type="button"
                key={value}
                className={
                  draft.degree === value
                    ? "is-selected"
                    : ""
                }
                aria-pressed={draft.degree === value}
                onClick={() => update("degree", value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        {/* INPUT FIELDS */}

        <div className="ed-grid">
          {fields.map((field) => {
            const Icon = field.icon;
            const isYear = field.key.endsWith("Year");

            return (
              <div
                className={`ed-field ${
                  field.wide ? "ed-wide" : ""
                }`}
                key={field.key}
              >
                <label htmlFor={`ed-${field.key}`}>
                  {field.label}

                  {field.required && (
                    <span className="ed-required"> *</span>
                  )}
                </label>

                <div className="ed-input">
                  <Icon aria-hidden="true" />

                  <input
                    ref={
                      field.key === "degree"
                        ? degreeRef
                        : undefined
                    }
                    id={`ed-${field.key}`}
                    value={draft[field.key]}
                    placeholder={field.placeholder}
                    required={field.required}
                    disabled={
                      field.key === "endYear" && current
                    }
                    inputMode={
                      isYear ? "numeric" : "text"
                    }
                    maxLength={
                      isYear ? 4 : undefined
                    }
                    onChange={(e) =>
                      update(
                        field.key,
                        isYear
                          ? e.target.value.replace(/\D/g, "")
                          : e.target.value
                      )
                    }
                  />
                </div>

                {field.key === "cgpa" && (
                  <small>
                    Include the grading scale, such as
                    8.2/10, 3.5/4, 85% or A+.
                  </small>
                )}
              </div>
            );
          })}

          {/* CURRENTLY STUDYING */}

          <label className="ed-check ed-wide">
            <input
              type="checkbox"
              checked={current}
              onChange={(e) => {
                setCurrent(e.target.checked);

                if (e.target.checked) {
                  update("endYear", "");
                }

                setError("");
                setMessage("");
              }}
            />

            <div>
              <span>Currently studying</span>
              <small>
                I am still pursuing this qualification.
              </small>
            </div>
          </label>
        </div>

        {/* VALIDATION */}

        {error && (
          <p className="ed-error" role="alert">
            <FiInfo />
            {error}
          </p>
        )}

        {/* FORM ACTIONS */}

        <div className="ed-actions ed-form-actions">
          <button className="ed-primary" type="submit">
            {editing === null ? <FiPlus /> : <FiCheck />}

            {editing === null
              ? "Add Education"
              : "Save Entry"}
          </button>

          {editing !== null && (
            <button
              type="button"
              onClick={() => {
                reset();
                setMessage("");
              }}
            >
              <FiX />
              Cancel
            </button>
          )}
        </div>

        <small className="ed-hint">
          <FiInfo />
          Use the builder's Save Changes or Save Draft
          button to save to the database.
        </small>
      </form>

      {/* SUCCESS MESSAGE */}

      {message && (
        <motion.p
          className="ed-message"
          role="status"
          initial={
            reduced ? false : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
        >
          <FiCheckCircle />
          {message}
        </motion.p>
      )}

      {/* EDUCATION HISTORY */}

      <div className="ed-heading ed-history-heading">
        <div>
          <h2>Education history</h2>
          <p>Manage and reorder your qualifications.</p>
        </div>

        <span className="ed-tag">
          {list.length} total
        </span>
      </div>

      {/* EMPTY STATE */}

      {!list.length && (
        <div className="ed-panel ed-empty">
          <div className="ed-empty-icon">
            <FiBookOpen />
          </div>

          <h3>No education added yet</h3>

          <p>
            Add your first academic qualification above.
          </p>

          <button
            type="button"
            onClick={() => {
              formRef.current?.scrollIntoView({
                behavior: reduced ? "auto" : "smooth",
                block: "start",
              });

              degreeRef.current?.focus({
                preventScroll: true,
              });
            }}
          >
            <FiPlus />
            Add qualification
          </button>
        </div>
      )}

      {/* EDUCATION ENTRIES */}

      <div className="ed-list">
        {list.map((item, i) => (
          <motion.article
            className={`ed-panel ed-entry ${
              editing === i ? "is-editing" : ""
            }`}
            key={item._id || i}
            initial={
              reduced ? false : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.25,
            }}
          >
            <div className="ed-entry-top">
              <span className="ed-icon">
                <FiBook />
              </span>

              <div className="ed-entry-title">
                <h3>{item.degree}</h3>

                {item.college && <p>{item.college}</p>}
              </div>

              {ongoing(item) && (
                <span className="ed-tag ed-studying">
                  <span />
                  Studying
                </span>
              )}
            </div>

            {/* ENTRY DETAILS */}

            <div className="ed-meta">
              {(item.startYear || item.endYear) && (
                <span>
                  <FiCalendar />

                  {item.startYear || "Not specified"}
                  {" — "}
                  {item.endYear || "Present"}
                </span>
              )}

              {item.location && (
                <span>
                  <FiMapPin />
                  {item.location}
                </span>
              )}

              {item.cgpa && (
                <span>
                  <FiAward />
                  {item.cgpa}
                </span>
              )}
            </div>

            {/* ENTRY ACTIONS */}

            <div className="ed-actions ed-entry-actions">
              <button
                type="button"
                disabled={editing !== null}
                onClick={() => edit(i)}
              >
                <FiEdit2 />
                Edit
              </button>

              <button
                type="button"
                disabled={editing !== null}
                onClick={() => duplicate(i)}
              >
                <FiCopy />
                Duplicate
              </button>

              <div className="ed-reorder">
                <button
                  type="button"
                  disabled={editing !== null || i === 0}
                  onClick={() => move(i, -1)}
                  aria-label="Move education up"
                  title="Move up"
                >
                  <FiArrowUp />
                </button>

                <button
                  type="button"
                  disabled={
                    editing !== null ||
                    i === list.length - 1
                  }
                  onClick={() => move(i, 1)}
                  aria-label="Move education down"
                  title="Move down"
                >
                  <FiArrowDown />
                </button>
              </div>

              <button
                type="button"
                className="ed-delete"
                disabled={editing !== null}
                onClick={() => remove(i)}
              >
                <FiTrash2 />
                Delete
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
