import Reveal from "./Reveal";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

function Skills() {
  const skills = [
    {
      icon: <FaHtml5 />,
      name: "HTML5",
    },
    {
      icon: <FaCss3Alt />,
      name: "CSS3",
    },
    {
      icon: <FaJs />,
      name: "JavaScript",
    },
    {
      icon: <FaReact />,
      name: "React",
    },
    {
      icon: <SiTailwindcss />,
      name: "Tailwind CSS",
    },
    {
      icon: <FaBootstrap />,
      name: "Bootstrap",
    },
    {
      icon: <FaNodeJs />,
      name: "Node.js",
    },
    {
      icon: <SiExpress />,
      name: "Express.js",
    },
    {
      icon: <SiMongodb />,
      name: "MongoDB",
    },
    {
      icon: <SiMysql />,
      name: "MySQL",
    },
    {
      icon: <FaGitAlt />,
      name: "Git",
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 px-6"
    >
      <Reveal>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <h2 className="text-5xl font-bold text-center">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-center text-gray-400 mt-5 max-w-2xl mx-auto">
            Here are the technologies and tools I use to build modern,
            responsive and high-performance web applications.
          </p>

          {/* Skills Grid */}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-16">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="group bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:border-cyan-400 hover:-translate-y-3 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300"
              >
                <div className="text-6xl text-cyan-400 flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>

                <h3 className="text-xl font-bold text-white">
                  {skill.name}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </Reveal>
    </section>
  );
}

export default Skills;