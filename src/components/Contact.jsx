import Reveal from "./Reveal";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-slate-950"
    >
      <Reveal>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <h2 className="text-5xl font-bold text-center">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind or want to work together?
            Feel free to contact me.
          </p>

          <div className="grid md:grid-cols-2 gap-16 mt-16">

            {/* Left Side */}

            <div>

              <h3 className="text-3xl font-bold mb-8">
                Let's Connect
              </h3>

              <div className="space-y-6">

                <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-slate-900 transition duration-300">

                  <div className="bg-cyan-500 p-4 rounded-xl text-2xl">
                    <FaEnvelope />
                  </div>

                  <div>
                    <p className="text-gray-400">Email</p>
                    <p className="text-lg font-medium">
                      ashishyadav959468@gmail.com
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-slate-900 transition duration-300">

                  <div className="bg-cyan-500 p-4 rounded-xl text-2xl">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <p className="text-gray-400">Phone</p>
                    <p className="text-lg font-medium">
                      +91 8104932783
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-slate-900 transition duration-300">

                  <div className="bg-cyan-500 p-4 rounded-xl text-2xl">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <p className="text-gray-400">Location</p>
                    <p className="text-lg font-medium">
                      Navi Mumbai, Maharashtra
                    </p>
                  </div>

                </div>

              </div>

              {/* Social Icons */}

              <div className="flex gap-5 mt-10">

                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-800 hover:bg-cyan-500 hover:scale-110 p-4 rounded-xl text-2xl transition-all duration-300"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-800 hover:bg-cyan-500 hover:scale-110 p-4 rounded-xl text-2xl transition-all duration-300"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

            {/* Right Side */}

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400 transition duration-300"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400 transition duration-300"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400 resize-none transition duration-300"
              ></textarea>

              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-600 hover:scale-105 px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-cyan-500/40"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </Reveal>
    </section>
  );
}

export default Contact;