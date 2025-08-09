import React from 'react';

const DarkModeToggle = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={`p-2 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        theme === 'dark'
          ? 'bg-gray-800 text-[#39ff14] focus:ring-[#39ff14] focus:ring-offset-gray-900' // neon green
          : 'bg-[#a8ff2e] text-black focus:ring-[#a8ff2e] focus:ring-offset-white'
      } transition-colors duration-300`}
    >
      {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
};

export default DarkModeToggle;
