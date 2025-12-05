import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion } from "framer-motion";

const Contact = () => {
  const notify = () => toast("Message delivered successfully!");
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_qbk5smc', 'template_8naj6cs', form.current, {
      publicKey: 'zaVXBtmtcUO5dQM27',
    });
  };

  return (
    <div name="contact" className="w-full pt-32 text-white overflow-hidden">
      <div className="flex flex-col px-4 mx-auto max-w-4xl">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
            Get in Touch
          </h2>
          <p className="mt-3 text-gray-400 text-lg">
            Let’s build something extraordinary together.
          </p>
        </motion.div>

        {/* Contact Box */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="backdrop-blur-md bg-[#ffffff0a] border border-[#ffffff28] shadow-[0_0_25px_#7b3eff55] rounded-2xl p-8"
        >
          <form ref={form} onSubmit={sendEmail} className="grid gap-6">
            {/* Floating Input */}
            <div className="relative">
              <input
                type="text"
                name="user_name"
                required
                className="w-full bg-transparent border border-purple-500/40 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
              />
              <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all pointer-events-none group-focus-within:text-pink-400">
                Your Name
              </label>
            </div>

            <div className="relative">
              <input
                type="email"
                name="user_email"
                required
                className="w-full bg-transparent border border-purple-500/40 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
              />
              <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all">
                Your Email
              </label>
            </div>

            <div className="relative">
              <textarea
                name="message"
                required
                rows="5"
                className="w-full bg-transparent border border-purple-500/40 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition"
              ></textarea>
              <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all">
                Your Message
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={notify}
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold tracking-wide shadow-[0_0_20px_#6d28d955] hover:shadow-[0_0_35px_#8b5cf655] transition"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
