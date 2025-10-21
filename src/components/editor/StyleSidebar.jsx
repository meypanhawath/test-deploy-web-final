import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import InlineEditor from '../editor/InlineEditor';

const ModernTemplate = ({ data, styles, isEditing }) => {
  const { updateUser, updateEducation, updateJob, updateSkill, updateProject, updateSocialAccount } = usePortfolio();

  if (!data) {
    return <div>No data available</div>;
  }

  const { user, education, jobs, skills, projects, social_accounts } = data;

  // Get color values from styles
  const getColorValue = (colorClass) => {
    const colorMap = {
      'blue-600': '#2563eb',
      'green-600': '#16a34a',
      'purple-600': '#9333ea',
      'red-600': '#dc2626',
      'gray-700': '#374151',
      'gray-800': '#1f2937',
      'blue-900': '#1e3a8a',
      'red-500': '#ef4444',
      'yellow-500': '#eab308',
      'pink-500': '#ec4899',
    };
    return colorMap[colorClass] || '#2563eb';
  };

  const primaryColor = getColorValue(styles?.colors?.primary || 'blue-600');
  const secondaryColor = getColorValue(styles?.colors?.secondary || 'gray-700');
  const accentColor = getColorValue(styles?.colors?.accent || 'red-500');

  // Get font family
  const fontFamilyMap = {
    'inter': 'ui-sans-serif, system-ui, -apple-system, sans-serif',
    'roboto': 'Roboto, sans-serif',
    'open-sans': '"Open Sans", sans-serif',
    'lato': 'Lato, sans-serif',
    'montserrat': 'Montserrat, sans-serif',
  };
  const fontFamily = fontFamilyMap[styles?.fontFamily || 'inter'];

  return (
    <div 
      className="min-h-screen font-sans text-slate-800" 
      style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #dbeafe 100%)',
        fontFamily: fontFamily,
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
        '--accent-color': accentColor,
      }}
    >
      {/* Floating Navigation */}
      <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-4xl px-6">
        <nav className="bg-white/80 backdrop-blur-xl rounded-full shadow-xl border border-white/20 px-8 py-4">
          <div className="flex justify-between items-center">
            <div 
              className="text-xl font-bold"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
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
                  className="text-sm font-medium hover:scale-105 transition-all"
                  style={{ color: 'var(--secondary-color)' }}
                  onMouseEnter={(e) => e.target.style.color = primaryColor}
                  onMouseLeave={(e) => e.target.style.color = secondaryColor}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="about" className="pt-40 pb-32 relative overflow-hidden">
        <div 
          className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: primaryColor }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: secondaryColor }}
        ></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div 
            className="inline-block mb-6 px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 text-sm font-medium"
            style={{ color: primaryColor }}
          >
            ✨ Available for opportunities
          </div>
          
          <h1 
            className="text-7xl font-bold mb-6 leading-tight"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${accentColor})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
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
              className="text-7xl font-bold"
            />
          </h1>
          
          <p className="text-2xl mb-12 max-w-3xl mx-auto leading-relaxed text-slate-700">
            <InlineEditor
              value={user?.about_me || 'A passionate professional crafting digital experiences...'}
              onSave={(value) => updateUser(user.id, { about_me: value })}
              isEditing={isEditing}
              type="textarea"
              className="text-2xl"
            />
          </p>
          
          <div className="flex justify-center gap-4 mb-12">
            {social_accounts?.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-white/40"
              >
                <span 
                  className="text-lg font-medium"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
            >
              View Projects
            </a>
            <a 
              href="#experience" 
              className="px-8 py-4 bg-white/60 backdrop-blur-sm rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all border border-white/40 text-slate-700"
            >
              My Experience
            </a>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Education
            </h2>
            <div 
              className="w-24 h-1 mx-auto rounded-full"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
            ></div>
          </div>
          
          <div className="space-y-6">
            {education?.map((edu, index) => (
              <div 
                key={edu.id} 
                className="group bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-6">
                  <div 
                    className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 
                      className="text-2xl font-bold mb-2"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      <InlineEditor
                        value={edu.degree_name || 'Degree Name'}
                        onSave={(value) => updateEducation(edu.id, { degree_name: value })}
                        isEditing={isEditing}
                        className="text-2xl font-bold"
                      />
                    </h3>
                    <p className="text-xl mb-2 font-medium" style={{ color: 'var(--secondary-color)' }}>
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
            <h2 
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Experience
            </h2>
            <div 
              className="w-24 h-1 mx-auto rounded-full"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
            ></div>
          </div>
          
          <div className="relative">
            <div 
              className="absolute left-8 top-0 bottom-0 w-0.5"
              style={{ background: `linear-gradient(to bottom, ${primaryColor}, ${secondaryColor})` }}
            ></div>
            
            <div className="space-y-12">
              {jobs?.map((job, index) => (
                <div key={job.id} className="relative pl-20">
                  <div 
                    className="absolute left-0 w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg text-2xl"
                    style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                  >
                    💼
                  </div>
                  
                  <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]">
                    <h3 
                      className="text-2xl font-bold mb-2"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      <InlineEditor
                        value={job.role || 'Job Role'}
                        onSave={(value) => updateJob(job.id, { role: value })}
                        isEditing={isEditing}
                        className="text-2xl font-bold"
                      />
                    </h3>
                    <p className="text-xl mb-2 font-medium" style={{ color: 'var(--secondary-color)' }}>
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
        <div 
          className="absolute inset-0 opacity-10"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${accentColor})` }}
        ></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Skills
            </h2>
            <div 
              className="w-24 h-1 mx-auto rounded-full"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
            ></div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            {skills?.map((skill, index) => (
              <span
                key={skill.id}
                className="px-6 py-3 rounded-full font-semibold text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer"
                style={{ 
                  background: `linear-gradient(135deg, ${
                    index % 3 === 0 ? primaryColor : index % 3 === 1 ? secondaryColor : accentColor
                  }, ${
                    index % 3 === 0 ? secondaryColor : index % 3 === 1 ? accentColor : primaryColor
                  })`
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
            <h2 
              className="text-5xl font-bold mb-4"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Projects
            </h2>
            <div 
              className="w-24 h-1 mx-auto rounded-full"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
            ></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects?.map((project, index) => (
              <div 
                key={project.id} 
                className="group bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/40 hover:scale-[1.02]"
              >
                <div 
                  className="h-48 relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${accentColor})` }}
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                    {index + 1}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 
                    className="text-2xl font-bold mb-3"
                    style={{
                      background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                  >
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
                        className="px-6 py-3 text-white rounded-full font-medium hover:shadow-lg transition-all hover:scale-105"
                        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full font-medium hover:shadow-lg transition-all hover:scale-105 border border-white/40 text-slate-700"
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
        <div 
          className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, #1e293b, ${primaryColor}40)` }}
        ></div>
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