
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiCheck,
  FiX,
  FiCopy,
  FiArrowUp,
  FiArrowDown,
  FiClock,
  FiLayers,
  FiHome,
  FiInfo,
  FiCheckCircle,
} from "react-icons/fi";

import "./ExperienceEditor.css";

const empty = {
  company: "",
  jobTitle: "",
  location: "",
  startDate: "",
  endDate: "",
  description: "",
};

const clean = (item) =>
  Object.fromEntries(
    Object.keys(empty).map((key) => [
      key,
      String(item?.[key] ?? "").trim(),
    ])
  );

const validMonth = (value) =>
  /^\d{4}-(0[1-9]|1[0-2])$/.test(value || "");

const monthLabel = (value) =>
  validMonth(value)
    ? new Date(`${value}-01T00:00:00`).toLocaleDateString(
        "en-US",
        {
          month: "short",
          year: "numeric",
        }
      )
    : value || "Not specified";

const current = (item) =>
  Boolean(
    item.startDate &&
      (!item.endDate || item.endDate === "Present")
  );

function duration(item) {
  if (!validMonth(item.startDate)) return "";

  const now = new Date();

  const end = current(item)
    ? `${now.getFullYear()}-${String(
        now.getMonth() + 1
      ).padStart(2, "0")}`
    : item.endDate;

  if (!validMonth(end)) return "";

  const [sy, sm] = item.startDate.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);

  const months = (ey - sy) * 12 + em - sm + 1;

  if (months < 1) return "";

  return [
    Math.floor(months / 12)
      ? `${Math.floor(months / 12)} yr`
      : "",
    months % 12 ? `${months % 12} mo` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

const fields = [
  {
    name: "jobTitle",
    label: "Job Title",
    placeholder: "e.g. Software Developer Intern",
    icon: FiBriefcase,
    required: true,
  },
  {
    name: "company",
    label: "Company Name",
    placeholder: "Enter company name",
    icon: FiHome,
    required: true,
  },
  {
    name: "location",
    label: "Location",
    placeholder: "e.g. Hyderabad, India",
    icon: FiMapPin,
    wide: true,
  },
];

export default function ExperienceEditor({
  portfolio,
  setPortfolio,
}) {
  const items = Array.isArray(portfolio.experiences)
    ? portfolio.experiences
    : [];

  const [draft, setDraft] = useState({ ...empty });
  const [working, setWorking] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const formRef = useRef(null);
  const titleRef = useRef(null);

  const reduced = useReducedMotion();

  const now = new Date();

  const today = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}`;

  /* NOTIFICATIONS */

  const notify = (text, bad = false) => {
    setMessage(text);
    setError(bad);
  };

  /* RESET FORM */

  const reset = () => {
    setDraft({ ...empty });
    setWorking(false);
    setEditing(null);
    notify("");
  };

  /* UPDATE FIELD */

  const change = (event) => {
    const { name, value } = event.target;

    setDraft((prev) => ({
      ...prev,
      [name]: value,
    }));

    notify("");
  };

  /* UPDATE PORTFOLIO */

  const update = (fn) =>
    setPortfolio((prev) => ({
      ...prev,
      experiences: fn(
        Array.isArray(prev.experiences)
          ? prev.experiences
          : []
      ),
    }));

  /* FOCUS FORM */

  const focusForm = () => {
    formRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    titleRef.current?.focus({
      preventScroll: true,
    });
  };

  /* SAVE EXPERIENCE */

  const save = (event) => {
    event.preventDefault();

    const item = clean(draft);

    if (!item.jobTitle || !item.company) {
      notify(
        "Job title and company are required.",
        true
      );

      if (!item.jobTitle) {
        titleRef.current?.focus();
      }

      return;
    }

    if (
      !validMonth(item.startDate) ||
      item.startDate > today
    ) {
      return notify(
        "Choose a valid start month that is not in the future.",
        true
      );
    }

    if (working) {
      item.endDate = "";
    } else if (
      !validMonth(item.endDate) ||
      item.endDate < item.startDate ||
      item.endDate > today
    ) {
      return notify(
        "Choose a valid end month, or select Currently working.",
        true
      );
    }

    const isEditing = editing !== null;

    update((list) =>
      !isEditing
        ? [...list, item]
        : list.map((entry, index) =>
            index === editing
              ? { ...entry, ...item }
              : entry
          )
    );

    reset();

    notify(
      isEditing
        ? "Experience updated in your portfolio draft."
        : "Experience added to your portfolio draft."
    );
  };

  /* EDIT EXPERIENCE */

  const edit = (index) => {
    const item = items[index];

    setDraft({
      ...clean(item),
      endDate: current(item)
        ? ""
        : item.endDate || "",
    });

    setWorking(current(item));
    setEditing(index);

    notify("");
    focusForm();
  };

  /* DELETE EXPERIENCE */

  const remove = (index) => {
    if (!window.confirm("Delete this experience?")) {
      return;
    }

    update((list) =>
      list.filter((_, i) => i !== index)
    );

    if (editing === index) {
      reset();
    } else if (
      editing !== null &&
      editing > index
    ) {
      setEditing(editing - 1);
    }

    notify("Experience removed from your draft.");
  };

  /* REORDER EXPERIENCE */

  const move = (index, step) => {
    const target = index + step;

    if (target < 0 || target >= items.length) {
      return;
    }

    update((list) => {
      const next = [...list];

      [next[index], next[target]] = [
        next[target],
        next[index],
      ];

      return next;
    });

    if (editing === index) {
      setEditing(target);
    } else if (editing === target) {
      setEditing(index);
    }
  };

  /* DUPLICATE EXPERIENCE */

  const duplicate = (index) => {
    update((list) => [
      ...list,
      clean(list[index]),
    ]);

    notify("Experience duplicated in your draft.");
  };

  /* STATISTICS */

  const stats = [
    {
      label: "Experiences",
      value: items.length,
      icon: FiBriefcase,
    },
    {
      label: "Current roles",
      value: items.filter(current).length,
      icon: FiClock,
    },
    {
      label: "Companies",
      value: new Set(
        items
          .map((item) =>
            String(item.company || "")
              .trim()
              .toLowerCase()
          )
          .filter(Boolean)
      ).size,
      icon: FiHome,
    },
  ];

  const draftDuration =
    working || draft.endDate
      ? duration({
          ...draft,
          endDate: working ? "" : draft.endDate,
        })
      : "";

  return (
    <motion.div
      className="experience-editor"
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

      <header className="ee-header">
        <div className="ee-icon">
          <FiBriefcase />
        </div>

        <div>
          <h1>Work Experience</h1>

          <p>
            Showcase your roles, internships and
            professional achievements.
          </p>
        </div>
      </header>

      {/* STATISTICS */}

      <div className="ee-stats">
        {stats.map(({ label, value, icon: Icon }) => (
          <div className="ee-stat" key={label}>
            <div className="ee-stat-label">
              <Icon />
              <span>{label}</span>
            </div>

            <strong>{value}</strong>
          </div>
        ))}
      </div>

      {/* EXPERIENCE FORM */}

      <form
        className="ee-card ee-form-card"
        ref={formRef}
        onSubmit={save}
        noValidate
      >
        <div className="ee-heading">
          <div>
            <h2>
              {editing === null
                ? "Add experience"
                : "Edit experience"}
            </h2>

            <p>
              Describe your role and professional
              contributions.
            </p>
          </div>

          <span className="ee-tag">
            {editing === null
              ? `${items.length} added`
              : "Editing entry"}
          </span>
        </div>

        <div className="ee-form">
          {fields.map((field) => {
            const Icon = field.icon;

            return (
              <div
                className={`ee-field ${
                  field.wide ? "ee-wide" : ""
                }`}
                key={field.name}
              >
                <label htmlFor={`ee-${field.name}`}>
                  {field.label}

                  {field.required && (
                    <span className="ee-required">
                      {" "}*
                    </span>
                  )}
                </label>

                <div className="ee-input">
                  <Icon aria-hidden="true" />

                  <input
                    ref={
                      field.name === "jobTitle"
                        ? titleRef
                        : undefined
                    }
                    id={`ee-${field.name}`}
                    name={field.name}
                    value={draft[field.name] || ""}
                    placeholder={field.placeholder}
                    required={field.required}
                    onChange={change}
                  />
                </div>
              </div>
            );
          })}

          {/* START DATE */}

          <div className="ee-field">
            <label htmlFor="ee-startDate">
              Start month *
            </label>

            <div className="ee-input">
              <FiCalendar aria-hidden="true" />

              <input
                id="ee-startDate"
                type="month"
                name="startDate"
                max={today}
                required
                value={draft.startDate || ""}
                onChange={change}
              />
            </div>
          </div>

          {/* END DATE */}

          <div className="ee-field">
            <label htmlFor="ee-endDate">
              End month {!working && "*"}
            </label>

            <div className="ee-input">
              <FiCalendar aria-hidden="true" />

              <input
                id="ee-endDate"
                type="month"
                name="endDate"
                min={draft.startDate || undefined}
                max={today}
                disabled={working}
                required={!working}
                value={working ? "" : draft.endDate || ""}
                onChange={change}
              />
            </div>
          </div>

          {/* CURRENTLY WORKING */}

          <label className="ee-wide ee-check">
            <input
              type="checkbox"
              checked={working}
              onChange={(event) => {
                setWorking(event.target.checked);
                notify("");
              }}
            />

            <div>
              <span>Currently working here</span>

              <small>
                This is an ongoing professional role.
              </small>
            </div>
          </label>

          {/* DURATION */}

          {draftDuration && (
            <div className="ee-wide ee-duration">
              <FiClock />

              <span>Approximate duration</span>

              <strong>{draftDuration}</strong>
            </div>
          )}

          {/* DESCRIPTION */}

          <div className="ee-wide ee-field">
            <label htmlFor="ee-description">
              Responsibilities & Achievements
            </label>

            <textarea
              id="ee-description"
              name="description"
              rows={5}
              value={draft.description || ""}
              onChange={change}
              placeholder="Describe your responsibilities, technologies used and measurable achievements."
            />

            <div className="ee-field-footer">
              <small>
                Highlight your contributions and impact.
              </small>

              <small className="ee-character-count">
                {String(
                  draft.description || ""
                ).length.toLocaleString()} characters
              </small>
            </div>
          </div>
        </div>

        {/* FORM ACTIONS */}

        <div className="ee-actions ee-form-actions">
          <button
            type="submit"
            className="ee-primary"
          >
            {editing === null
              ? <FiPlus />
              : <FiCheck />}

            {editing === null
              ? "Add Experience"
              : "Save Entry"}
          </button>

          <button type="button" onClick={reset}>
            <FiX />

            {editing === null ? "Clear" : "Cancel"}
          </button>
        </div>

        <small className="ee-hint">
          <FiInfo />

          Use the builder's Save Draft or Save Changes
          button to save your portfolio to the database.
        </small>

        {/* NOTIFICATION */}

        {message && (
          <motion.p
            className={`ee-message ${
              error ? "is-error" : "is-success"
            }`}
            role={error ? "alert" : "status"}
            initial={
              reduced ? false : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
          >
            {error ? <FiInfo /> : <FiCheckCircle />}

            {message}
          </motion.p>
        )}
      </form>

      {/* EXPERIENCE HISTORY */}

      <div className="ee-heading ee-history-heading">
        <div>
          <h2>Experience history</h2>

          <p>
            Manage and reorder your professional journey.
          </p>
        </div>

        <span className="ee-tag">
          {items.length} total
        </span>
      </div>

      {/* EMPTY STATE */}

      {!items.length && (
        <div className="ee-card ee-empty">
          <div className="ee-empty-icon">
            <FiBriefcase />
          </div>

          <h3>No experience added yet</h3>

          <p>
            Add an internship or professional role
            to get started.
          </p>

          <button type="button" onClick={focusForm}>
            <FiPlus />
            Add experience
          </button>
        </div>
      )}

      {/* EXPERIENCE ENTRIES */}

      <div className="ee-list">
        {items.map((item, index) => (
          <motion.article
            className={`ee-card ee-entry ${
              editing === index ? "is-editing" : ""
            }`}
            key={item._id || index}
            initial={
              reduced
                ? false
                : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.25,
            }}
          >
            <div className="ee-entry-head">
              <div className="ee-company">
                <FiHome />
              </div>

              <div className="ee-role">
                <small>
                  EXPERIENCE{" "}
                  {String(index + 1).padStart(2, "0")}
                </small>

                <h3>{item.jobTitle}</h3>

                <p>{item.company}</p>
              </div>

              <span
                className={`ee-status ${
                  current(item) ? "is-current" : ""
                }`}
              >
                <span className="ee-status-dot" />

                {current(item)
                  ? "Current"
                  : item.endDate
                    ? "Previous"
                    : "Dates not set"}
              </span>
            </div>

            {/* METADATA */}

            <div className="ee-meta">
              <span>
                <FiCalendar />

                {monthLabel(item.startDate)}
                {" — "}
                {current(item)
                  ? "Present"
                  : monthLabel(item.endDate)}
              </span>

              {duration(item) && (
                <span>
                  <FiClock />
                  {duration(item)}
                </span>
              )}

              {item.location && (
                <span>
                  <FiMapPin />
                  {item.location}
                </span>
              )}
            </div>

            {/* DESCRIPTION */}

            {item.description && (
              <p className="ee-description">
                {item.description}
              </p>
            )}

            {/* ENTRY ACTIONS */}

            <div className="ee-actions ee-entry-actions">
              <button
                type="button"
                disabled={editing !== null}
                onClick={() => edit(index)}
              >
                <FiEdit2 />
                Edit
              </button>

              <button
                type="button"
                disabled={editing !== null}
                onClick={() => duplicate(index)}
              >
                <FiCopy />
                Duplicate
              </button>

              <div className="ee-reorder">
                <button
                  type="button"
                  disabled={
                    editing !== null || index === 0
                  }
                  onClick={() => move(index, -1)}
                  aria-label="Move experience up"
                  title="Move up"
                >
                  <FiArrowUp />
                </button>

                <button
                  type="button"
                  disabled={
                    editing !== null ||
                    index === items.length - 1
                  }
                  onClick={() => move(index, 1)}
                  aria-label="Move experience down"
                  title="Move down"
                >
                  <FiArrowDown />
                </button>
              </div>

              <button
                type="button"
                className="ee-delete"
                disabled={editing !== null}
                onClick={() => remove(index)}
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


