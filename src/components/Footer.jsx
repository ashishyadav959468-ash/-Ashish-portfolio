import Reveal from "./Reveal";

import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-10">
      <Reveal>
        <div className="max-w-7xl mx-auto px-6">

          {/* Top Footer */}

          <div className="flex flex-col md:flex-row justify-between items-center gap-8">

            {/* Left */}

            <div className="text-center md:text-left">

              <h2 className="text-3xl font-bold">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Ashish
                </span>
              </h2>

              <p className="text-gray-400 mt-2">
                React Developer | Frontend Developer
              </p>

            </div>

            {/* Center Navigation */}

            <div className="flex flex-wrap justify-center gap-8 text-gray-300">

              <a
                href="#home"
                className="hover:text-cyan-400 transition duration-300"
              >
                Home
              </a>

              <a
                href="#about"
                className="hover:text-cyan-400 transition duration-300"
              >
                About
              </a>

              <a
                href="#skills"
                className="hover:text-cyan-400 transition duration-300"
              >
                Skills
              </a>

              <a
                href="#projects"
                className="hover:text-cyan-400 transition duration-300"
              >
                Projects
              </a>

              <a
                href="#contact"
                className="hover:text-cyan-400 transition duration-300"
              >
                Contact
              </a>

            </div>

            {/* Right Icons */}

            <div className="flex gap-4">

              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-cyan-500 hover:scale-110 p-3 rounded-xl text-xl transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-cyan-500 hover:scale-110 p-3 rounded-xl text-xl transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="#home"
                className="bg-cyan-500 hover:bg-cyan-600 hover:scale-110 p-3 rounded-xl text-xl transition-all duration-300"
                title="Back to Top"
              >
                <FaArrowUp />
              </a>

            </div>

          </div>

          {/* Bottom */}

          <div className="border-t border-slate-800 mt-10 pt-6 text-center">

            <p className="text-gray-400">
              © {currentYear}{" "}
              <span className="text-cyan-400 font-semibold">
                Ashish Yadav
              </span>
              . All Rights Reserved.
            </p>

          </div>

        </div>
      </Reveal>
    </footer>
  );
}

export default Footer;