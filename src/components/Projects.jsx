import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import quizGameImage from '../assets/quiz game.jpg';
import snakeGameImage from '../assets/snakegame.jpg';
import scholarsHavenImage from '../assets/Scholar\'s haven1.jpg';

const Projects = () => {
  const { ref, inView } = useInView({ threshold: 0.2, rootMargin: '-64px 0px 0px 0px' });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (inView) setAnimate(true);
  }, [inView]);

  const handleAnimationEnd = () => {
    setAnimate(false);
  };

  return (
    <section
      id="projects"
      ref={ref}
      onAnimationEnd={handleAnimationEnd}
      className={`w-full min-h-screen pt-16 flex flex-col justify-center py-12 px-2 sm:py-16 sm:px-4 max-w-full sm:max-w-3xl mx-auto text-center transition-opacity duration-200
        ${animate ? 'animate__animated animate__fadeInUp animate__faster' : ''}`}
    >
      <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyan-600 transition-colors duration-500">Projects I Have Worked On</h2>
      <ul className="list-disc pl-4 sm:pl-6 space-y-10 sm:space-y-12 text-sm xs:text-base sm:text-lg text-gray-700 dark:text-gray-200 transition-colors duration-500">
        <li className="flex flex-col items-center">
          <a href="https://github.com/connectwithhassan/QuizGame.git" target="_blank" rel="noopener noreferrer" className="mb-2">
            <img src={quizGameImage} alt="Python Quiz Game" className="w-64 h-auto rounded shadow-lg" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Python Quiz Game:</strong> <span className="text-sm xs:text-xs sm:text-sm">A visually appealing quiz game created using Python programming. It features various question formats, tracks your score, and provides feedback, making it both educational and entertaining.</span>
        </li>
        <li className="flex flex-col items-center">
          <a href="https://github.com/connectwithhassan/SnakeGame.git" target="_blank" rel="noopener noreferrer" className="mb-2">
            <img src={snakeGameImage} alt="Java Snake Game" className="w-64 h-auto rounded shadow-lg" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Java Snake Game:</strong> <span className="text-sm xs:text-xs sm:text-sm">A classic arcade game recreated in Java. The player controls a snake that grows longer by eating food, while avoiding obstacles and its own body. The game features simple yet addictive gameplay, and often includes features like power-ups and multiple difficulty levels.</span>
        </li>
        <li className="flex flex-col items-center">
          <a href="https://github.com/connectwithhassan/Scholars-Haven.git" target="_blank" rel="noopener noreferrer" className="mb-2">
            <img src={scholarsHavenImage} alt="Scholar's Haven" className="w-64 h-auto rounded shadow-lg" />
          </a>
          <strong className="text-base xs:text-lg sm:text-xl">Scholar's Haven:</strong> <span className="text-sm xs:text-xs sm:text-sm">Scholar's Haven is an educational website offering a variety of programs, including undergraduate, postgraduate, and PhD courses. It provides detailed information about the institution and its owners, as well as a convenient query form for students to seek assistance. The website also features a user-friendly signup process for prospective students.</span>
        </li>
      </ul>
    </section>
  );
};

export default Projects;
