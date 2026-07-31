import { TypeAnimation } from "react-type-animation";
import profile from "../assets/images/profile.jpeg";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] bg-cyan-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Hi, I'm{" "}
            <span className="inline-block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent whitespace-nowrap">
              Ashish Yadav
            </span>
          </h1>

          <div className="mt-6 text-2xl md:text-3xl font-semibold text-white h-12">

            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "JavaScript Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
            Passionate Frontend Developer creating modern, responsive and
            user-friendly web applications using React, JavaScript and
            Tailwind CSS. I enjoy transforming ideas into beautiful digital
            experiences with clean code and smooth UI.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-5 mt-10">

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-cyan-500/40 transition"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Download Resume
            </motion.a>

          </div>

          {/* Social Icons */}

          <div className="flex gap-6 mt-10">

            <motion.a
              whileHover={{ scale: 1.15, rotate: 5 }}
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-2xl hover:bg-cyan-500 transition"
            >
              <FaGithub />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, rotate: -5 }}
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-2xl hover:bg-cyan-500 transition"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15 }}
              href="mailto:youremail@gmail.com"
              className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-2xl hover:bg-cyan-500 transition"
            >
              <FaEnvelope />
            </motion.a>

          </div>

        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-30"></div>

            <img
              src={profile}
              alt="Ashish Yadav"
              className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-full object-cover border-[6px] border-cyan-400 shadow-[0_0_60px_rgba(6,182,212,0.45)] hover:scale-105 transition duration-500"
            />

          </motion.div>

        </motion.div>

      </div>

      {/* Scroll Down */}

      <motion.a
        href="#about"
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-400 text-3xl"
      >
        <FaArrowDown />
      </motion.a>

    </section>
  );
}

export default Hero;