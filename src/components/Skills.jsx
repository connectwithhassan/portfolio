import React from 'react';
import { useInView } from 'react-intersection-observer';

import reactIcon from '../assets/react.svg';
import htmlIcon from '../assets/html.png';
import cssIcon from '../assets/css.png';
import tailwindIcon from '../assets/tailwind.jpg';
import jsIcon from '../assets/js.png';
import sqlIcon from '../assets/sql.png';
import javaIcon from '../assets/java.png';
import pythonIcon from '../assets/python.png';
import aiIcon from '../assets/ai.png';
import vscodeIcon from '../assets/vscode.png';

const iconStyle = {
  width: '50px',
  height: '50px',
  margin: '0 20px',
  transition: 'transform 0.3s ease',
  cursor: 'pointer',
};

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.3 });

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.2)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <section
      id="skills"
      ref={ref}
      className={`w-full min-h-screen flex flex-col justify-center py-12 px-2 sm:py-16 sm:px-4 max-w-full sm:max-w-3xl mx-auto transition-opacity duration-700 ${
        inView ? 'animate__animated animate__fadeInRight animate__faster opacity-100' : 'opacity-0'
      }`}
    >
      <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-cyan-600 transition-colors duration-500 text-center">
        My TechStack
      </h2>
      <div className="flex justify-center flex-wrap gap-y-8 sm:gap-y-6 mt-6">
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={reactIcon}
            alt="React"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={htmlIcon}
            alt="HTML"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={cssIcon}
            alt="CSS"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={tailwindIcon}
            alt="Tailwind CSS"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={jsIcon}
            alt="JavaScript"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={sqlIcon}
            alt="SQL"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={javaIcon}
            alt="Java"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={pythonIcon}
            alt="Python"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={aiIcon}
            alt="AI"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
        <div className="w-1/3 sm:w-1/5 flex justify-center">
          <img
            src={vscodeIcon}
            alt="VS Code"
            style={iconStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
