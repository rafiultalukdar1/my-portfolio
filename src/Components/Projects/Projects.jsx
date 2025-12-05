/* eslint-disable react/no-unescaped-entities */

import { motion } from "framer-motion";
import { BsGithub } from 'react-icons/bs';

import tourista from "../../assets/projectsImage/project-01.png";
import electron from "../../assets/projectsImage/project-02.png";
import tourisManagement from "../../assets/projectsImage/project-03.png";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full overflow-x-hidden pl-4 py-20 border-b-[1px] border-b-black"
    >
      <motion.div
        initial={{ y: -150, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, x: { type: "spring" }, opacity: { duration: 1 }, ease: "easeIn", duration: 0.4 }}
      >
        <p className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline">
          Projects
        </p>
        <p className="py-6 text-gray-400 text-xl">These are the technologies I've worked with</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">

        {/* ========= 1st Project ========= */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
          className="w-full bg-[#3546352a] p-4 xl:px-12 h-auto xl:py-10 rounded-lg shadow-shadowOne flex flex-col bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:gray-900 transition-colors duration-1000 relative overflow-hidden"
        >
          <div className="w-full h-60 overflow-hidden rounded-lg">
            <div className="h-[220px] overflow-x-hidden overflow-y-scroll">
              <img className="h-auto w-full group-hover:scale-110 duration-300 cursor-pointer" src={tourista} alt="tourista" />
            </div>
          </div>

          <div className="w-full mt-5 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h3 className="text-base uppercase font-bold">GreenNest</h3>

              <a
                href="https://greennest-webproject.netlify.app/"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 transition duration-300">
                Live Link
              </a>
            </div>

            <p className="text-sm tracking-wide mt-3 hover:text-gray-100 duration-300">
              GreenNest is a React SPA for indoor plant lovers to explore plants and access care guidance.
            </p>

            <div className="flex justify-between mt-1">
              <a
                href="https://github.com/rafiultalukdar1/GreenNest.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> GitHub
              </a>
              <a
                href="https://github.com/rafiultalukdar1/GreenNest.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> GitHub
              </a>
            </div>
          </div>
        </motion.div>

        {/* ========= 2nd Project ========= */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
          className="w-full bg-[#3546352a] p-4 xl:px-12 h-auto xl:py-10 rounded-lg shadow-shadowOne flex flex-col bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:gray-900 transition-colors duration-1000 relative overflow-hidden"
        >

          <div className="w-full h-60 overflow-hidden rounded-lg">
            <div className="h-[220px] overflow-x-hidden overflow-y-scroll">
              <img className="h-auto w-full group-hover:scale-110 duration-300 cursor-pointer" src={electron} alt="electron repair" />
            </div>
          </div>

          <div className="w-full mt-5 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base uppercase font-bold">EventSphere</h3>

              <a href="https://rafi-tenth-assignment.netlify.app/" target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 transition duration-300">
                Live Link
              </a>
            </div>

            <p className="text-sm tracking-wide mt-3 hover:text-gray-100 duration-300">
              EventSphere lets users create, join, and manage local community events.
            </p>

            <div className="flex justify-between mt-1">
              <a
                href="https://github.com/rafiultalukdar1/event-sphere-client.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> Client
              </a>

              <a
                href="https://github.com/rafiultalukdar1/event-sphere-server.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> Server
              </a>
            </div>
          </div>
        </motion.div>

        {/* ========= 3rd Project ========= */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, x: { type: "spring", stiffness: 50 }, opacity: { duration: 1 }, ease: "easeIn", duration: 1 }}
          className="w-full bg-[#3546352a] p-4 xl:px-12 h-auto xl:py-10 rounded-lg shadow-shadowOne flex flex-col bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:gray-900 transition-colors duration-1000 relative overflow-hidden"
        >

          <div className="w-full h-60 overflow-hidden rounded-lg">
            <div className="h-[220px] overflow-x-hidden overflow-y-scroll">
              <img className="h-auto w-full group-hover:scale-110 duration-300 cursor-pointer" src={tourisManagement} alt="tourism management" />
            </div>
          </div>

          <div className="w-full mt-5 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h3 className="text-base uppercase font-bold">ProductHub</h3>

              <a href="https://producthub-client.vercel.app/"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 transition duration-300">
                Live Link
              </a>
            </div>

            <p className="text-sm tracking-wide mt-3 hover:text-gray-100 duration-300">
              ProductHub is a sleek platform for managing and showcasing products with full CRUD features and analytics.
            </p>

            <div className="flex justify-between mt-1">
              <a
                href="https://github.com/rafiultalukdar1/producthub-client.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> Client
              </a>

              <a
                href="https://github.com/rafiultalukdar1/producthub-server.git"
                target="_blank"
                className="text-xs text-white px-2 py-1 rounded bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-80 flex items-center gap-1 transition duration-300">
                <BsGithub /> Server
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
