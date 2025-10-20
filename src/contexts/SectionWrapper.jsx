// components/SectionWrapper.jsx
import { useEffect } from 'react';
import { useSectionTheme } from '../contexts/SectionThemeContext';

const SectionWrapper = ({ theme = 'default', children, className = '' }) => {
  const { setCurrentSection } = useSectionTheme();

  useEffect(() => {
    setCurrentSection(theme);
    
    // Reset to default when component unmounts
    return () => setCurrentSection('default');
  }, [theme, setCurrentSection]);

  return (
    <section className={className}>
      {children}
    </section>
  );
};

export default SectionWrapper;