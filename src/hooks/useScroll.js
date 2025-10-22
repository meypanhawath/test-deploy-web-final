import { useRef, useCallback } from 'react';

export const useScroll = () => {
  const homeHeroRef = useRef(null);

  const scrollToHomeHero = useCallback(() => {
    homeHeroRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  return { homeHeroRef, scrollToHomeHero };
};