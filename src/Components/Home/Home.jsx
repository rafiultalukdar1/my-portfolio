/* eslint-disable react/no-unescaped-entities */
import { FaArrowDown } from "react-icons/fa";
import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';
import resume from '../../assets/Resume.pdf';

const Home = () => {
  const handleType = (count) => {
    console.log(count);
  }

  const handleDone = () => {
    console.log(`Done after 5 loops!`);
  }

  return (
    <div className="overflow-x-hidden text-white min-h-screen flex items-center">
      <div className="hero w-full">
        <div className="hero-content flex-col lg:flex-row-reverse items-center justify-between lg:mt-2 mt-20">
          {/* Profile Image */}
          <motion.img
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
            src="https://i.ibb.co.com/S4jhR89C/IMG-4543.jpg"
            className="max-w-xs rounded-full border-4 border-indigo-500 shadow-lg"
          />

          {/* Text Content */}
          <div className="lg:mr-16 text-center lg:text-left mt-10 lg:mt-0">
            {/* Name */}
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
              className="lg:text-5xl text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-400 to-pink-500 bg-clip-text text-transparent"
            >
              I'm Rafiul Talukdar
            </motion.h1>

            {/* Typewriter Role */}
            <motion.h2
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
              className="lg:text-3xl text-2xl font-semibold mt-4"
            >
              <span className="bg-gradient-to-r from-green-400 via-yellow-300 to-orange-500 bg-clip-text text-transparent">
                <Typewriter
                  words={['MERN Stack Developer', 'Frontend Specialist', 'React Interface Builder']}
                  loop={true}
                  cursor
                  cursorStyle='_'
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                  onLoopDone={handleDone}
                  onType={handleType}
                />
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
              className="py-6 md:w-2/3 text-[17px] leading-8 text-gray-200"
            >
              Creative and detail-oriented <span className="text-blue-500 font-semibold">MERN Stack Developer </span> 
              specializing in crafting responsive, user-centric web interfaces with 
              <span className="text-pink-400 font-semibold"> React, Tailwind CSS, Redux Toolkit</span> and modern UI animations. 
              Passionate about scalable backend design using <span className="text-green-500 font-semibold">Node.js, Express.js, MongoDB</span>, 
              and optimized API structures. Dedicated to transforming ideas into seamless digital experiences 
              with <span className="text-purple-500 font-semibold">clean code</span>, performance-driven architecture, 
              and pixel-perfect design precision.
            </motion.p>

            {/* Resume Button */}
            <motion.a
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
              href={resume} download="Rafiul_Talukdar_Resume"
              className="relative inline-flex items-center px-12 py-3 overflow-hidden text-lg font-medium text-indigo-600 border-2 border-indigo-600 rounded-full hover:text-white group hover:bg-gray-50 mt-4"
            >
              <span className="absolute left-0 block w-full h-0 transition-all bg-indigo-600 opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
              <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                <FaArrowDown />
              </span>
              <span className="relative">Resume</span>
              <FaArrowDown className="ml-1" />
            </motion.a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
