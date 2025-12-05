import {motion} from "framer-motion"
const About = () => {
  return (
    <div
      name="about"
      className="w-full pt-28 lg:pt-32 overflow-x-hidden text-white"
    >
      <div className="p-4 mx-auto flex flex-col justify-center w-full h-full">
        
        <motion.div
          initial={{ y: -150, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, ease: "easeIn", duration: 0.4 }}
        >
          <p className="text-4xl font-bold inline border-b-4 border-gray-500">
            About
          </p>
        </motion.div>

        {/* About Text 01 */}
        <motion.p
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, ease: "easeIn", duration: 1 }}
          className="text-xl text-gray-400 mt-20 leading-8"
        >
          I'm <span className="text-pink-400 font-semibold">Rafiul Talukdar</span>, 
          a highly passionate & detail-focused <span className="text-blue-400 font-semibold">
          MERN Stack Developer</span> known for crafting clean, scalable, and visually engaging
          web experiences. I specialize in building dynamic user interfaces using 
          <span className="text-purple-400 font-semibold"> React.js, Tailwind CSS</span>, 
          paired with strong backend efficiency powered by 
          <span className="text-green-400 font-semibold"> Node.js, Express.js, MongoDB</span>, 
          and secure REST APIs.
        </motion.p>

        <br />

        {/* About Text 02 */}
        <motion.p
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, ease: "easeIn", duration: 1 }}
          className="text-xl text-gray-400 leading-8"
        >
          Currently, I'm diving deep into <span className="text-indigo-400 font-semibold">Next.js</span> 
          & full-stack optimization to deliver lightning-fast performance and 
          production-grade architectures. With a strong engineering mindset, 
          I focus on <span className="text-yellow-400 font-semibold">pixel-perfect design, API efficiency,</span> 
          and seamless user experience. My mission is simple: turn ideas into smart, elegant,
          and impactful digital products that truly stand out.
        </motion.p>

      </div>
    </div>
  );
};

export default About;
