import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css';

const WhatsAppButton = ({ theme }) => {
  const [hovered, setHovered] = useState(false);
  const isDark = theme === 'dark';

  return (
    <a
      href="https://wa.me/+923172143178"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed z-50 bottom-6 right-6 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 whatsapp-pill-btn ${hovered ? 'whatsapp-pill-btn--expanded' : ''}`}
      style={{
        boxShadow: '0 4px 16px var(--shadow-color)',
        backgroundColor: 'var(--button-bg-color)',
        color: isDark ? 'var(--neon-green)' : 'black',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className={`whatsapp-pill-text transition-all duration-300${hovered ? ' opacity-100 max-w-xs ml-3' : ' opacity-0 max-w-0 ml-0'}`}
        style={{ color: isDark ? 'black' : 'black' }}
      >
        WhatsApp me
      </span>
      <span className={`${hovered ? 'ml-2' : 'mx-auto'} block`}>
        <FaWhatsapp
          size={28}
          className="flex-shrink-0"
          style={{
            fill: isDark ? 'black' : 'currentColor',
            stroke: isDark ? 'var(--neon-green)' : 'none',
            strokeWidth: isDark ? 2 : 0,
          }}
        />
      </span>
    </a>
  );
};

export default WhatsAppButton;
