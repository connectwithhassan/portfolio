import React, { useState } from 'react';
import DarkModeToggle from './DarkModeToggle';

const Navbar = ({ theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
<nav className="w-full py-3 xs:py-4 sticky top-0 z-50 shadow-md" style={{ backgroundColor: 'var(--nav-bg-color)', color: 'var(--nav-text-color)', transition: 'background-color 0.3s ease, color 0.3s ease' }}>
      <div className="flex items-center justify-between max-w-5xl mx-auto px-2 sm:px-4">
        {/* Hamburger Icon - only visible on mobile */} 
        <button
          className="block sm:hidden focus:outline-none"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          style={{ color: 'black' }}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {/* Nav Links */} 
        <ul
          className={`flex flex-col sm:flex-row justify-center gap-2 sm:gap-8 m-0 p-0 list-none
            absolute sm:static top-14 left-0 w-full sm:w-auto sm:bg-transparent overflow-hidden
            transition-[max-height,opacity] duration-500 ease-in-out
            ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'} sm:max-h-full sm:opacity-100 sm:pointer-events-auto`}
          style={{ backgroundColor: menuOpen ? 'var(--nav-bg-color)' : 'transparent' }}
        >
          <li><a className="block px-4 py-2 font-semibold transition" href="#home" onClick={() => setMenuOpen(false)} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>Home</a></li>
          <li><a className="block px-4 py-2 font-semibold transition" href="#about" onClick={() => setMenuOpen(false)} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>About</a></li>
          <li><a className="block px-4 py-2 font-semibold transition" href="#education" onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            const el = document.getElementById('education');
            const navbar = document.querySelector('nav');
            const offset = navbar ? navbar.offsetHeight : 0;
            if (el) {
              const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>Education</a></li>
          {/* Removed Experience link */}
          <li><a className="block px-4 py-2 font-semibold transition" href="#skills" onClick={() => setMenuOpen(false)} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>Skills</a></li>
          <li><a className="block px-4 py-2 font-semibold transition" href="#projects" onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            const el = document.getElementById('projects');
            const navbar = document.querySelector('nav');
            const offset = navbar ? navbar.offsetHeight : 0;
            if (el) {
              const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>Projects</a></li>
          <li><a className="block px-4 py-2 font-semibold transition" href="#contact" onClick={() => setMenuOpen(false)} style={{ color: 'var(--nav-text-color)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--link-hover-color)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--nav-text-color)'}>Contact</a></li>
        </ul>
        <DarkModeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </nav>
  );
};

export default Navbar;
