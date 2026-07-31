import Reveal from "./Reveal";
import projects from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-slate-900"
    >
      <Reveal>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <h2 className="text-5xl font-bold text-center">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 text-center mt-5 mb-16 max-w-2xl mx-auto">
            Some of the projects I've built while learning and improving my
            development skills.
          </p>

          {/* Projects Grid */}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project, index) => (

              <div
                key={index}
                className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400 hover:-translate-y-3 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300"
              >

                {/* Project Image */}

                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                </div>

                {/* Content */}

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mt-4 leading-7">
                    {project.description}
                  </p>

                  {/* Technologies */}

                  <div className="flex flex-wrap gap-2 mt-6">

                    {project.technologies.map((tech) => (

                      <span
                        key={tech}
                        className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Buttons */}

                  <div className="flex gap-4 mt-8">

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-2.5 rounded-lg font-semibold transition duration-300"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-cyan-500 hover:bg-cyan-500 px-5 py-2.5 rounded-lg font-semibold transition duration-300"
                    >
                      <FaGithub />
                      GitHub
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </Reveal>
    </section>
  );
}

export default Projects;