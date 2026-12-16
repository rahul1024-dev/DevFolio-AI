

import {

  useEffect,

  useRef,

  useState,

} from "react";



import { useNavigate } from "react-router-dom";

import html2canvas from "html2canvas";

import { jsPDF } from "jspdf";



import "./ResumePreview.css";



import Professional from "./Professional";

import ClassicProfessional from "./ClassicProfessional";

import BoldCorporate from "./BoldCorporate";

import ModernTimeline from "./ModernTimeline";

import CreativeTwoColumn from "./CreativeTwoColumn";

import ElegantMinimal from "./ElegantMinimal";

import PhotoResume from "./PhotoResume";

import ATSClassic from "./ATSClassic";

import ExecutiveTwoColumn from "./ExecutiveTwoColumn";



import {

  normalizeResume,

  bulletItems,

  dateRange,

} from "./ResumeDesigns";



/* =========================================================

   DevFolio-AI | RESUME STUDIO

   File: ResumePreview.jsx

========================================================= */



const A4_WIDTH = 794;

const A4_HEIGHT = 1123;



/* =========================================================

   RESUME TEMPLATES

========================================================= */



const TEMPLATES = [

  {

    id: "professional",

    name: "Professional",

    Component: Professional,

  },

  {

    id: "classic-professional",

    name: "Classic Professional",

    Component: ClassicProfessional,

  },

  {

    id: "bold-corporate",

    name: "Bold Corporate",

    Component: BoldCorporate,

  },

  {

    id: "modern-timeline",

    name: "Modern Timeline",

    Component: ModernTimeline,

  },

  {

    id: "creative-two-column",

    name: "Creative Two-Column",

    Component: CreativeTwoColumn,

  },

  {

    id: "elegant-minimal",

    name: "Elegant Minimal",

    Component: ElegantMinimal,

  },

  {

    id: "photo-resume",

    name: "Photo Resume",

    Component: PhotoResume,

  },

  {

    id: "ats-classic",

    name: "ATS Classic",

    Component: ATSClassic,

  },

  {

    id: "executive-two-column",

    name: "Executive Two-Column",

    Component: ExecutiveTwoColumn,

  },

];



/* =========================================================

   ACCOUNT-SPECIFIC STORAGE

========================================================= */



function getCurrentUserId() {

  const token = localStorage.getItem("token");



  if (!token) return null;



  try {

    const payload = token.split(".")[1];



    if (!payload) return null;



    const base64 = payload

      .replace(/-/g, "+")

      .replace(/_/g, "/");



    const padded =

      base64 +

      "=".repeat((4 - (base64.length % 4)) % 4);



    const decoded = JSON.parse(atob(padded));



    return (

      decoded.id ||

      decoded.userId ||

      decoded._id ||

      decoded.sub ||

      null

    );

  } catch (error) {

    console.error("Unable to read user ID:", error);

    return null;

  }

}



function getResumeStorageKey() {

  const userId = getCurrentUserId();



  return userId ? `resumeData_${userId}` : null;

}



function getResumeThemeStorageKey() {

  const userId = getCurrentUserId();



  return userId ? `resumeTheme_${userId}` : null;

}



/* =========================================================

   FILE NAME HELPER

========================================================= */



function getSafeFileName(value) {

  return (

    String(value || "Resume")

      .trim()

      .replace(/[^a-zA-Z0-9]+/g, "_")

      .replace(/^_+|_+$/g, "") || "Resume"

  );

}



/* =========================================================

   ATS TEXT PDF HELPERS

========================================================= */



