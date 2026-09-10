import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const scrollToElement = () => {
        const el = document.getElementById(id) || document.querySelector('[data-anchor="' + id + '"]');
        if (el) {
          const yOffset = -90; // offset for sticky navbar
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      };

      // Check multiple times to guarantee scroll after routing and rendering
      scrollToElement();
      const t1 = setTimeout(scrollToElement, 50);
      const t2 = setTimeout(scrollToElement, 150);
      const t3 = setTimeout(scrollToElement, 350);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    }
  }, [pathname, hash]);

  return null;
};
