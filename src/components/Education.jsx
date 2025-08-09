import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

import matriculationImage from '../assets/matriculation.png';
import intermediateImage from '../assets/Intermediate.png';
import bachelorsImage from '../assets/Bachelours.jpeg';

const Education = () => {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  const handleAnimationEnd = () => {
    setAnimate(false);
  };

  return (
    <section
      id="education"
      ref={ref}
      onAnimationEnd={handleAnimationEnd}
      className={`w-full min-h-screen flex flex-col justify-center py-12 px-2 sm:py-16 sm:px-4 max-w-full sm:max-w-3xl mx-auto transition-opacity duration-700
        ${animate ? 'animate__animated animate__fadeInLeft animate__faster' : ''}`}
    >
      <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-cyan-600 transition-colors duration-500 text-center">My Education</h2>
      <ul className="list-none space-y-10 sm:space-y-12 text-gray-700 dark:text-gray-200 transition-colors duration-500">
        <li className="flex flex-col items-center">
          <a href="#" className="mb-2">
            <img src={matriculationImage} alt="Matriculation" className="w-40 h-40 rounded-full shadow-lg object-cover" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Matriculation:</strong>
          <span className="text-sm xs:text-xs sm:text-sm text-center max-w-xl">SSC in Computer Science, S.M Public Academy, Campus 4 (2018-2020)</span>
        </li>
        <li className="flex flex-col items-center">
          <a href="#" className="mb-2">
            <img src={intermediateImage} alt="Intermediate" className="w-40 h-40 rounded-full shadow-lg object-cover" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Intermediate:</strong>
          <span className="text-sm xs:text-xs sm:text-sm text-center max-w-xl">HSC in Computer Science, Government College Formen, Nazimabad no.2 (2020-2022)</span>
        </li>
        <li className="flex flex-col items-center">
          <a href="#" className="mb-2">
            <img src={bachelorsImage} alt="Bachelors" className="w-40 h-40 rounded-full shadow-lg object-cover" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Bachelors:</strong>
          <span className="text-sm xs:text-xs sm:text-sm text-center max-w-xl">BSc in Software Engineering, Sir Syed University Of Engineering and Technology (2022 - Present)</span>
        </li>
      </ul>
    </section>
  );
};

export default Education;
