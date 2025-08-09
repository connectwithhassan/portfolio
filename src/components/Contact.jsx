import React from 'react';
import { useInView } from 'react-intersection-observer';
import { FaLinkedin, FaInstagram, FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const { ref, inView } = useInView({ threshold: 0.3 });
  return (
    <section
      id="contact"
      ref={ref}
      className={`min-h-screen flex flex-col justify-center items-center py-16 px-4 max-w-3xl mx-auto text-center space-y-12 transition-opacity duration-700 ${inView ? 'animate__animated animate__fadeIn animate__faster opacity-100' : 'opacity-0'}`}
    >
      <h2 className=" text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-cyan-600 transition-colors duration-500">Contact</h2>
      <ul className="flex flex-row justify-center gap-4 sm:gap-6 mb-4 text-2xl text-gray-700 dark:text-[#a8ff2e] transition-colors duration-500">
        <li><a href="https://www.linkedin.com/in/syed-muhammad-hassan-abbas-naqvi-a92218323" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a></li>
        <li><a href="https://www.instagram.com/its._.hassannn/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a></li>
        <li><a href="https://github.com/connectwithhassan" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a></li>
        <li><a href="mailto:hassanabbasoffical.110@gmail.com" aria-label="Email"><FaEnvelope /></a></li>
        <li><a href="https://wa.me/+923172143178" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a></li>
      </ul>
      <p className="text-xs xs:text-sm text-gray-500">Copyright © All rights reserved 2024</p>
    </section>
  );
};

export default Contact; 