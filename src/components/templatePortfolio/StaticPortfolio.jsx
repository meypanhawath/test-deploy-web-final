import React from 'react';
import heroImage from "../../assets/Adri.jpg";
import workspaceImage from "../../assets/myApproach.jpg";

const StaticPortfolio = () => {
  // Static data - you can customize this content
  const staticData = {
    user: {
      first_name: "Alex",
      last_name: "Johnson",
      about_me: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies. I love solving complex problems and creating user-friendly digital experiences that make a difference.",
      profile_picture: heroImage
    },
    education: [
      {
        id: 1,
        degree_name: "Bachelor of Computer Science",
        institute_name: "Stanford University",
        started_at: "2016",
        ended_at: "2020"
      },
      {
        id: 2,
        degree_name: "Full Stack Web Development",
        institute_name: "MIT Professional Education",
        started_at: "2020",
        ended_at: "2021"
      }
    ],
    jobs: [
      {
        id: 1,
        role: "Senior Frontend Developer",
        company_name: "TechCorp Inc.",
        started_at: "2022",
        ended_at: "Present"
      },
      {
        id: 2,
        role: "Full Stack Developer",
        company_name: "StartUp Ventures",
        started_at: "2020",
        ended_at: "2022"
      },
      {
        id: 3,
        role: "Junior Developer",
        company_name: "WebSolutions LLC",
        started_at: "2019",
        ended_at: "2020"
      }
    ],
    skills: [
      {
        id: 1,
        name: "React",
        proficiency: 90,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      },
      {
        id: 2,
        name: "JavaScript",
        proficiency: 95,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
      },
      {
        id: 3,
        name: "TypeScript",
        proficiency: 85,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
      },
      {
        id: 4,
        name: "Node.js",
        proficiency: 88,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
      },
      {
        id: 5,
        name: "Python",
        proficiency: 80,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
      },
      {
        id: 6,
        name: "MongoDB",
        proficiency: 75,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
      },
      {
        id: 7,
        name: "AWS",
        proficiency: 70,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg"
      },
      {
        id: 8,
        name: "Docker",
        proficiency: 65,
        logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
      }
    ],
    projects: [
      {
        id: 1,
        name: "E-Commerce Platform",
        description: "Built a full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard. Handled over 10,000 monthly active users.",
        project_url: "https://demo-ecommerce.example.com",
        github_url: "https://github.com/alexjohnson/ecommerce-platform",
        is_opensource: true,
        is_published: true
      },
      {
        id: 2,
        name: "Task Management App",
        description: "Developed a collaborative task management application with real-time updates using Socket.io. Includes drag-and-drop functionality, team collaboration, and progress tracking.",
        project_url: "https://taskflow.example.com",
        github_url: "https://github.com/alexjohnson/task-management",
        is_opensource: true,
        is_published: true
      },
      {
        id: 3,
        name: "Weather Dashboard",
        description: "Created a responsive weather dashboard with data visualization using Chart.js. Integrates with multiple weather APIs and provides 7-day forecasts with interactive charts.",
        project_url: "https://weather-dash.example.com",
        github_url: "https://github.com/alexjohnson/weather-dashboard",
        is_opensource: false,
        is_published: true
      }
    ]
  };

  const { user, education, jobs, skills, projects } = staticData;

  return (
    <div className="min-h-screen font-sans bg-[#E5E7EB] text-slate-800">
      {/* Header */}
      <header className="top-0 left-0 right-0 z-50 w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 bg-amber-50 shadow-sm sticky">
        <div className="text-xl font-bold text-gray-900">
          {user.first_name} {user.last_name}
        </div>
        <nav className="flex items-center gap-4 sm:gap-6">
          {['Home', 'About', 'Experience', 'Skills', 'Projects'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium hover:text-blue-600 transition-all hover:scale-105 text-gray-900"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-between px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 max-w-7xl mx-auto">
        <div className="flex-1 pr-0 lg:pr-12">
          {/* Available Badge */}
          <div className="inline-block mb-6 px-4 sm:px-6 py-2 bg-[#FFFBEB] backdrop-blur-sm rounded-full border border-gray-400 text-sm font-medium text-black">
            ✨ Available for opportunities
          </div>

          {/* Name */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 lg:mb-8">
            Hey, I'm {user.first_name} {user.last_name}
          </h1>
          
          {/* Social Links */}
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 lg:mb-12">
            {[
              { name: 'GitHub', url: 'https://github.com/alexjohnson' },
              { name: 'LinkedIn', url: 'https://linkedin.com/in/alexjohnson' },
              { name: 'Twitter', url: 'https://twitter.com/alexjohnson' },
              { name: 'Portfolio', url: 'https://alexjohnson.dev' }
            ].map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl hover:scale-110 transition-all border border-white/40"
              >
                <span className="text-sm sm:text-base font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a 
              href="#projects" 
              className="px-6 sm:px-8 lg:px-12 py-3 sm:py-4 text-sm sm:text-base lg:text-lg text-gray-800 bg-amber-50 rounded-full hover:bg-amber-50 transition-colors border-2 border-black font-medium text-center"
            >
              View Projects
            </a>
            <a 
              href="#experience" 
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white/60 backdrop-blur-sm rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all border border-white-40 text-gray-800 text-center"
            >
              My Experience
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex-1 flex justify-end mt-8 lg:mt-0">
          <div className="relative w-full max-w-sm lg:max-w-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl transform -rotate-2"></div>
            <div className="relative rounded-3xl w-full aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src={user.profile_picture}
                alt={`${user.first_name} ${user.last_name}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={workspaceImage}
                alt="Workspace"
                className="rounded-3xl w-full h-auto object-cover shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 lg:mb-12">
                About me
              </h2>
              <div className="mb-8 lg:mb-10">
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed text-justify">
                  {user.about_me}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience Section */}
      <section id="experience" className="py-16 sm:py-20 lg:py-24 relative bg-[#1C2A38]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 lg:mb-6 text-white">
              Education & Experience
            </h2>
            <div className="w-24 sm:w-32 h-1.5 bg-white/30 mx-auto rounded-full">
              <div className="w-12 sm:w-16 h-1.5 bg-white rounded-full mx-auto"></div>
            </div>
          </div>

          {/* Dual Timeline Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12">
            {/* Education Section */}
            <div className="relative">
              <div className="text-center mb-8 lg:mb-12">
                <div className="inline-flex items-center justify-center w-16 lg:w-20 h-16 lg:h-20 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
                  <svg className="w-8 lg:w-10 h-8 lg:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l-9 5m9-5v6" />
                  </svg>
                </div>
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white">Education</h3>
              </div>
              
              <div className="space-y-6 lg:space-y-8 mt-6 lg:mt-8">
                {education.map((edu, index) => (
                  <div key={edu.id} className="relative pl-4 lg:pl-28">
                    <div className="bg-white/10 backdrop-blur-sm p-6 lg:p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:border-white/30">
                      <h4 className="text-xl lg:text-2xl font-bold mb-2 lg:mb-3 text-white">
                        {edu.degree_name}
                      </h4>
                      <p className="text-lg lg:text-xl mb-2 lg:mb-3 font-medium text-white/90">
                        {edu.institute_name}
                      </p>
                      <p className="text-white/70 flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{edu.started_at} - {edu.ended_at}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Section */}
            <div className="relative">
              <div className="text-center mb-8 lg:mb-12">
                <div className="inline-flex items-center justify-center w-16 lg:w-20 h-16 lg:h-20 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
                  <svg className="w-8 lg:w-10 h-8 lg:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                  </svg>
                </div>
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white">Experience</h3>
              </div>
              
              <div className="space-y-6 lg:space-y-8 mt-6 lg:mt-8">
                {jobs.map((job, index) => (
                  <div key={job.id} className="relative pr-4 lg:pr-28">
                    <div className="bg-white/10 backdrop-blur-sm p-6 lg:p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:border-white/30">
                      <h4 className="text-xl lg:text-2xl font-bold mb-2 lg:mb-3 text-white">
                        {job.role}
                      </h4>
                      <p className="text-lg lg:text-xl mb-2 lg:mb-3 font-medium text-white/90">
                        {job.company_name}
                      </p>
                      <p className="text-white/70 flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{job.started_at} - {job.ended_at}</span>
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
      <section id="skills" className="py-16 sm:py-20 lg:py-24 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 lg:mb-6 text-[#1C2A38]">
              Skills
            </h2>
            <div className="w-24 sm:w-32 h-1.5 bg-[#1C2A38]/30 mx-auto rounded-full">
              <div className="w-12 sm:w-16 h-1.5 bg-[#1C2A38] rounded-full mx-auto"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
            {skills.map((skill, index) => (
              <div
                key={skill.id}
                className="group relative bg-white p-4 sm:p-6 lg:p-8 rounded-2xl lg:rounded-3xl shadow-lg lg:shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-100 hover:border-[#1C2A38]/20 hover:scale-105 flex flex-col items-center"
              >
                {/* Skill Logo */}
                <div className="mb-4 lg:mb-6">
                  {skill.logo_url ? (
                    <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#1C2A38]/10 to-[#1C2A38]/5 rounded-xl lg:rounded-2xl flex items-center justify-center p-2 sm:p-3 lg:p-4 border border-[#1C2A38]/10 group-hover:border-[#1C2A38]/20 transition-colors shadow-sm">
                      <img 
                        src={skill.logo_url} 
                        alt={skill.name}
                        className="w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#1C2A38]/10 to-[#1C2A38]/5 rounded-xl lg:rounded-2xl flex items-center justify-center border border-[#1C2A38]/10 group-hover:border-[#1C2A38]/20 transition-colors shadow-sm">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#1C2A38]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Circular Progress Ring */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 mx-auto mb-4 lg:mb-6">
                  <svg className="transform -rotate-90 w-full h-full absolute inset-0">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                      className="shadow-sm"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="#1C2A38"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 * (1 - skill.proficiency / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out drop-shadow-sm"
                    />
                  </svg>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1C2A38] drop-shadow-sm">
                      {skill.proficiency}%
                    </span>
                  </div>
                </div>

                {/* Skill Name */}
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1C2A38] text-center mt-2">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-12 lg:mb-20 text-center">
            Case Studies
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 relative">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group relative bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2"
                style={{ 
                  minHeight: "400px",
                  background: "linear-gradient(135deg, #ffffff 0%, #fefce8 100%)"
                }}
              >
                {/* Content */}
                <div className="relative z-20 p-6 lg:p-8 h-full flex flex-col">
                  {/* Project Header */}
                  <div className="mb-4 lg:mb-6">
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 lg:mb-4 leading-tight">
                      {project.name}
                    </h3>
                    
                    {/* Status Badges */}
                    <div className="flex flex-wrap gap-2 mb-3 lg:mb-4">
                      {project.is_opensource && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                          Open Source
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="flex-1 mb-6 lg:mb-8">
                    <p className="text-gray-700 text-sm lg:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2 lg:gap-3 mt-auto">
                    {project.project_url && (
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 lg:px-6 py-3 lg:py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl lg:rounded-2xl font-semibold text-center transition-all duration-300 hover:from-amber-600 hover:to-amber-700 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 group text-sm lg:text-base"
                      >
                        <span>Live Demo</span>
                        <svg className="w-3 h-3 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-4 lg:px-6 py-3 lg:py-4 bg-white text-gray-900 border-2 border-gray-300 rounded-xl lg:rounded-2xl font-semibold text-center transition-all duration-300 hover:border-amber-400 hover:bg-amber-50 hover:shadow-lg hover:scale-105 flex items-center justify-center space-x-2 group text-sm lg:text-base"
                      >
                        <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        <span>Code</span>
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
      <footer className="py-8 sm:py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#E5E7EB]"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-black text-base sm:text-lg">
              © {new Date().getFullYear()} {user.first_name} {user.last_name}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-6 sm:gap-8 lg:gap-12">
              <a
                href="https://github.com/alexjohnson"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                title="GitHub"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              
              <a
                href="https://linkedin.com/in/alexjohnson"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                title="LinkedIn"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              
              <a
                href="https://twitter.com/alexjohnson"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                title="Twitter"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 24 24">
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

export default StaticPortfolio;