function cleanSummary(value) {

  return String(value || "")

    .replace(/^\s{0,3}#{1,6}\s*(?:professional\s+summary|summary|profile)\s*:?\s*$/gim, "")

    .replace(/^\s*\*{1,2}\s*(?:professional\s+summary|summary|profile)\s*\*{1,2}\s*:?\s*$/gim, "")

    .trim();

}



function createATSPDF(data) {

  const resume = normalizeResume(data);

  resume.summary = cleanSummary(resume.summary);



  const pdf = new jsPDF({

    orientation: "portrait",

    unit: "mm",

    format: "a4",

    compress: true,

  });



  const margin = 16;

  const pageWidth = 210;

  const pageHeight = 297;

  const contentWidth = pageWidth - margin * 2;



  let y = 18;



  const ensureSpace = (height = 8) => {

    if (y + height > pageHeight - 16) {

      pdf.addPage();

      y = 18;

    }

  };



  const addText = (

    value,

    {

      size = 10,

      bold = false,

      color = 35,

      gap = 2,

      indent = 0,

      lineHeight = 5,

      align = "left",

    } = {}

  ) => {

    if (value === null || value === undefined) {

      return;

    }



    const text = String(value).trim();



    if (!text) return;



    pdf.setFont("helvetica", bold ? "bold" : "normal");

    pdf.setFontSize(size);

    pdf.setTextColor(color, color, color);



    const width = contentWidth - indent;



    const lines = pdf.splitTextToSize(text, width);



    const blockHeight = lines.length * lineHeight;



    ensureSpace(blockHeight + gap);



    pdf.text(lines, margin + indent, y, {

      align,

      maxWidth: width,

    });



    y += blockHeight + gap;

  };



  const addSection = (title) => {

    ensureSpace(14);



    y += 3;



    pdf.setFont("helvetica", "bold");

    pdf.setFontSize(11);

    pdf.setTextColor(20, 20, 20);



    pdf.text(title.toUpperCase(), margin, y);



    y += 2;



    pdf.setDrawColor(40, 40, 40);

    pdf.setLineWidth(0.3);



    pdf.line(

      margin,

      y,

      pageWidth - margin,

      y

    );



    y += 7;

  };



  const addBullets = (items) => {

    bulletItems(items).forEach((bullet) => {

      addText(`- ${bullet}`, {

        size: 9.5,

        indent: 3,

        lineHeight: 5,

        gap: 1,

      });

    });

  };



  /* HEADER */



  if (resume.fullName) {

    pdf.setFont("helvetica", "bold");

    pdf.setFontSize(19);

    pdf.setTextColor(15, 15, 15);



    const nameLines = pdf.splitTextToSize(

      resume.fullName.toUpperCase(),

      contentWidth

    );



    nameLines.forEach((line) => {

      ensureSpace(8);

      pdf.text(line, pageWidth / 2, y, {

        align: "center",

      });

      y += 8;

    });

  }



  if (resume.title) {

    pdf.setFont("helvetica", "normal");

    pdf.setFontSize(11);



    const titleLines = pdf.splitTextToSize(

      resume.title,

      contentWidth

    );



    titleLines.forEach((line) => {

      ensureSpace(6);

      pdf.text(line, pageWidth / 2, y, {

        align: "center",

      });

      y += 6;

    });

  }



  const contacts = [

    resume.email,

    resume.phone,

    resume.location,

    resume.linkedin,

    resume.github,

    resume.portfolio,

  ].filter(Boolean);



  if (contacts.length > 0) {

    y += 2;



    pdf.setFont("helvetica", "normal");

    pdf.setFontSize(8.5);



    const contactLines = pdf.splitTextToSize(

      contacts.join(" | "),

      contentWidth

    );



    contactLines.forEach((line) => {

      ensureSpace(5);



      pdf.text(line, pageWidth / 2, y, {

        align: "center",

      });



      y += 5;

    });

  }



  y += 4;



  /* SUMMARY */



  if (resume.summary) {

    addSection("Professional Summary");



    addText(resume.summary, {

      size: 9.5,

      lineHeight: 5.2,

    });

  }



  /* EXPERIENCE */



  if (resume.experience.length > 0) {

    addSection("Professional Experience");



    resume.experience.forEach((item) => {

      const dates = dateRange(

        item.startDate,

        item.endDate,

        item.current

      );



      addText(

        [item.role, item.company]

          .filter(Boolean)

          .join(" - "),

        {

          size: 10,

          bold: true,

          gap: 1,

        }

      );



      if (dates || item.location) {

        addText(

          [dates, item.location]

            .filter(Boolean)

            .join(" | "),

          {

            size: 8.5,

            color: 80,

            gap: 2,

          }

        );

      }



      addBullets(item.bullets);



      y += 3;

    });

  }



  /* EDUCATION */



  if (resume.education.length > 0) {

    addSection("Education");



    resume.education.forEach((item) => {

      addText(item.degree, {

        size: 10,

        bold: true,

        gap: 1,

      });



      addText(

        [

          item.institution,

          dateRange(item.startDate, item.endDate),

        ]

          .filter(Boolean)

          .join(" | "),

        {

          size: 9,

          gap: 1,

        }

      );



      if (item.branch) {

        addText(item.branch, {

          size: 9,

          gap: 1,

        });

      }



      if (item.cgpa) {

        addText(`CGPA: ${item.cgpa}`, {

          size: 9,

          gap: 2,

        });

      }



      y += 2;

    });

  }



  /* SKILLS */



  const skillGroups = [

    ["Technical Skills", resume.technicalSkills],

    ["Tools & Technologies", resume.toolSkills],

    ["Core Skills", resume.coreSkills],

  ].filter(([, items]) => items.length > 0);



  if (skillGroups.length > 0) {

    addSection("Skills");



    skillGroups.forEach(([label, items]) => {

      addText(`${label}: ${items.join(", ")}`, {

        size: 9.5,

        gap: 2,

      });

    });

  }



  /* PROJECTS */



  if (resume.projects.length > 0) {

    addSection("Projects");



    resume.projects.forEach((item) => {

      addText(item.name, {

        size: 10,

        bold: true,

        gap: 1,

      });



      const technologies = Array.isArray(

        item.technologies

      )

        ? item.technologies.filter(Boolean).join(", ")

        : item.technologies;



      if (technologies) {

        addText(`Technologies: ${technologies}`, {

          size: 9,

          gap: 1,

        });

      }



      if (item.description) {

        addText(item.description, {

          size: 9.5,

          gap: 2,

        });

      }



      addBullets(item.bullets);



      y += 3;

    });

  }



  /* CERTIFICATIONS */



  if (resume.certifications.length > 0) {

    addSection("Certifications");



    resume.certifications.forEach((item) => {

      addText(

        [

          item.name,

          item.issuer,

          item.year,

        ]

          .filter(Boolean)

          .join(" | "),

        {

          size: 9.5,

          gap: 2,

        }

      );

    });

  }



  /* ACHIEVEMENTS */



  if (resume.achievements.length > 0) {

    addSection("Achievements");



    addBullets(resume.achievements);

  }



  /* LANGUAGES */



  if (resume.languages.length > 0) {

    addSection("Languages");



    addText(resume.languages.join(", "), {

      size: 9.5,

    });

  }



  return pdf;

}



/* =========================================================

   MAIN COMPONENT

========================================================= */



function ResumePreview() {

  const navigate = useNavigate();



  const resumePreviewRef = useRef(null);

  const previewViewportRef = useRef(null);



  const [resume, setResume] = useState(null);

  const [theme, setTheme] = useState("professional");



  const [isDownloading, setIsDownloading] = useState(false);

  const [notice, setNotice] = useState("");



  const [zoom, setZoom] = useState(null);

  const [fitScale, setFitScale] = useState(0.7);

  const [paperHeight, setPaperHeight] = useState(A4_HEIGHT);

  const effectiveScale = zoom ?? fitScale;



  /* =====================================================

     LOAD SAVED RESUME

  ===================================================== */



  useEffect(() => {

    const resumeKey = getResumeStorageKey();

    const themeKey = getResumeThemeStorageKey();



    if (!resumeKey) {

      setResume(null);

      return;

    }



    const savedResume = localStorage.getItem(resumeKey);

    const savedTheme = themeKey

      ? localStorage.getItem(themeKey)

      : null;



    if (!savedResume) {

      setResume(null);

      return;

    }



    try {

      const parsedResume = JSON.parse(savedResume);



      const requestedTheme = String(

        parsedResume.theme ||

          savedTheme ||

          "professional"

      ).toLowerCase();



      const validTheme = TEMPLATES.some(

        (item) => item.id === requestedTheme

      )

        ? requestedTheme

        : "professional";



      setResume(parsedResume);

      setTheme(validTheme);

    } catch (error) {

      console.error("Unable to load resume:", error);

      setResume(null);

    }

  }, []);



  /* =====================================================

     FIT TO WIDTH; VERTICAL SCROLL REMAINS AVAILABLE

  ===================================================== */

  useEffect(() => {

    if (!resume) return;

    const viewport = previewViewportRef.current;

    const paper = resumePreviewRef.current;

    if (!viewport || !paper) return;

    const measure = () => {

      const available = Math.max(1, viewport.clientWidth - 64);

      const nextFit = Math.min(1, Math.max(0.2, available / A4_WIDTH));

      setFitScale(old => Math.abs(old - nextFit) < 0.005 ? old : nextFit);

      const nextHeight = Math.max(A4_HEIGHT, paper.scrollHeight);

      setPaperHeight(old => old === nextHeight ? old : nextHeight);

    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(viewport);

    observer.observe(paper);

    window.addEventListener("resize", measure);

    return () => {

      observer.disconnect();

      window.removeEventListener("resize", measure);

    };

  }, [resume, theme]);

  const zoomIn = () => setZoom(Math.min(1.5, Math.round((effectiveScale + 0.1) * 100) / 100));

  const zoomOut = () => setZoom(Math.max(0.25, Math.round((effectiveScale - 0.1) * 100) / 100));

  const fitToWidth = () => setZoom(null);



  /* =====================================================

     CHANGE TEMPLATE

  ===================================================== */



  const changeTheme = (selectedTheme) => {

    if (!resume || isDownloading) return;



    const selected = TEMPLATES.find(

      (item) => item.id === selectedTheme

    );



    if (!selected) return;



    const updatedResume = {

      ...resume,

      theme: selectedTheme,

    };



    setTheme(selectedTheme);

    setResume(updatedResume);



    const resumeKey = getResumeStorageKey();

    const themeKey = getResumeThemeStorageKey();



    if (resumeKey) {

      localStorage.setItem(

        resumeKey,

        JSON.stringify(updatedResume)

      );

    }



    if (themeKey) {

      localStorage.setItem(

        themeKey,

        selectedTheme

      );

    }

  };



  const openEditResume = () => {

    const resumeId = resume?._id || resume?.id;

    if (resumeId) {

      navigate(`/edit/${resumeId}`);

    } else {

      navigate("/resume");

    }

  };



  /* =====================================================

     DOWNLOAD PDF

  ===================================================== */



  const downloadSelectedTheme = async () => {

    const element = resumePreviewRef.current;



    if (!element || !resume || isDownloading) return;



    try {

      setIsDownloading(true);

      setNotice("");



      const selected = TEMPLATES.find(

        (item) => item.id === theme

      );



      const safeName = getSafeFileName(

        resume.fullName

      );



      const themeName = getSafeFileName(

        selected?.name || "Professional"

      );



      const fileName =

        `${safeName}_${themeName}_Resume.pdf`;



      /* ATS CLASSIC: TEXT-BASED PDF */



      if (theme === "ats-classic") {

        const pdf = createATSPDF(resume);



        pdf.save(fileName);

        return;

      }



      /* OTHER THEMES: VISUAL PDF */



      await document.fonts.ready;



      const images = Array.from(

        element.querySelectorAll("img")

      );



      await Promise.all(

        images.map((img) => {

          if (img.complete) return Promise.resolve();



          return new Promise((resolve) => {

            img.addEventListener("load", resolve, {

              once: true,

            });



            img.addEventListener("error", resolve, {

              once: true,

            });

          });

        })

      );



      const naturalWidth = Math.max(

        A4_WIDTH,

        element.scrollWidth

      );



      const naturalHeight = Math.max(

        A4_HEIGHT,

        element.scrollHeight

      );



      const canvas = await html2canvas(element, {

        scale: 2,

        useCORS: true,

        allowTaint: false,

        backgroundColor: "#ffffff",

        logging: false,

        imageTimeout: 15000,

        windowWidth: naturalWidth,

        windowHeight: naturalHeight,



        onclone: (clonedDocument) => {

          const clonedPaper =

            clonedDocument.querySelector(

              ".rp-resume-document"

            );



          if (clonedPaper) {

            clonedPaper.style.transform = "none";

            clonedPaper.style.position = "relative";

            clonedPaper.style.left = "0";

            clonedPaper.style.top = "0";

          }



          const clonedViewport =

            clonedDocument.querySelector(

              ".rp-preview-viewport"

            );



          if (clonedViewport) {

            clonedViewport.style.overflow = "visible";

          }



          const clonedStage =

            clonedDocument.querySelector(

              ".rp-preview-stage"

            );



          if (clonedStage) {

            clonedStage.style.overflow = "visible";

            clonedStage.style.width =

              `${naturalWidth}px`;



            clonedStage.style.height =

              `${naturalHeight}px`;

          }

        },

      });



      const pdf = new jsPDF({

        orientation: "portrait",

        unit: "mm",

        format: "a4",

        compress: true,

      });



      const pdfWidth = 210;

      const pdfHeight = 297;



      const pageHeightPx =

        (canvas.width * pdfHeight) / pdfWidth;



      



      // Prefer breaking between visible content blocks rather than through text.

      const rootRect = element.getBoundingClientRect();

      const ratio = canvas.width / naturalWidth;

      const candidateBreaks = Array.from(element.querySelectorAll(

        "section, article, li, p, h1, h2, h3, h4, .resume-section, .resume-item"

      )).map(node => Math.round(((node.getBoundingClientRect().top - rootRect.top) / effectiveScale) * ratio))

        .filter(value => value > 0 && value < canvas.height)

        .sort((a, b) => a - b);

      let sourceY = 0;

      let pageIndex = 0;

      while (sourceY < canvas.height - 3) {

        const targetEnd = Math.min(canvas.height, Math.floor(sourceY + pageHeightPx));

        let sourceEndY = targetEnd;

        if (targetEnd < canvas.height) {

          const safeBreak = candidateBreaks.filter(value =>

            value > sourceY + pageHeightPx * 0.65 && value <= targetEnd - 8

          ).pop();

          if (safeBreak) sourceEndY = safeBreak;

        }

        const sliceHeight = sourceEndY - sourceY;

        if (sliceHeight <= 0) break;

        const pageCanvas = document.createElement("canvas");

        pageCanvas.width = canvas.width;

        pageCanvas.height = sliceHeight;

        const context = pageCanvas.getContext("2d");

        if (!context) throw new Error("Unable to create PDF page canvas.");

        context.fillStyle = "#ffffff";

        context.fillRect(0, 0, pageCanvas.width, pageCanvas.height);

        context.drawImage(canvas, 0, sourceY, canvas.width, sliceHeight,

          0, 0, canvas.width, sliceHeight);

        if (pageIndex > 0) pdf.addPage();

        const imageData = pageCanvas.toDataURL("image/jpeg", 0.95);

        const imageHeightMm = (sliceHeight * pdfWidth) / canvas.width;

        pdf.addImage(imageData, "JPEG", 0, 0, pdfWidth, imageHeightMm, undefined, "FAST");

        sourceY = sourceEndY;

        pageIndex++;

      }



      pdf.save(fileName);

    } catch (error) {

      console.error(

        "Resume PDF generation failed:",

        error

      );



      setNotice("Unable to generate the PDF. Please try again.");

    } finally {

      setIsDownloading(false);

    }

  };



  /* =====================================================

     NO SAVED RESUME

  ===================================================== */



  if (!resume) {

    return (

      <div className="rp-empty-state">

        <h2>

          No resume found for this account.

        </h2>



        <button

          type="button"

          onClick={() => navigate("/resume")}

        >

          ← Back to Resume Builder

        </button>

      </div>

    );

  }



  /* =====================================================

     SELECTED TEMPLATE

  ===================================================== */



  const displayResume = { ...resume, summary: cleanSummary(resume.summary) };
  const SelectedTemplate =

    TEMPLATES.find(

      (item) => item.id === theme

    )?.Component || Professional;



  /* =====================================================

     PAGE UI

  ===================================================== */



  return (

    <div className="rp-page rp-fit-page">

      <header className="rp-studio-top">

        <div className="rp-studio-heading">

          <span className="rp-studio-kicker">DEVFOLIO-AI</span>

          <h1>Resume Studio</h1>

          <p>Choose a template and preview your resume instantly.</p>

        </div>

        <div className="rp-header-actions">

          <button type="button" className="rp-studio-back" onClick={openEditResume}>← Edit Resume</button>

          <button type="button" className="rp-studio-download" onClick={downloadSelectedTheme} disabled={isDownloading}>

            {isDownloading ? "Generating PDF..." : "↓ Download PDF"}

          </button>

        </div>

      </header>

      {notice && <div className="rp-notice" role="alert">{notice}</div>}

      <div className="rp-studio-body">

        <aside className="rp-studio-tools" aria-label="Resume template selection">

          <div className="rp-studio-tools-heading">

            <strong>Resume templates</strong>

            <span>{TEMPLATES.length} designs</span>

          </div>

          <div className="rp-studio-themes" role="group" aria-label="Resume templates">

            {TEMPLATES.map((item) => (

              <button key={item.id} type="button" className={`rp-studio-theme ${theme === item.id ? "is-active" : ""}`} onClick={() => changeTheme(item.id)} aria-pressed={theme === item.id} disabled={isDownloading}>

                <span className="rp-theme-mini" aria-hidden="true"><i/><i/><i/><i/></span>

                <span className="rp-theme-name">{item.name}</span>

                {theme === item.id && <span className="rp-theme-check" aria-hidden="true">✓</span>}

              </button>

            ))}

          </div>

          <p className="rp-sidebar-hint">Choose any design. Your resume details stay the same.</p>

        </aside>

        <main className="rp-studio" aria-label="Live resume preview">

          <div className="rp-zoom-bar" role="group" aria-label="Resume zoom controls">

            <span>Live A4 preview</span>

            <div className="rp-zoom-actions">

              <button type="button" onClick={zoomOut} aria-label="Zoom out">−</button>

              <strong>{Math.round(effectiveScale * 100)}%</strong>

              <button type="button" onClick={zoomIn} aria-label="Zoom in">+</button>

              <button type="button" onClick={fitToWidth}>Fit width</button>

            </div>

          </div>

          <div className="rp-preview-scroll">

            <div className="rp-preview-viewport" ref={previewViewportRef}>

              <div className="rp-preview-stage" style={{ width: `${A4_WIDTH * effectiveScale}px`, height: `${paperHeight * effectiveScale}px` }}>

                <div className="rp-resume-document" ref={resumePreviewRef} style={{ transform: `scale(${effectiveScale})` }}>

                  <SelectedTemplate data={displayResume}/>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>

  );

}



export default ResumePreview;
