import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Briefcase, GraduationCap, User, Code, Github, Linkedin, Twitter, Mail, Plus, X, Edit3, Eye, Menu, Home, FolderOpen, Edit2 } from 'lucide-react';

export default function PortfolioEditor() {
  const [viewMode, setViewMode] = useState('preview');
  const [editingField, setEditingField] = useState(null);
  const [portfolioData, setPortfolioData] = useState({
    name: 'John Doe',
    title: 'Full Stack Developer',
    tagline: 'Building amazing web experiences',
    about: 'I am a passionate full-stack developer with 5+ years of experience in creating elegant solutions to complex problems. I specialize in building modern web applications using cutting-edge technologies.',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    social: {
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe',
      twitter: 'https://twitter.com/johndoe'
    },
    projects: [
      {
        id: 1,
        name: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with payment integration and admin dashboard',
        tags: ['React', 'Node.js', 'MongoDB'],
        link: 'https://example.com'
      },
      {
        id: 2,
        name: 'Task Management App',
        description: 'Collaborative task management tool with real-time updates',
        tags: ['React', 'Firebase', 'Tailwind'],
        link: 'https://example.com'
      }
    ],
    education: [
      {
        id: 1,
        degree: 'Bachelor of Science in Computer Science',
        school: 'University of California',
        year: '2015 - 2019',
        description: 'Focus on Software Engineering and AI'
      }
    ],
    experience: [
      {
        id: 1,
        title: 'Senior Full Stack Developer',
        company: 'Tech Corp',
        period: '2021 - Present',
        description: 'Led development of multiple web applications using React and Node.js. Managed a team of 5 developers and implemented CI/CD pipelines.'
      },
      {
        id: 2,
        title: 'Full Stack Developer',
        company: 'StartUp Inc',
        period: '2019 - 2021',
        description: 'Built and maintained customer-facing applications. Improved performance by 40%.'
      }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL']
  });

  const updateField = useCallback((field, value) => {
    setPortfolioData(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateSocial = useCallback((platform, value) => {
    setPortfolioData(prev => ({
      ...prev,
      social: { ...prev.social, [platform]: value }
    }));
  }, []);

  const addProject = useCallback(() => {
    setPortfolioData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        id: Date.now(),
        name: 'New Project',
        description: 'Project description',
        tags: [],
        link: ''
      }]
    }));
  }, []);

  const updateProject = useCallback((id, field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => 
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  }, []);

  const removeProject = useCallback((id) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  }, []);

  const addEducation = useCallback(() => {
    setPortfolioData(prev => ({
      ...prev,
      education: [...prev.education, {
        id: Date.now(),
        degree: 'Degree Name',
        school: 'School Name',
        year: 'Year',
        description: 'Description'
      }]
    }));
  }, []);

  const updateEducation = useCallback((id, field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  }, []);

  const removeEducation = useCallback((id) => {
    setPortfolioData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  }, []);

  const addExperience = useCallback(() => {
    setPortfolioData(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: Date.now(),
        title: 'Job Title',
        company: 'Company Name',
        period: 'Period',
        description: 'Description'
      }]
    }));
  }, []);

  const updateExperience = useCallback((id, field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  }, []);

  const removeExperience = useCallback((id) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  }, []);

  const addSkill = useCallback(() => {
    setPortfolioData(prev => ({
      ...prev,
      skills: [...prev.skills, 'New Skill']
    }));
  }, []);

  const updateSkill = useCallback((index, value) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) => i === index ? value : skill)
    }));
  }, []);

  const removeSkill = useCallback((index) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  }, []);

  const EditableText = ({ value, onSave, multiline = false, className = "", placeholder = "Double click to edit" }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);
    const inputRef = useRef(null);

    useEffect(() => {
      setTempValue(value);
    }, [value]);

    useEffect(() => {
      if (isEditing && inputRef.current) {
        inputRef.current.focus();
        if (multiline) {
          inputRef.current.select();
        } else {
          inputRef.current.select();
        }
      }
    }, [isEditing, multiline]);

    const handleDoubleClick = () => {
      setIsEditing(true);
    };

    const handleBlur = () => {
      setIsEditing(false);
      if (tempValue !== value) {
        onSave(tempValue);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && !multiline) {
        e.preventDefault();
        handleBlur();
      }
      if (e.key === 'Escape') {
        setIsEditing(false);
        setTempValue(value);
      }
    };

    if (isEditing) {
      if (multiline) {
        return (
          <textarea
            ref={inputRef}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className={`${className} w-full border-2 border-blue-500 rounded px-2 py-1 bg-white`}
            rows="4"
          />
        );
      }
      return (
        <input
          ref={inputRef}
          type="text"
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`${className} w-full border-2 border-blue-500 rounded px-2 py-1 bg-white`}
        />
      );
    }

    return (
      <div
        onDoubleClick={handleDoubleClick}
        className={`${className} cursor-pointer hover:outline hover:outline-2 hover:outline-blue-300 rounded px-2 py-1 transition-all group relative`}
        title="Double click to edit"
      >
        {value || placeholder}
        <Edit2 className="w-4 h-4 text-blue-400 absolute -right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    );
  };

  const EditorPanel = () => (
        <div className="h-full overflow-y-auto bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Home className="w-5 h-5" />
            Hero Section
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={portfolioData.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={portfolioData.title}
                onChange={(e) => updateField('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input
                type="text"
                value={portfolioData.tagline}
                onChange={(e) => updateField('tagline', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={portfolioData.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                value={portfolioData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={portfolioData.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Social Links</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
              <input
                type="url"
                value={portfolioData.social.github}
                onChange={(e) => updateSocial('github', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
              <input
                type="url"
                value={portfolioData.social.linkedin}
                onChange={(e) => updateSocial('linkedin', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Twitter</label>
              <input
                type="url"
                value={portfolioData.social.twitter}
                onChange={(e) => updateSocial('twitter', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* About Me */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">About Me</h2>
          <textarea
            value={portfolioData.about}
            onChange={(e) => updateField('about', e.target.value)}
            rows="5"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Projects */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FolderOpen className="w-5 h-5" />
              Projects
            </h2>
            <button
              onClick={addProject}
              className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
          <div className="space-y-4">
            {portfolioData.projects.map((proj) => (
              <div key={proj.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeProject(proj.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={proj.name}
                    onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Description"
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Tags (comma separated)"
                    value={Array.isArray(proj.tags) ? proj.tags.join(', ') : ''}
                    onChange={(e) => updateProject(proj.id, 'tags', e.target.value.split(',').map(t => t.trim()))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="url"
                    placeholder="Project Link"
                    value={proj.link}
                    onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Experience
            </h2>
            <button
              onClick={addExperience}
              className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
          <div className="space-y-4">
            {portfolioData.experience.map((exp) => (
              <div key={exp.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={exp.title}
                    onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Period"
                    value={exp.period}
                    onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Description"
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Education
            </h2>
            <button
              onClick={addEducation}
              className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
          <div className="space-y-4">
            {portfolioData.education.map((edu) => (
              <div key={edu.id} className="border border-gray-200 rounded-lg p-4 relative">
                <button
                  onClick={() => removeEducation(edu.id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="School"
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Description"
                    value={edu.description}
                    onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                    rows="2"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Code className="w-5 h-5" />
              Skills
            </h2>
            <button
              onClick={addSkill}
              className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
          <div className="space-y-2">
            {portfolioData.skills.map((skill, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Skill name"
                  value={skill}
                  onChange={(e) => updateSkill(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => removeSkill(index)}
                  className="px-3 py-2 text-red-500 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PreviewPanel = () => {
    const scrollToSection = (id) => {
      const element = document.getElementById(`preview-${id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return (
      <div className="h-full overflow-y-auto bg-white">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <EditableText
                value={portfolioData.name}
                onSave={(val) => updateField('name', val)}
                className="text-xl font-bold text-gray-800"
              />
              <div className="hidden md:flex items-center gap-8">
                <button onClick={() => scrollToSection('home')} className="text-gray-600 hover:text-blue-600 transition">Home</button>
                <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-blue-600 transition">About</button>
                <button onClick={() => scrollToSection('projects')} className="text-gray-600 hover:text-blue-600 transition">Projects</button>
                <button onClick={() => scrollToSection('experience')} className="text-gray-600 hover:text-blue-600 transition">Experience</button>
                <button onClick={() => scrollToSection('education')} className="text-gray-600 hover:text-blue-600 transition">Education</button>
                <button onClick={() => scrollToSection('skills')} className="text-gray-600 hover:text-blue-600 transition">Skills</button>
                <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-blue-600 transition">Contact</button>
              </div>
              <button className="md:hidden">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="preview-home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white px-6">
          <div className="text-center max-w-4xl">
            <EditableText
              value={portfolioData.name}
              onSave={(val) => updateField('name', val)}
              className="text-5xl md:text-7xl font-bold mb-6 inline-block"
            />
            <EditableText
              value={portfolioData.title}
              onSave={(val) => updateField('title', val)}
              className="text-2xl md:text-3xl mb-4 text-blue-100 block"
            />
            <EditableText
              value={portfolioData.tagline}
              onSave={(val) => updateField('tagline', val)}
              className="text-xl mb-8 text-blue-200 block"
            />
            <div className="flex items-center justify-center gap-6 mb-8">
              {portfolioData.social.github && (
                <a href={portfolioData.social.github} className="hover:scale-110 transition">
                  <Github className="w-8 h-8" />
                </a>
              )}
              {portfolioData.social.linkedin && (
                <a href={portfolioData.social.linkedin} className="hover:scale-110 transition">
                  <Linkedin className="w-8 h-8" />
                </a>
              )}
              {portfolioData.social.twitter && (
                <a href={portfolioData.social.twitter} className="hover:scale-110 transition">
                  <Twitter className="w-8 h-8" />
                </a>
              )}
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition"
            >
              Get In Touch
            </button>
          </div>
        </section>

        {/* About Section */}
        <section id="preview-about" className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-800 text-center">About Me</h2>
            <div className="bg-gray-50 rounded-xl p-8">
              <EditableText
                value={portfolioData.about}
                onSave={(val) => updateField('about', val)}
                multiline
                className="text-lg text-gray-700 leading-relaxed block"
              />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="preview-projects" className="py-20 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-12">
              <h2 className="text-4xl font-bold text-gray-800 text-center">Projects</h2>
              <button
                onClick={addProject}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                title="Add new project"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {portfolioData.projects.map((proj) => (
                <div key={proj.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition relative group">
                  <button
                    onClick={() => removeProject(proj.id)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <EditableText
                    value={proj.name}
                    onSave={(val) => updateProject(proj.id, 'name', val)}
                    className="text-2xl font-bold text-gray-800 mb-3 block"
                  />
                  <EditableText
                    value={proj.description}
                    onSave={(val) => updateProject(proj.id, 'description', val)}
                    multiline
                    className="text-gray-600 mb-4 block"
                  />
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Array.isArray(proj.tags) && proj.tags.filter(t => t).map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {proj.link && (
                    <a href={proj.link} className="text-blue-600 hover:text-blue-800 font-medium">
                      View Project →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="preview-experience" className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-12">
              <h2 className="text-4xl font-bold text-gray-800 text-center">Experience</h2>
              <button
                onClick={addExperience}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                title="Add new experience"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-8">
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="border-l-4 border-blue-600 pl-6 py-2 relative group">
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="absolute -left-3 top-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <EditableText
                    value={exp.title}
                    onSave={(val) => updateExperience(exp.id, 'title', val)}
                    className="text-2xl font-bold text-gray-800 block"
                  />
                  <EditableText
                    value={exp.company}
                    onSave={(val) => updateExperience(exp.id, 'company', val)}
                    className="text-lg text-blue-600 font-medium block"
                  />
                  <EditableText
                    value={exp.period}
                    onSave={(val) => updateExperience(exp.id, 'period', val)}
                    className="text-sm text-gray-500 mb-3 block"
                  />
                  <EditableText
                    value={exp.description}
                    onSave={(val) => updateExperience(exp.id, 'description', val)}
                    multiline
                    className="text-gray-700 block"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="preview-education" className="py-20 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-12">
              <h2 className="text-4xl font-bold text-gray-800 text-center">Education</h2>
              <button
                onClick={addEducation}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                title="Add new education"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-8">
              {portfolioData.education.map((edu) => (
                <div key={edu.id} className="bg-white rounded-xl shadow-lg p-6 relative group">
                  <button
                    onClick={() => removeEducation(edu.id)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <EditableText
                    value={edu.degree}
                    onSave={(val) => updateEducation(edu.id, 'degree', val)}
                    className="text-2xl font-bold text-gray-800 block"
                  />
                  <EditableText
                    value={edu.school}
                    onSave={(val) => updateEducation(edu.id, 'school', val)}
                    className="text-lg text-indigo-600 font-medium block"
                  />
                  <EditableText
                    value={edu.year}
                    onSave={(val) => updateEducation(edu.id, 'year', val)}
                    className="text-sm text-gray-500 mb-3 block"
                  />
                  <EditableText
                    value={edu.description}
                    onSave={(val) => updateEducation(edu.id, 'description', val)}
                    multiline
                    className="text-gray-700 block"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="preview-skills" className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-12">
              <h2 className="text-4xl font-bold text-gray-800 text-center">Skills</h2>
              <button
                onClick={addSkill}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                title="Add new skill"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {portfolioData.skills.filter(s => s.trim()).map((skill, index) => (
                <div key={index} className="relative group">
                  <button
                    onClick={() => removeSkill(index)}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition z-10"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <EditableText
                    value={skill}
                    onSave={(val) => updateSkill(index, val)}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-lg font-medium shadow-lg inline-block"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="preview-contact" className="py-20 px-6 bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
            <p className="text-xl mb-8 text-blue-100">Feel free to reach out for collaborations or just a friendly chat</p>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Mail className="w-6 h-6" />
                <EditableText
                  value={portfolioData.email}
                  onSave={(val) => updateField('email', val)}
                  className="text-xl hover:text-blue-200 transition inline-block"
                />
              </div>
              <EditableText
                value={portfolioData.phone}
                onSave={(val) => updateField('phone', val)}
                className="text-lg block"
              />
              <EditableText
                value={portfolioData.location}
                onSave={(val) => updateField('location', val)}
                className="text-lg text-blue-200 block"
              />
            </div>
            <div className="flex items-center justify-center gap-6 mt-8">
              {portfolioData.social.github && (
                <a href={portfolioData.social.github} className="hover:scale-110 transition">
                  <Github className="w-8 h-8" />
                </a>
              )}
              {portfolioData.social.linkedin && (
                <a href={portfolioData.social.linkedin} className="hover:scale-110 transition">
                  <Linkedin className="w-8 h-8" />
                </a>
              )}
              {portfolioData.social.twitter && (
                <a href={portfolioData.social.twitter} className="hover:scale-110 transition">
                  <Twitter className="w-8 h-8" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8 px-6 text-center">
          <p>&copy; 2024 {portfolioData.name}. All rights reserved.</p>
        </footer>
      </div>
    );
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Portfolio Editor</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('edit')}
            className={`px-4 py-2 rounded-md flex items-center gap-2 ${
              viewMode === 'edit' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => setViewMode('split')}
            className={`px-4 py-2 rounded-md ${
              viewMode === 'split' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            Split
          </button>
          <button
            onClick={() => setViewMode('preview')}
            className={`px-4 py-2 rounded-md flex items-center gap-2 ${
              viewMode === 'preview' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {viewMode === 'edit' && <EditorPanel />}
        {viewMode === 'preview' && <PreviewPanel />}
        {viewMode === 'split' && (
          <>
            <div className="w-1/2 border-r border-gray-300">
              <EditorPanel />
            </div>
            <div className="w-1/2">
              <PreviewPanel />
            </div>
          </>
        )}
      </div>
    </div>
  );
}