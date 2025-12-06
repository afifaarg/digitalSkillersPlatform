import React, { useState, useRef } from "react";
import html2pdf from "html2pdf.js";

const CVBuilder = () => {
  // Initial data state
  const [data, setData] = useState({
    name: "Jane Doe",
    title: "Frontend Developer",
    email: "jane@example.com",
    phone: "+213 5x xx xx xx",
    location: "Algiers, Algeria",
    website: "",
    summary:
      "Practical frontend developer with X years building responsive web apps. Experienced with JavaScript, React, and modern CSS.",
    photo: null,
    experience: [
      {
        role: "Frontend Developer",
        company: "Company A",
        period: "2022 — Present",
        description:
          "• Built responsive UIs\n• Improved performance by 30%\n• Collaborated with designers and backend.",
      },
    ],
    education: [
      {
        degree: "MSc Software Engineering",
        institution: "USTHB",
        period: "2019 — 2021",
      },
    ],
    skills: ["HTML", "CSS", "JavaScript"],
    languages: "Arabic, French, English",
    certifications: "Certified XYZ",
  });

  const [skillInput, setSkillInput] = useState("");
  const cvAreaRef = useRef(null);

  // Handlers
  const onPhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setData({ ...data, photo: ev.target.result });
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (!trimmedSkill) return;
    setData({
      ...data,
      skills: [...data.skills, trimmedSkill],
    });
    setSkillInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  const addExperience = (index) => {
    const newExp = {
      role: "",
      company: "",
      period: "",
      description: "",
    };
    const updatedExp = [...data.experience];
    updatedExp.splice(index, 0, newExp);
    setData({ ...data, experience: updatedExp });
  };

  const duplicateExperience = (index) => {
    const updatedExp = [...data.experience];
    const duplicate = JSON.parse(JSON.stringify(updatedExp[index]));
    updatedExp.splice(index + 1, 0, duplicate);
    setData({ ...data, experience: updatedExp });
  };

  const removeExperience = (index) => {
    const updatedExp = [...data.experience];
    if (updatedExp.length > 1) {
      updatedExp.splice(index, 1);
      setData({ ...data, experience: updatedExp });
    } else {
      // Reset the only experience entry
      updatedExp[index] = {
        role: "",
        company: "",
        period: "",
        description: "",
      };
      setData({ ...data, experience: updatedExp });
    }
  };

  const addEducation = (index) => {
    const newEd = {
      degree: "",
      institution: "",
      period: "",
    };
    const updatedEd = [...data.education];
    updatedEd.splice(index, 0, newEd);
    setData({ ...data, education: updatedEd });
  };

  const removeEducation = (index) => {
    const updatedEd = [...data.education];
    if (updatedEd.length > 1) {
      updatedEd.splice(index, 1);
      setData({ ...data, education: updatedEd });
    } else {
      // Reset the only education entry
      updatedEd[index] = { degree: "", institution: "", period: "" };
      setData({ ...data, education: updatedEd });
    }
  };

  const updateExperience = (index, field, value) => {
    const updatedExp = [...data.experience];
    updatedExp[index] = { ...updatedExp[index], [field]: value };
    setData({ ...data, experience: updatedExp });
  };

  const updateEducation = (index, field, value) => {
    const updatedEd = [...data.education];
    updatedEd[index] = { ...updatedEd[index], [field]: value };
    setData({ ...data, education: updatedEd });
  };

  const removeSkill = (index) => {
    const updatedSkills = data.skills.filter((_, i) => i !== index);
    setData({ ...data, skills: updatedSkills });
  };

  const resetAll = () => {
    if (window.confirm("Reset all fields to defaults?")) {
      window.location.reload();
    }
  };

  const downloadPDF = () => {
    const element = cvAreaRef.current;
    const opt = {
      margin: 0.4,
      filename: `${data.name.replace(/\s+/g, "_").toLowerCase() || "cv"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, logging: false, useCORS: true },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    // Temporarily set width for PDF generation
    element.style.width = "8.27in";

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        element.style.width = "";
      });
  };

  // Helper function to render skills as tags
  const SkillTag = ({ skill, index }) => (
    <span className="skill-tag">
      {skill}
      <button
        onClick={() => removeSkill(index)}
        className="ml-1 text-red-500 hover:text-red-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </span>
  );

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-4 min-h-screen mt-12 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col mb-8 p-4 bg-white rounded-xl shadow-sm">
          <a
            href="./index.html"
            className="text-[#161349] flex gap-2 items-center font-medium hover:underline"
          >
            <svg
              className="arrow"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 13L5 8L10 3"
                stroke="#161349"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Go Back to DigitalSKillers</span>
          </a>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                SKILL ID - Your Professional CV Maker
              </h1>
              <p className="text-gray-600 mt-1">
                Create an ATS-friendly, beautifully designed resume with SKILL
                ID
                <span className="text-sm text-blue-500 font-medium">
                  <a href="https://thedigitalskillers.com">
                    By DigitalSKillers
                  </a>
                </span>
              </p>
            </div>

            <div className="space-x-2 no-print flex items-center">
              <button
                onClick={resetAll}
                className="btn-secondary flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Reset
              </button>
              <button
                onClick={downloadPDF}
                className="btn-primary flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download PDF
              </button>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Form */}
          <section className="col-span-2 form-section no-print overflow-auto h-full custom-scrollbar">
            {/* Personal Information */}
            <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
              Personal Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full name
                </label>
                <input
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className="styled-input"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Job title / Headline
                </label>
                <input
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="styled-input"
                  placeholder="Frontend Developer"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    value={data.email}
                    onChange={(e) =>
                      setData({ ...data, email: e.target.value })
                    }
                    className="styled-input"
                    placeholder="you@domain.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    value={data.phone}
                    onChange={(e) =>
                      setData({ ...data, phone: e.target.value })
                    }
                    className="styled-input"
                    placeholder="+213 5x xx xx xx"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location (city, country)
                </label>
                <input
                  value={data.location}
                  onChange={(e) =>
                    setData({ ...data, location: e.target.value })
                  }
                  className="styled-input"
                  placeholder="Algiers, Algeria"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn / Portfolio
                </label>
                <input
                  value={data.website}
                  onChange={(e) =>
                    setData({ ...data, website: e.target.value })
                  }
                  className="styled-input"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Professional summary (2-4 lines)
                </label>
                <textarea
                  value={data.summary}
                  onChange={(e) =>
                    setData({ ...data, summary: e.target.value })
                  }
                  rows="4"
                  className="styled-input"
                  placeholder="Short summary for ATS and recruiters."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Photo
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onPhotoChange}
                    className="text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setData({ ...data, photo: null })}
                    className="px-3 py-1.5 bg-gray-200 rounded text-sm hover:bg-gray-300 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Experience */}
            <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4 pb-2 border-b border-gray-200">
              Work Experience
            </h2>
            {data.experience.map((exp, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg p-4 mb-3 bg-gray-50"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 space-y-2">
                    <input
                      value={exp.role}
                      onChange={(e) =>
                        updateExperience(i, "role", e.target.value)
                      }
                      className="styled-input text-sm"
                      placeholder="Role/title"
                    />
                    <input
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(i, "company", e.target.value)
                      }
                      className="styled-input text-sm"
                      placeholder="Company"
                    />
                    <input
                      value={exp.period}
                      onChange={(e) =>
                        updateExperience(i, "period", e.target.value)
                      }
                      className="styled-input text-sm"
                      placeholder="2019 - 2021"
                    />
                  </div>
                  <div className="ml-2 space-y-1 flex flex-col">
                    <button
                      className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition"
                      onClick={() => addExperience(i + 1)}
                      title="Add new experience"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                    </button>
                    <button
                      className="px-2 py-1 bg-yellow-400 rounded text-xs hover:bg-yellow-500 transition"
                      onClick={() => duplicateExperience(i)}
                      title="Duplicate"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition"
                      onClick={() => removeExperience(i)}
                      title="Remove"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <textarea
                  value={exp.description}
                  onChange={(e) =>
                    updateExperience(i, "description", e.target.value)
                  }
                  rows="3"
                  className="styled-input text-sm"
                  placeholder="Describe your accomplishments, use bullet-style sentences."
                />
              </div>
            ))}

            {/* Education */}
            <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4 pb-2 border-b border-gray-200">
              Education
            </h2>
            {data.education.map((ed, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg p-4 mb-3 bg-gray-50"
              >
                <div className="space-y-2">
                  <input
                    value={ed.degree}
                    onChange={(e) =>
                      updateEducation(i, "degree", e.target.value)
                    }
                    className="styled-input text-sm"
                    placeholder="BSc in Computer Science"
                  />
                  <input
                    value={ed.institution}
                    onChange={(e) =>
                      updateEducation(i, "institution", e.target.value)
                    }
                    className="styled-input text-sm"
                    placeholder="University Name"
                  />
                  <div className="flex justify-between items-center">
                    <input
                      value={ed.period}
                      onChange={(e) =>
                        updateEducation(i, "period", e.target.value)
                      }
                      className="styled-input text-sm w-2/3"
                      placeholder="2016 - 2019"
                    />
                    <div className="space-x-1">
                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition"
                        onClick={() => addEducation(i + 1)}
                        title="Add new education"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </button>
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition"
                        onClick={() => removeEducation(i)}
                        title="Remove"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Skills & Languages */}
            <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4 pb-2 border-b border-gray-200">
              Skills & Languages
            </h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add skill
              </label>
              <div className="flex gap-2">
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="JavaScript"
                  className="styled-input"
                />
                <button
                  onClick={addSkill}
                  className="btn-primary whitespace-nowrap"
                >
                  Add Skill
                </button>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {data.skills.map((skill, idx) => (
                  <SkillTag key={idx} skill={skill} index={idx} />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Languages (comma separated)
              </label>
              <input
                value={data.languages}
                onChange={(e) =>
                  setData({ ...data, languages: e.target.value })
                }
                className="styled-input"
                placeholder="Arabic, English, French"
              />
            </div>

            {/* Certifications */}
            <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4 pb-2 border-b border-gray-200">
              Certifications & Awards
            </h2>
            <div>
              <textarea
                value={data.certifications}
                onChange={(e) =>
                  setData({ ...data, certifications: e.target.value })
                }
                rows="3"
                className="styled-input"
                placeholder="List certifications / awards"
              />
            </div>
          </section>

          {/* Right Column - Preview */}
          <section className="col-span-2">
            <div
              ref={cvAreaRef}
              id="cvArea"
              className="cv-page bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto"
            >
              {/* Header Section */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-1">
                    {data.name || "Your Name"}
                  </h1>
                  <div className="text-lg text-blue-600 font-medium mb-3">
                    {data.title || "Professional Title"}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{data.email || "email@example.com"}</span>
                    </div>
                    {data.phone && (
                      <div className="flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-1 text-gray-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        <span>{data.phone}</span>
                      </div>
                    )}
                    {data.location && (
                      <div className="flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-1 text-gray-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <span>{data.location}</span>
                      </div>
                    )}
                    {data.website && (
                      <div className="flex items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 mr-1 text-gray-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
                          />
                        </svg>
                        <span>{data.website}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center photo-placeholder border-4 border-white shadow-md ml-4">
                  {data.photo ? (
                    <img
                      src={data.photo}
                      alt="profile"
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="text-xs text-gray-600 text-center p-2">
                      Professional
                      <br />
                      Photo
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              <section className="cv-section">
                <h3 className="cv-section-title">Professional Summary</h3>
                <p className="text-gray-700 leading-relaxed">
                  {data.summary ||
                    "Experienced professional with a proven track record of success..."}
                </p>
              </section>

              {/* Experience */}
              <section className="cv-section">
                <h3 className="cv-section-title">Work Experience</h3>
                {data.experience.map((exp, i) => (
                  <div key={i} className="experience-card">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900">
                          {exp.role || "Job Title"}
                        </h4>
                        <p className="text-blue-600 font-medium">
                          {exp.company || "Company Name"}
                        </p>
                      </div>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {exp.period || "Dates"}
                      </span>
                    </div>
                    <div className="mt-2 text-gray-700 whitespace-pre-line text-sm leading-relaxed">
                      {exp.description ||
                        "Description of responsibilities and achievements..."}
                    </div>
                  </div>
                ))}
              </section>

              {/* Education */}
              <section className="cv-section">
                <h3 className="cv-section-title">Education</h3>
                {data.education.map((ed, i) => (
                  <div key={i} className="education-card">
                    <h4 className="font-semibold text-gray-900">
                      {ed.degree || "Degree"}
                    </h4>
                    <p className="text-gray-700">
                      {ed.institution || "Institution Name"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {ed.period || "Graduation Date"}
                    </p>
                  </div>
                ))}
              </section>

              {/* Skills & Languages */}
              <section className="cv-section grid grid-cols-2 gap-6">
                <div>
                  <h3 className="cv-section-title">Skills</h3>
                  <div className="flex flex-wrap mt-2">
                    {data.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="cv-section-title">Languages</h3>
                  <div className="mt-2 text-gray-700">
                    {data.languages || "Language proficiency"}
                  </div>
                </div>
              </section>

              {/* Certifications */}
              {data.certifications && (
                <section className="cv-section">
                  <h3 className="cv-section-title">Certifications & Awards</h3>
                  <div className="text-gray-700 whitespace-pre-line">
                    {data.certifications}
                  </div>
                </section>
              )}

              <footer className="mt-8 pt-4 border-t border-gray-200 text-xs text-gray-500 text-center">
                Generated with SkillId - DigitalSkillers
              </footer>
            </div>

            <div className="mt-4 text-center no-print">
              <p className="text-sm text-gray-600">
                Your CV will be optimized for both human readers and Applicant
                Tracking Systems (ATS)
              </p>
            </div>
          </section>
        </main>

        <p className="text-sm text-gray-600 mt-6 text-center no-print">
          Tip: Use the "Download PDF" button to generate a print-ready PDF. For
          best ATS results, keep content concise and use standard section
          headings.
        </p>
      </div>

      {/* CSS Styles (same as original) */}
      <style jsx>{`
        @media print {
          html,
          body {
            background: white;
          }
          .no-print {
            display: none !important;
          }
          .cv-page {
            box-shadow: none;
            margin: 0;
          }
          .cv-page * {
            color: #111 !important;
          }
        }
        .photo-placeholder {
          background: linear-gradient(135deg, #e2e8f0, #c7d2fe);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
        .form-section {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .styled-input {
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 0.75rem;
          transition: all 0.2s;
          width: 100%;
        }
        .styled-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        .btn-primary {
          background: #3b82f6;
          color: white;
          border-radius: 8px;
          padding: 0.5rem 1rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        .btn-primary:hover {
          background: #2563eb;
          transform: translateY(-1px);
        }
        .btn-secondary {
          background: #f3f4f6;
          color: #4b5563;
          border-radius: 8px;
          padding: 0.5rem 1rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        .btn-secondary:hover {
          background: #e5e7eb;
        }
        .cv-section {
          margin-bottom: 1.5rem;
        }
        .cv-section-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 0.5rem;
          margin-bottom: 1rem;
        }
        .skill-tag {
          display: inline-flex;
          align-items: center;
          background: #eff6ff;
          color: #1e40af;
          border-radius: 20px;
          padding: 0.25rem 0.75rem;
          font-size: 0.875rem;
          margin: 0.25rem;
        }
        .experience-card,
        .education-card {
          border-left: 3px solid #3b82f6;
          padding-left: 1rem;
          margin-bottom: 1.25rem;
        }
      `}</style>
    </div>
  );
};

export default CVBuilder;
