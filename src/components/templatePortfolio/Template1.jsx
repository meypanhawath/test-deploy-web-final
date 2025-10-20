import React, { useState } from "react";
import heroImage from "../../assets/Adri.jpg";

const Template1 = () => {
  const [editMode, setEditMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [data, setData] = useState({
    about: "Hey, I'm Adri. I help small businesses build meaningful digital experiences.",
    educations: ["BSc in Computer Science - University of Tech (2018-2022)"],
    skills: ["React", "Tailwind CSS", "UI/UX", "JavaScript"],
    jobs: ["Frontend Developer at TechCorp (2022 - Present)"],
    projects: [
      { title: "Portfolio Website", desc: "My personal portfolio built with React." },
      { title: "E-Commerce UI", desc: "A responsive store design for small businesses." },
    ],
    social: {
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
      twitter: "https://twitter.com/",
    },
  });

  const [custom, setCustom] = useState({
    fontFamily: "Arial",
    fontColor: "#000000",
    fontSize: "16px",
  });

  const handleChange = (section, value, index, key) => {
    if (Array.isArray(data[section])) {
      const updated = [...data[section]];
      updated[index] = value;
      setData({ ...data, [section]: updated });
    } else if (typeof data[section] === "object") {
      setData({ ...data, [section]: { ...data[section], [key]: value } });
    } else {
      setData({ ...data, [section]: value });
    }
  };

  const handleAdd = (section) => {
    if (section === "projects") {
      setData({
        ...data,
        projects: [...data.projects, { title: "New Project", desc: "Description..." }],
      });
    } else if (Array.isArray(data[section])) {
      setData({ ...data, [section]: [...data[section], "New item..."] });
    }
  };

  const handleRemove = (section, index) => {
    const updated = data[section].filter((_, i) => i !== index);
    setData({ ...data, [section]: updated });
  };

  return (
    <div className="min-h-screen flex bg-gray-200">

      {/* Main Content */}
      <div className={`flex-1 ${editMode ? (sidebarOpen ? "pr-64" : "pr-12") : ""}`}>
        {/* Top Navbar */}
        <div className="fixed top-0 left-0 right-0 h-16 bg-white shadow-md z-40 flex items-center justify-center gap-6 px-6">
          {["about", "educations", "skills", "jobs", "projects", "social"].map(
            (sec) => (
              <button
                key={sec}
                onClick={() =>
                  document
                    .getElementById(sec)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="capitalize text-gray-700 hover:text-gray-900 font-semibold"
              >
                {sec}
              </button>
            )
          )}
        </div>

        <div
          className="pt-20"
          style={{
            fontFamily: custom.fontFamily,
            color: custom.fontColor,
            fontSize: custom.fontSize,
          }}
        >
          {/* About Section */}
          <section
            id="about"
            className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 py-32 max-w-7xl mx-auto"
          >
            <div className="flex-1 pr-0 md:pr-12 mb-8 md:mb-0">
              {editMode ? (
                <textarea
                  value={data.about}
                  onChange={(e) => handleChange("about", e.target.value)}
                  className="w-full text-2xl p-4 border rounded-lg"
                />
              ) : (
                <p className="text-2xl leading-relaxed">{data.about}</p>
              )}
            </div>
            <div className="flex-1 flex justify-center md:justify-end">
              <img
                src={heroImage}
                alt="Hero"
                className="rounded-3xl w-full max-w-md h-auto object-cover shadow-lg"
              />
            </div>
          </section>

          {/* Educations Section */}
          <section id="educations" className="px-8 py-24 bg-amber-50">
            <h2 className="text-4xl font-bold mb-8 text-center">Educations</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {data.educations.map((edu, i) => (
                <div key={i} className="flex items-center gap-4">
                  {editMode ? (
                    <input
                      type="text"
                      value={edu}
                      onChange={(e) => handleChange("educations", e.target.value, i)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    <p className="text-lg">{edu}</p>
                  )}
                  {editMode && (
                    <button
                      onClick={() => handleRemove("educations", i)}
                      className="px-2 py-1 bg-red-500 text-white rounded"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {editMode && (
                <button
                  onClick={() => handleAdd("educations")}
                  className="px-4 py-2 bg-black text-white rounded mt-4"
                >
                  + Add Education
                </button>
              )}
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="px-8 py-24 bg-gray-800 text-white">
            <h2 className="text-4xl font-bold mb-8 text-center">Skills</h2>
            <div className="flex flex-wrap gap-4 justify-center">
              {data.skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded">
                  {editMode ? (
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => handleChange("skills", e.target.value, i)}
                      className="bg-transparent outline-none text-white"
                    />
                  ) : (
                    <span>{skill}</span>
                  )}
                  {editMode && (
                    <button onClick={() => handleRemove("skills", i)} className="text-red-400">
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {editMode && (
                <button onClick={() => handleAdd("skills")} className="px-4 py-2 bg-amber-500 rounded">
                  + Add Skill
                </button>
              )}
            </div>
          </section>

          {/* Jobs Section */}
          <section id="jobs" className="px-8 py-24 bg-amber-50">
            <h2 className="text-4xl font-bold mb-8 text-center">Jobs</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {data.jobs.map((job, i) => (
                <div key={i} className="flex items-center gap-4">
                  {editMode ? (
                    <input
                      type="text"
                      value={job}
                      onChange={(e) => handleChange("jobs", e.target.value, i)}
                      className="w-full p-2 border rounded"
                    />
                  ) : (
                    <p className="text-lg">{job}</p>
                  )}
                  {editMode && (
                    <button
                      onClick={() => handleRemove("jobs", i)}
                      className="px-2 py-1 bg-red-500 text-white rounded"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {editMode && (
                <button
                  onClick={() => handleAdd("jobs")}
                  className="px-4 py-2 bg-black text-white rounded mt-4"
                >
                  + Add Job
                </button>
              )}
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="px-8 py-24 bg-gray-100">
            <h2 className="text-4xl font-bold mb-8 text-center">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {data.projects.map((proj, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow flex flex-col gap-2">
                  {editMode ? (
                    <>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          handleChange("projects", { ...proj, title: e.target.value }, i)
                        }
                        className="font-bold text-xl border-b"
                      />
                      <textarea
                        value={proj.desc}
                        onChange={(e) =>
                          handleChange("projects", { ...proj, desc: e.target.value }, i)
                        }
                        className="border rounded p-2"
                      />
                      <button
                        onClick={() => handleRemove("projects", i)}
                        className="px-2 py-1 bg-red-500 text-white rounded mt-2"
                      >
                        ✕ Remove
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className="font-bold text-xl">{proj.title}</h3>
                      <p className="text-gray-600">{proj.desc}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
            {editMode && (
              <div className="text-center mt-6">
                <button
                  onClick={() => handleAdd("projects")}
                  className="px-4 py-2 bg-black text-white rounded"
                >
                  + Add Project
                </button>
              </div>
            )}
          </section>

          {/* Social Links Section */}
          <section id="social" className="px-8 py-24 bg-gray-800 text-white">
            <h2 className="text-4xl font-bold mb-8 text-center">Social Accounts</h2>
            <div className="flex flex-col gap-4 max-w-lg mx-auto">
              {Object.keys(data.social).map((key) => (
                <div key={key} className="flex items-center gap-4">
                  <span className="w-24 capitalize">{key}</span>
                  {editMode ? (
                    <input
                      type="text"
                      value={data.social[key]}
                      onChange={(e) => handleChange("social", e.target.value, null, key)}
                      className="flex-1 p-2 border rounded text-black"
                    />
                  ) : (
                    <a
                      href={data.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 underline"
                    >
                      {data.social[key]}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Sidebar - Editor Only (Right Side) */}
      {editMode && (
        <div
          className={`fixed top-0 right-0 h-full bg-amber-50 shadow-lg z-50 flex flex-col transition-all duration-300 ${
            sidebarOpen ? "w-64" : "w-12"
          }`}
        >
          {/* Collapse Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute top-4 left-[-1.5rem] w-6 h-6 bg-black text-white rounded-full flex items-center justify-center z-50"
          >
            {sidebarOpen ? ">" : "<"}
          </button>

          <div
            className={`flex-1 flex flex-col justify-between p-6 overflow-y-auto ${
              sidebarOpen ? "" : "hidden"
            }`}
          >
            <div className="space-y-6">
              <div className="text-xl font-bold">Editor</div>

              {/* Customization Panel */}
              <div className="mt-6">
                <h3 className="font-bold mb-2">Customize Font</h3>
                <label className="block mb-2">
                  Font Family:
                  <select
                    value={custom.fontFamily}
                    onChange={(e) =>
                      setCustom({ ...custom, fontFamily: e.target.value })
                    }
                    className="w-full p-1 border rounded mt-1"
                  >
                    <option value="Arial">Arial</option>
                    <option value="Helvetica">Helvetica</option>
                    <option value="Georgia">Georgia</option>
                    <option value="Times New Roman">Times New Roman</option>
                    <option value="Courier New">Courier New</option>
                  </select>
                </label>
                <label className="block mb-2">
                  Font Size:
                  <input
                    type="number"
                    value={parseInt(custom.fontSize)}
                    onChange={(e) =>
                      setCustom({ ...custom, fontSize: `${e.target.value}px` })
                    }
                    className="w-full p-1 border rounded mt-1"
                  />
                </label>
                <label className="block">
                  Font Color:
                  <input
                    type="color"
                    value={custom.fontColor}
                    onChange={(e) =>
                      setCustom({ ...custom, fontColor: e.target.value })
                    }
                    className="w-full h-8 mt-1 rounded border"
                  />
                </label>
              </div>
            </div>

            <button
              onClick={() => setEditMode(!editMode)}
              className="px-4 py-2 text-sm text-white bg-black rounded-full mt-4"
            >
              {editMode ? "Preview" : "Edit"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Template1;
