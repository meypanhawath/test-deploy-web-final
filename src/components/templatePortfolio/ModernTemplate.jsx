import React, { useState, useRef } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import InlineEditor from '../editor/InlineEditor';
import heroImage from "../../assets/Adri.jpg";
import workspaceImage from "../../assets/myApproach.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBriefcase, faUserGraduate, faCamera, faUpload } from '@fortawesome/free-solid-svg-icons';

const ModernTemplate = ({ data, styles, isEditing }) => {
  const { updateUser, updateEducation, updateJob, updateSkill, updateProject, updateSocialAccount } = usePortfolio();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  if (!data) {
    return <div>No data available</div>;
  }

  const { user, education, jobs, skills, projects, social_accounts } = data;

  // Handle profile picture upload
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Please select an image smaller than 5MB');
      return;
    }

    setUploading(true);

    try {
      // Option 1: Upload to your backend and get URL
      // const imageUrl = await uploadToBackend(file);
      
      // Option 2: Create object URL for immediate preview (temporary)
      const objectUrl = URL.createObjectURL(file);
      
      // Update user profile picture
      updateUser(user.id, { profile_picture: objectUrl });
      
      // If you have backend upload, you would use:
      // updateUser(user.id, { profile_picture: imageUrl });
      
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Error uploading image. Please try again.');
    } finally {
      setUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Handle workspace image upload
  const handleWorkspaceImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Please select an image smaller than 5MB');
      return;
    }

    setUploading(true);

    try {
      const objectUrl = URL.createObjectURL(file);
      // You might want to store this in a separate state or context
      // For now, we'll just update a local state or you can extend your data structure
      console.log('Workspace image uploaded:', objectUrl);
      // If you have a way to store workspace images, update it here
      
    } catch (error) {
      console.error('Error uploading workspace image:', error);
      alert('Error uploading image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const triggerFileInput = (type = 'profile') => {
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('data-type', type);
      fileInputRef.current.click();
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[#E5E7EB] text-slate-800" style={{
      '--primary-color': '#3b82f6',
      '--secondary-color': '#8b5cf6', 
      '--accent-color': '#06b6d4',
      '--dark': '#1e293b',
      '--light': '#f8fafc'
    }}>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => {
          const type = e.target.getAttribute('data-type');
          if (type === 'workspace') {
            handleWorkspaceImageUpload(e);
          } else {
            handleImageUpload(e);
          }
        }}
        accept="image/*"
        className="hidden"
      />

      <header className="top-30 left-6 right-0 z-50 w-344 flex items-center justify-between px-8 py-6 bg-amber-50 shadow-sm">
        <div className="text-xl font-normal">
          <InlineEditor
            value={`${user?.first_name || ''} ${user?.last_name || ''}`.trim() || 'Your Name'}
            onSave={(value) => {
              const names = value.split(' ');
              updateUser(user.id, {
                first_name: names[0] || '',
                last_name: names.slice(1).join(' ') || ''
              });
            }}
            isEditing={isEditing}
            className="text-xl font-bold"
          />
        </div>
        <nav className="flex items-center gap-6">
          {['Home', 'About', 'Experience', 'Skills', 'Projects'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(item.toLowerCase());
                if (element) {
                  element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="text-sm font-medium hover:text-blue-600 transition-all hover:scale-105"
              style={{ color: 'var(--dark)' }}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="h-[80%] flex items-center justify-between px-8 py-32 max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex-1 pr-12">
          {/* Available Badge */}
          <div className="inline-block mb-6 px-6 py-2 bg-[#FFFBEB] backdrop-blur-sm rounded-full border border-gray-400 text-sm font-medium text-black">
            ✨ Available for opportunities
          </div>

          {/* Name */}
          <h1 className="text-7xl font-bold text-gray-900 mb-8">
            Hey, I'm {' '}
            <InlineEditor
              value={`${user?.first_name || ''} ${user?.last_name || ''}`.trim() || 'Your Name'}
              onSave={(value) => {
                const names = value.split(' ');
                updateUser(user.id, {
                  first_name: names[0] || '',
                  last_name: names.slice(1).join(' ') || ''
                });
              }}
              isEditing={isEditing}
              className="text-7xl font-bold text-gray-900 inline-block"
            />
          </h1>
          
          {/* Social Links */}
          <div className="flex gap-4 mb-12">
            {social_accounts?.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-white/40"
              >
                <span className="text-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <a 
              href="#projects" 
              className="px-12 py-4 text-lg text-gray-800 bg-amber-50 rounded-full hover:bg-amber-50 transition-colors border-2 border-black font-medium"
            >
              View Projects
            </a>
            <a 
              href="#experience" 
              className="px-8 py-4 bg-white/60 backdrop-blur-sm rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all border border-white-40 text-gray-800"
            >
              My Experience
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image with Upload */}
        <div className="flex-1 flex justify-end">
          <div className="relative w-full max-w-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl transform -rotate-2"></div>
            <div className="relative rounded-3xl w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg flex items-center justify-center overflow-hidden group">
              {user?.profile_picture ? (
                <img
                  src={user.profile_picture}
                  alt={`${user.first_name} ${user.last_name}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={heroImage}
                  alt="Profile"
                  className="relative rounded-3xl w-full h-full object-cover shadow-lg"
                />
              )}
              
              {/* Upload Overlay - Only show when editing */}
              {isEditing && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl">
                  <button
                    onClick={() => triggerFileInput('profile')}
                    disabled={uploading}
                    className="flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-800 font-medium hover:bg-white transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-gray-800 border-t-transparent rounded-full animate-spin"></div>
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faCamera} />
                        <span>Change Photo</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Workspace Image Upload */}
      <section id="about" className="px-8 py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <img
                src={workspaceImage}
                alt="Workspace"
                className="rounded-3xl w-full h-auto object-cover shadow-lg"
              />
              
              {/* Upload Overlay for Workspace Image */}
              {isEditing && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl">
                  <button
                    onClick={() => triggerFileInput('workspace')}
                    disabled={uploading}
                    className="flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full text-gray-800 font-medium hover:bg-white transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-gray-800 border-t-transparent rounded-full animate-spin"></div>
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faUpload} />
                        <span>Change Image</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
            <div>
              <h2 className="text-5xl font-bold text-gray-900 mb-12">
                About me
              </h2>
              <div className="mb-10">
                <p className="text-lg text-gray-700">
                  <InlineEditor
                    value={user?.about_me || 'I help small businesses and entrepreneurs build meaningful digital experiences.'}
                    onSave={(value) => updateUser(user.id, { about_me: value })}
                    isEditing={isEditing}
                    type="textarea"
                    className="text-2xl text-gray-700 leading-10 text-justify"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="experience" className="py-24 relative bg-[#1C2A38]">
  <div className="max-w-7xl mx-auto px-6">
    {/* Header */}
    <div className="text-center mb-20">
      <h2 className="text-6xl font-bold mb-6 text-white">
        Education & Experience
      </h2>
      <div className="w-32 h-1.5 bg-white/30 mx-auto rounded-full">
        <div className="w-16 h-1.5 bg-white rounded-full mx-auto"></div>
      </div>
    </div>

    {/* Dual Timeline Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
      {/* Education Section - Left Side */}
      <div className="relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l-9 5m9-5v6" />
            </svg>
          </div>
          <h3 className="text-4xl font-bold text-white">Education</h3>
        </div>
        
        {/* Timeline line */}
        <div className="absolute left-12 top-32 bottom-8 w-1 bg-gradient-to-b from-white/30 via-white/20 to-white/30"></div>
        
        <div className="space-y-8 mt-8">
          {education?.map((edu, index) => (
            <div key={edu.id} className="relative pl-28 group">
              {/* Timeline dot */}
              <div className="absolute left-10 top-6 w-4 h-4 bg-white rounded-full border-4 border-[#1C2A38] z-10 group-hover:scale-150 transition-transform duration-300"></div>
              
              {/* Icon container */}
              <div className="absolute left-4 top-4 w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm border border-white/20 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold">{index + 1}</span>
              </div>
              
              {/* Content card */}
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:border-white/30 group-hover:scale-[1.02]">
                <h4 className="text-2xl font-bold mb-3 text-white">
                  <InlineEditor
                    value={edu.degree_name || 'Degree Name'}
                    onSave={(value) => updateEducation(edu.id, { degree_name: value })}
                    isEditing={isEditing}
                    className="text-2xl font-bold bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white"
                  />
                </h4>
                <p className="text-xl mb-3 font-medium text-white/90">
                  <InlineEditor
                    value={edu.institute_name || 'Institute Name'}
                    onSave={(value) => updateEducation(edu.id, { institute_name: value })}
                    isEditing={isEditing}
                    className="text-xl bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white/90"
                  />
                </p>
                <p className="text-white/70 flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <InlineEditor
                    value={`${edu.started_at || 'Start'} - ${edu.ended_at || 'End'}`}
                    onSave={(value) => {
                      const dates = value.split(' - ');
                      if (dates.length === 2) {
                        updateEducation(edu.id, {
                          started_at: dates[0],
                          ended_at: dates[1]
                        });
                      }
                    }}
                    isEditing={isEditing}
                    className="bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white/70"
                  />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Section - Right Side */}
      <div className="relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
            </svg>
          </div>
          <h3 className="text-4xl font-bold text-white">Experience</h3>
        </div>
        
        {/* Timeline line */}
        <div className="absolute right-12 top-32 bottom-8 w-1 bg-gradient-to-b from-white/30 via-white/20 to-white/30"></div>
        
        <div className="space-y-8 mt-8">
          {jobs?.map((job, index) => (
            <div key={job.id} className="relative pr-28 group">
              {/* Timeline dot */}
              <div className="absolute right-10 top-6 w-4 h-4 bg-white rounded-full border-4 border-[#1C2A38] z-10 group-hover:scale-150 transition-transform duration-300"></div>
              
              {/* Icon container */}
              <div className="absolute right-4 top-4 w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm border border-white/20 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold">{index + 1}</span>
              </div>
              
              {/* Content card */}
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:border-white/30 group-hover:scale-[1.02]">
                <h4 className="text-2xl font-bold mb-3 text-white">
                  <InlineEditor
                    value={job.role || 'Job Role'}
                    onSave={(value) => updateJob(job.id, { role: value })}
                    isEditing={isEditing}
                    className="text-2xl font-bold bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white"
                  />
                </h4>
                <p className="text-xl mb-3 font-medium text-white/90">
                  <InlineEditor
                    value={job.company_name || 'Company Name'}
                    onSave={(value) => updateJob(job.id, { company_name: value })}
                    isEditing={isEditing}
                    className="text-xl bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white/90"
                  />
                </p>
                <p className="text-white/70 flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <InlineEditor
                    value={`${job.started_at || 'Start'} - ${job.ended_at || 'Present'}`}
                    onSave={(value) => {
                      const dates = value.split(' - ');
                      if (dates.length === 2) {
                        updateJob(job.id, {
                          started_at: dates[0],
                          ended_at: dates[1]
                        });
                      }
                    }}
                    isEditing={isEditing}
                    className="bg-transparent hover:bg-white/10 rounded-lg px-2 py-1 transition-colors text-white/70"
                  />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>

{/* Skills Section */}
<section id="skills" className="py-24 relative bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-20">
      <h2 className="text-6xl font-bold mb-6 text-[#1C2A38]">
        Skills
      </h2>
      <div className="w-32 h-1.5 bg-[#1C2A38]/30 mx-auto rounded-full">
        <div className="w-16 h-1.5 bg-[#1C2A38] rounded-full mx-auto"></div>
      </div>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
      {skills?.map((skill, index) => (
        <div
          key={skill.id}
          className="group relative bg-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 hover:border-[#1C2A38]/20 hover:scale-105 flex flex-col items-center"
        >
          {/* Background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1C2A38]/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          
          {/* Skill Logo */}
          <div className="mb-6">
            {skill.logo_url ? (
              <div className="w-20 h-20 bg-gradient-to-br from-[#1C2A38]/10 to-[#1C2A38]/5 rounded-2xl flex items-center justify-center p-4 border border-[#1C2A38]/10 group-hover:border-[#1C2A38]/20 transition-colors shadow-sm">
                <img 
                  src={skill.logo_url} 
                  alt={skill.name}
                  className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            ) : (
              <div className="w-20 h-20 bg-gradient-to-br from-[#1C2A38]/10 to-[#1C2A38]/5 rounded-2xl flex items-center justify-center text-3xl text-[#1C2A38]/40 border border-[#1C2A38]/10 group-hover:border-[#1C2A38]/20 transition-colors shadow-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            )}
          </div>

          {/* Circular Progress Ring - New Style */}
          <div className="relative w-28 h-28 mx-auto mb-6">
            {/* Outer decorative ring */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1C2A38]/5 to-[#1C2A38]/10 rounded-full border border-[#1C2A38]/10"></div>
            
            {/* Progress SVG */}
            <svg className="transform -rotate-90 w-28 h-28 absolute inset-0">
              {/* Background circle */}
              <circle
                cx="56"
                cy="56"
                r="44"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="none"
                className="shadow-sm"
              />
              {/* Progress circle */}
              <circle
                cx="56"
                cy="56"
                r="44"
                stroke="#1C2A38"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 44}`}
                strokeDashoffset={`${2 * Math.PI * 44 * (1 - (skill.proficiency || 0) / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out drop-shadow-sm"
              />
            </svg>
            
            {/* Percentage display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-[#1C2A38] drop-shadow-sm">
                {skill.proficiency || 0}%
              </span>
            </div>
            
            {/* Floating dot indicator */}
            <div className="absolute top-0 right-4 w-3 h-3 bg-[#1C2A38] rounded-full shadow-lg transform group-hover:scale-150 transition-transform duration-300"></div>
          </div>

          {/* Skill Name */}
          <h3 className="text-xl font-bold text-[#1C2A38] text-center mt-2">
            <InlineEditor
              value={skill.name || 'Skill Name'}
              onSave={(value) => updateSkill(skill.id, { name: value })}
              isEditing={isEditing}
              className="text-xl font-bold bg-transparent hover:bg-[#1C2A38]/10 rounded-lg px-2 py-1 transition-colors text-center w-full text-[#1C2A38]"
            />
          </h3>
        </div>
      ))}
    </div>

    {/* Empty State */}
    {(!skills || skills.length === 0) && (
      <div className="text-center py-16">
        <div className="w-32 h-32 bg-gradient-to-br from-[#1C2A38]/10 to-[#1C2A38]/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#1C2A38]/10">
          <svg className="w-16 h-16 text-[#1C2A38]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-[#1C2A38] mb-4">No Skills Yet</h3>
        <p className="text-xl text-[#1C2A38]/60 max-w-2xl mx-auto">
          Add your skills to showcase your expertise and capabilities.
        </p>
      </div>
    )}
  </div>
</section>

      <section
  id="projects"
  className="min-h-screen flex items-center px-8 py-24 bg-amber-50"
>
  <div className="max-w-7xl mx-auto w-full">
    <h2 className="text-6xl font-bold text-gray-900 mb-20 text-center">
      Case Studies
    </h2>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 relative">
      {projects?.map((project, index) => (
        <div
          key={project.id}
          className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2"
          style={{ 
            minHeight: "480px",
            background: "linear-gradient(135deg, #ffffff 0%, #fefce8 100%)"
          }}
        >
          {/* Project Number */}
          <div className="absolute top-6 left-6 z-10">
            <span className="text-6xl font-black text-amber-200/60 leading-none">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Content */}
          <div className="relative z-20 p-8 h-full flex flex-col">
            {/* Project Header */}
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
                <InlineEditor
                  value={project.name || 'Project Name'}
                  onSave={(value) => updateProject(project.id, { name: value })}
                  isEditing={isEditing}
                  className="text-2xl font-bold bg-transparent hover:bg-amber-50 rounded-lg transition-colors"
                />
              </h3>
              
              {/* Status Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.is_opensource && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Open Source
                  </span>
                )}
                {!project.is_published && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
                    Draft
                  </span>
                )}
              </div>
            </div>

            {/* Project Description */}
            <div className="flex-1 mb-8">
              <p className="text-gray-700 text-lg leading-relaxed">
                <InlineEditor
                  value={project.description || 'Project description... Click to edit and describe your amazing project, its challenges, and your solutions.'}
                  onSave={(value) => updateProject(project.id, { description: value })}
                  isEditing={isEditing}
                  type="textarea"
                  className="text-lg leading-relaxed bg-transparent hover:bg-amber-50 rounded-lg transition-colors resize-none"
                />
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              {project.project_url && (
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl font-semibold text-center transition-all duration-300 hover:from-amber-600 hover:to-amber-700 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 group"
                >
                  <span>Live Demo</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-2xl font-semibold text-center transition-all duration-300 hover:border-amber-400 hover:bg-amber-50 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 group"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span>Code</span>
                </a>
              )}
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-200/0 via-amber-100/0 to-amber-300/0 group-hover:from-amber-200/10 group-hover:via-amber-100/20 group-hover:to-amber-300/10 transition-all duration-500 rounded-3xl pointer-events-none" />
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-300/20 to-transparent rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-amber-200/10 to-transparent rounded-bl-3xl" />
        </div>
      ))}
    </div>

    {/* Empty State */}
    {(!projects || projects.length === 0) && (
      <div className="text-center py-20">
        <div className="w-32 h-32 bg-gradient-to-br from-amber-200 to-amber-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
          <svg className="w-16 h-16 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-4">No Projects Yet</h3>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Your amazing projects will appear here. Start by adding your first case study to showcase your work!
        </p>
      </div>
    )}
  </div>
</section>

      {/* Footer */}
      <footer className="py-10 relative overflow-hidden">
  <div className="absolute inset-0 bg-[#E5E7EB]"></div>
  
  <div className="max-w-5xl mx-auto px-6 relative z-10">
    <div className="flex justify-between items-center">
      <p className="text-black text-lg">
        © {new Date().getFullYear()} {user?.first_name} {user?.last_name}
      </p>
      {/* Social Links - Left Side (Static) */}
      <div className="flex items-center gap-12">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-70 transition-opacity"
          title="GitHub"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
        
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-70 transition-opacity"
          title="LinkedIn"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        </a>
        
        <a
          href="https://twitter.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-70 transition-opacity"
          title="Twitter"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        </a>
      </div>
      
    </div>
  </div>
</footer>
      
    </div>
  );
};

export default ModernTemplate;