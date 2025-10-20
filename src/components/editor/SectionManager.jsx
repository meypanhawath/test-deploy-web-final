import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import AboutManager from './sections/AboutManager';
import EducationManager from './sections/EducationManager';
import JobsManager from './sections/JobsManager';
import SkillsManager from './sections/SkillsManager';
import ProjectsManager from './sections/ProjectsManager';
import SocialManager from './sections/SocialManager';

const SectionManager = ({ section }) => {
  const { portfolioData } = usePortfolio();

  if (!portfolioData) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading...
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case 'about':
        return <AboutManager user={portfolioData.user} />;
      case 'education':
        return <EducationManager education={portfolioData.education} />;
      case 'jobs':
        return <JobsManager jobs={portfolioData.jobs} />;
      case 'skills':
        return <SkillsManager skills={portfolioData.skills} />;
      case 'projects':
        return <ProjectsManager projects={portfolioData.projects} />;
      case 'social':
        return <SocialManager socialAccounts={portfolioData.social_accounts} />;
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="p-6">
      {renderSection()}
    </div>
  );
};

export default SectionManager;