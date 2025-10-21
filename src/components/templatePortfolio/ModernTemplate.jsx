import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import InlineEditor from '../editor/InlineEditor';
import heroImage from "../../assets/Adri.jpg";

const ModernTemplate = ({ data, styles, isEditing }) => {
  const { updateUser, updateEducation, updateJob, updateSkill, updateProject, updateSocialAccount } = usePortfolio();

  if (!data) {
    return <div>No data available</div>;
  }

  const { user, education, jobs, skills, projects, social_accounts } = data;

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-slate-800" style={{
      '--primary-color': '#3b82f6',
      '--secondary-color': '#8b5cf6', 
      '--accent-color': '#06b6d4',
      '--dark': '#1e293b',
      '--light': '#f8fafc'
    }}>
      {/* Floating Navigation */}
      <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-4xl px-6">
        <nav className="bg-white/80 backdrop-blur-xl rounded-full shadow-lg border border-white/20 px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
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
            <div className="flex gap-8">
              {['About', 'Education', 'Experience', 'Skills', 'Projects'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium hover:text-blue-600 transition-all hover:scale-105"
                  style={{ color: 'var(--dark)' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="about" className="min-h-screen flex items-center justify-between px-8 py-32 max-w-7xl mx-auto mt-20">
        {/* Left Content */}
        <div className="flex-1 pr-12">
          {/* Available Badge */}
          <div className="inline-block mb-6 px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 text-sm font-medium text-blue-600">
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

          {/* About Text */}
          <p className="text-2xl text-gray-700 mb-12 leading-relaxed">
            <InlineEditor
              value={user?.about_me || 'I help small businesses and entrepreneurs build meaningful digital experiences.'}
              onSave={(value) => updateUser(user.id, { about_me: value })}
              isEditing={isEditing}
              type="textarea"
              className="text-2xl text-gray-700"
            />
          </p>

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

        {/* Right Content - Profile Image */}
        <div className="flex-1 flex justify-end">
          <div className="relative w-full max-w-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl transform -rotate-2"></div>
            <div className="relative rounded-3xl w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg flex items-center justify-center overflow-hidden">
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
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-6">
            {education?.map((edu, index) => (
              <div 
                key={edu.id} 
                className="group bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      <InlineEditor
                        value={edu.degree_name || 'Degree Name'}
                        onSave={(value) => updateEducation(edu.id, { degree_name: value })}
                        isEditing={isEditing}
                        className="text-2xl font-bold"
                      />
                    </h3>
                    <p className="text-xl mb-2 font-medium" style={{ color: 'var(--dark)' }}>
                      <InlineEditor
                        value={edu.institute_name || 'Institute Name'}
                        onSave={(value) => updateEducation(edu.id, { institute_name: value })}
                        isEditing={isEditing}
                        className="text-xl"
                      />
                    </p>
                    <p className="text-slate-600">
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
                      />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
            
            <div className="space-y-12">
              {jobs?.map((job, index) => (
                <div key={job.id} className="relative pl-20">
                  <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">
                    💼
                  </div>
                  
                  <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]">
                    <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      <InlineEditor
                        value={job.role || 'Job Role'}
                        onSave={(value) => updateJob(job.id, { role: value })}
                        isEditing={isEditing}
                        className="text-2xl font-bold"
                      />
                    </h3>
                    <p className="text-xl mb-2 font-medium" style={{ color: 'var(--dark)' }}>
                      <InlineEditor
                        value={job.company_name || 'Company Name'}
                        onSave={(value) => updateJob(job.id, { company_name: value })}
                        isEditing={isEditing}
                        className="text-xl"
                      />
                    </p>
                    <p className="text-slate-600">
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
                      />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {skills?.map((skill, index) => (
              <span
                key={skill.id}
                className="px-6 py-3 rounded-full font-semibold text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer"
                style={{ 
                  background: `linear-gradient(135deg, ${index % 3 === 0 ? '#3b82f6' : index % 3 === 1 ? '#8b5cf6' : '#06b6d4'}, ${index % 3 === 0 ? '#8b5cf6' : index % 3 === 1 ? '#06b6d4' : '#3b82f6'})`
                }}
              >
                <InlineEditor
                  value={skill.name || 'Skill Name'}
                  onSave={(value) => updateSkill(skill.id, { name: value })}
                  isEditing={isEditing}
                  className="font-semibold"
                  style={{ color: 'white' }}
                />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects?.map((project, index) => (
              <div 
                key={project.id} 
                className="group bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                    {index + 1}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    <InlineEditor
                      value={project.name || 'Project Name'}
                      onSave={(value) => updateProject(project.id, { name: value })}
                      isEditing={isEditing}
                      className="text-2xl font-bold"
                    />
                  </h3>
                  <p className="mb-6 text-slate-600 leading-relaxed">
                    <InlineEditor
                      value={project.description || 'Project description...'}
                      onSave={(value) => updateProject(project.id, { description: value })}
                      isEditing={isEditing}
                      type="textarea"
                    />
                  </p>
                  <div className="flex gap-4">
                    {project.project_url && (
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition-all hover:scale-105"
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full font-medium hover:shadow-lg transition-all hover:scale-105 border border-white/40"
                        style={{ color: 'var(--dark)' }}
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-blue-900"></div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <p className="text-white/80 text-lg">
            © {new Date().getFullYear()} {user?.first_name} {user?.last_name}. Crafted with passion.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ModernTemplate;