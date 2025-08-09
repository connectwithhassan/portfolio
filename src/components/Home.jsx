import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import profileImage from '../assets/profile.jpg';
const Home = () => {
  const { ref, inView } = useInView({ threshold: 0.1, rootMargin: '-64px 0px 0px 0px' });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  const handleAnimationEnd = () => {
    setAnimate(false);
  };

  return (
    <section
      id="home"
      ref={ref}
      onAnimationEnd={handleAnimationEnd}
      className={`w-full min-h-screen pt-16 flex flex-col justify-center items-center py-12 px-2 sm:py-16 sm:px-4 max-w-full sm:max-w-3xl mx-auto text-center transition-opacity duration-700 
        ${animate ? 'animate__animated animate__fadeInDown animate__faster' : ''}`}
    >
      <img
        src={profileImage}
        alt="Profile"
        className="w-48 h-48 rounded-full mb-6 object-contain object-center shadow-lg"
      />
      <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyan-600 transition-colors duration-500">Syed Muhammad Hassan Abbas Naqvi</h1>
      <p className="text-base xs:text-lg sm:text-xl text-gray-700 dark:text-gray-200 transition-colors duration-500">I am a dedicated software engineer with great interest in front-end development, currently doing BS in Software Engineering. I specialize in front end development and create beautifully designed, responsive websites using HTML, CSS, Tailwind & Javascript.</p>
    </section>
  );
};

export default Home;
