import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import InlineEditor from '../editor/InlineEditor';

const ModernTemplate = ({ data, styles, isEditing }) => {
  const { updateUser, updateEducation, updateJob, updateSkill, updateProject, updateSocialAccount } = usePortfolio();

  if (!data) {
    return <div>No data available</div>;
  }

  const { user, education, jobs, skills, projects, social_accounts } = data;

  return (
    <div className={`min-h-screen font-sans bg-white text-gray-800`} style={{
      '--primary-color': '#2563eb',
      '--secondary-color': '#374151', 
      '--accent-color': '#ef4444'
    }}>
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <div className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>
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
                className="text-2xl font-bold"
                style={{ color: 'var(--primary-color)' }}
              />
            </div>
            <div className="flex gap-6">
              {['About', 'Education', 'Experience', 'Skills', 'Projects'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition-colors hover:text-blue-600"
                  style={{ color: 'var(--secondary-color)' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6" style={{ color: 'var(--primary-color)' }}>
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
              className="text-5xl font-bold"
              style={{ color: 'var(--primary-color)' }}
            />
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'var(--secondary-color)' }}>
            <InlineEditor
              value={user?.about_me || 'A passionate professional...'}
              onSave={(value) => updateUser(user.id, { about_me: value })}
              isEditing={isEditing}
              type="textarea"
              className="text-xl"
              style={{ color: 'var(--secondary-color)' }}
            />
          </p>
          <div className="flex justify-center gap-4">
            {social_accounts?.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                style={{ color: 'var(--primary-color)' }}
              >
                <span className="text-lg">{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--primary-color)' }}>
            Education
          </h2>
          <div className="space-y-8">
            {education?.map((edu) => (
              <div key={edu.id} className="flex gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--primary-color)' }}>
                    <InlineEditor
                      value={edu.degree_name || 'Degree Name'}
                      onSave={(value) => updateEducation(edu.id, { degree_name: value })}
                      isEditing={isEditing}
                      className="text-xl font-semibold"
                      style={{ color: 'var(--primary-color)' }}
                    />
                  </h3>
                  <p className="text-lg mb-1" style={{ color: 'var(--primary-color)' }}>
                    <InlineEditor
                      value={edu.institute_name || 'Institute Name'}
                      onSave={(value) => updateEducation(edu.id, { institute_name: value })}
                      isEditing={isEditing}
                      className="text-lg"
                      style={{ color: 'var(--primary-color)' }}
                    />
                  </p>
                  <p className="" style={{ color: 'var(--secondary-color)' }}>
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
                      style={{ color: 'var(--secondary-color)' }}
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--primary-color)' }}>
            Experience
          </h2>
          <div className="space-y-8">
            {jobs?.map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--primary-color)' }}>
                  <InlineEditor
                    value={job.role || 'Job Role'}
                    onSave={(value) => updateJob(job.id, { role: value })}
                    isEditing={isEditing}
                    className="text-xl font-semibold"
                    style={{ color: 'var(--primary-color)' }}
                  />
                </h3>
                <p className="text-lg mb-1" style={{ color: 'var(--primary-color)' }}>
                  <InlineEditor
                    value={job.company_name || 'Company Name'}
                    onSave={(value) => updateJob(job.id, { company_name: value })}
                    isEditing={isEditing}
                    className="text-lg"
                    style={{ color: 'var(--primary-color)' }}
                  />
                </p>
                <p className="mb-4" style={{ color: 'var(--secondary-color)' }}>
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
                    style={{ color: 'var(--secondary-color)' }}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--primary-color)' }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {skills?.map((skill) => (
              <span
                key={skill.id}
                className="px-4 py-2 rounded-full font-medium"
                style={{ 
                  backgroundColor: 'var(--accent-color)',
                  color: 'white'
                }}
              >
                <InlineEditor
                  value={skill.name || 'Skill Name'}
                  onSave={(value) => updateSkill(skill.id, { name: value })}
                  isEditing={isEditing}
                  className="px-4 py-2 rounded-full font-medium"
                  style={{ color: 'white' }}
                />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--primary-color)' }}>
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects?.map((project) => (
              <div key={project.id} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--primary-color)' }}>
                  <InlineEditor
                    value={project.name || 'Project Name'}
                    onSave={(value) => updateProject(project.id, { name: value })}
                    isEditing={isEditing}
                    className="text-xl font-semibold"
                    style={{ color: 'var(--primary-color)' }}
                  />
                </h3>
                <p className="mb-4" style={{ color: 'var(--secondary-color)' }}>
                  <InlineEditor
                    value={project.description || 'Project description...'}
                    onSave={(value) => updateProject(project.id, { description: value })}
                    isEditing={isEditing}
                    type="textarea"
                    style={{ color: 'var(--secondary-color)' }}
                  />
                </p>
                <div className="flex gap-3">
                  {project.project_url && (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--primary-color)' }}
                      className="hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--secondary-color)' }}
                      className="hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ backgroundColor: 'var(--secondary-color)', color: 'white' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p>© {new Date().getFullYear()} {user?.first_name} {user?.last_name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ModernTemplate;