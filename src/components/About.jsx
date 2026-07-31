import Reveal from "./Reveal";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaCode,
} from "react-icons/fa";

function About() {
  const cards = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      value: "B.Sc. Information Technology (Mumbai University)",
    },
    {
      icon: <FaLaptopCode />,
      title: "Experience",
      value: "Patient Appointment System, Gym Website, Portfolio Website",
    },
    {
      icon: <FaCode />,
      title: "Tech Stack",
      value:
        "React, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL, Git",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Navi Mumbai, Maharashtra",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-slate-900 px-6"
    >
      <Reveal>
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <h2 className="text-4xl md:text-5xl font-bold text-center">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 text-center mt-6 max-w-3xl mx-auto text-lg leading-8">
            I'm a passionate Frontend Developer who enjoys creating
            beautiful, responsive and user-friendly web applications.
            I love learning new technologies and turning ideas into
            real-world digital experiences.
          </p>

          {/* Cards */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all duration-300"
              >
                <div className="text-4xl text-cyan-400 mb-5">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {card.title}
                </h3>

                <p className="text-gray-400 mt-3 leading-7">
                  {card.value}
                </p>
              </div>
            ))}

          </div>

        </div>
      </Reveal>
    </section>
  );
}

export default About;