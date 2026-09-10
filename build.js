import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const scratchDir = 'C:/Users/D sanjay kumar/.gemini/antigravity-ide/brain/e62ad936-a7da-4c80-afb7-63f918021f82/scratch';
const roots = [
  'C:/Users/D sanjay kumar/Downloads/ABS',
  'C:/Users/D sanjay kumar/Favorites/absfinal/abs'
];

console.log('--- 1. Deploying enriched Campus, Academics, and StudentLife pages ---');
const pagesToCopy = [
  { src: 'CampusOverview.tsx', dstRel: 'src/pages/campus/CampusOverview.tsx' },
  { src: 'AcademicsOverview.tsx', dstRel: 'src/pages/academics/AcademicsOverview.tsx' },
  { src: 'StudentLifeOverview.tsx', dstRel: 'src/pages/student-life/StudentLifeOverview.tsx' },
];

pagesToCopy.forEach(item => {
  const srcFile = path.join(scratchDir, item.src);
  if (fs.existsSync(srcFile)) {
    roots.forEach(root => {
      const dstFile = path.join(root, item.dstRel);
      fs.copyFileSync(srcFile, dstFile);
      console.log('Copied ' + item.src + ' to ' + dstFile);
    });
  }
});

console.log('--- 2. Updating ScrollToTop.tsx for 100% reliable hash scrolling ---');
const newScrollToTop = `import { useEffect } from 'react';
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
`;

roots.forEach(root => {
  fs.writeFileSync(path.join(root, 'src/components/common/ScrollToTop.tsx'), newScrollToTop, 'utf8');
});
console.log('ScrollToTop.tsx updated in all repos.');

console.log('--- 3. Updating Navbar.tsx to handle same-page anchor clicks ---');
roots.forEach(root => {
  const navBarPath = path.join(root, 'src/components/layout/Navbar.tsx');
  if (fs.existsSync(navBarPath)) {
    let code = fs.readFileSync(navBarPath, 'utf8');
    
    // Add smooth scroll trigger on link click
    code = code.replace(/onClick=\{\(\) => setActiveDropdown\(null\)\}/g, `onClick={() => {
                                      setActiveDropdown(null);
                                      if (child.href && child.href.includes('#')) {
                                        const hashId = child.href.split('#')[1];
                                        setTimeout(() => {
                                          const el = document.getElementById(hashId) || document.querySelector('[data-anchor="' + hashId + '"]');
                                          if (el) {
                                            const yOffset = -90;
                                            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                                            window.scrollTo({ top: y, behavior: 'smooth' });
                                          }
                                        }, 50);
                                      }
                                    }}`);
    fs.writeFileSync(navBarPath, code, 'utf8');
  }
});
console.log('Navbar.tsx updated with direct anchor smooth-scrolling.');

console.log('--- 4. Verifying build in Downloads/ABS ---');
try {
  execSync('npm --prefix "C:\\\\Users\\\\D sanjay kumar\\\\Downloads\\\\ABS" run build', { stdio: 'inherit' });
  console.log('Build verified in Downloads/ABS with 0 errors!');
} catch (e) {
  console.error('Build error in Downloads/ABS:', e);
  process.exit(1);
}

console.log('--- 5. Verifying build in Favorites/absfinal/abs ---');
try {
  execSync('npm --prefix "C:\\\\Users\\\\D sanjay kumar\\\\Favorites\\\\absfinal\\\\abs" run build', { stdio: 'inherit' });
  console.log('Build verified in Favorites/absfinal/abs with 0 errors!');
} catch (e) {
  console.error('Build error in Favorites/absfinal/abs:', e);
  process.exit(1);
}
