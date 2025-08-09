import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const { ref, inView } = useInView({ threshold: 0.2 });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  const handleAnimationEnd = () => {
    setAnimate(false);
  };

  return (
    <section
      id="about"
      ref={ref}
      onAnimationEnd={handleAnimationEnd}
      className={`w-full min-h-screen pt-16 flex flex-col justify-center py-12 px-2 sm:py-16 sm:px-4 max-w-full sm:max-w-3xl mx-auto transition-opacity duration-700
        ${animate ? 'animate__animated animate__fadeInLeft animate__faster' : ''}`}
    >
      <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyan-600 transition-colors duration-500">About Me</h2>
      <p className="text-base xs:text-lg sm:text-xl text-gray-700 dark:text-gray-200 transition-colors duration-500">My name is Syed Muhammad Hassan Abbas, a committed software engineer passionate about front-end development. Currently, I am a student at Sir Syed University of Engineering and Technology, Karachi, pursuing Software Engineering. I build user-friendly web interfaces with HTML, Tailwind CSS, and JavaScript, and also have backend experience with Java and Python. My goal is to use my technical and creative skills to build innovative software solutions for positive social impact.</p>
    </section>
  );
};

export default About; 