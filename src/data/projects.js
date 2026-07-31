import patient from "../assets/images/doctor.jpg";
import gym from "../assets/images/gym.jpg";
import portfolio from "../assets/images/porfolio.webp";

const projects = [
  {
    id: 1,
    image: patient,
    title: "Patient Appointment Booking System",
    description:
      "A MERN stack web application for booking doctor appointments with authentication and an admin dashboard.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind"
    ],
    github: "https://github.com/yourusername/patient-booking",
    demo: "https://patient-booking.vercel.app",
  },

  {
    id: 2,
    image: gym,
    title: "Yes Fit Gym Website",
    description:
      "A premium animated gym website built with React, Tailwind CSS and Framer Motion.",
    technologies: [
      "React",
      "Tailwind",
      "Framer Motion"
    ],
    github: "https://github.com/yourusername/yesfit",
    demo: "https://yes-fit-gym-demo.vercel.app",
  },

  {
    id: 3,
    image: portfolio,
    title: "Personal Portfolio",
    description:
      "A modern developer portfolio showcasing projects, skills and contact information.",
    technologies: [
      "React",
      "Tailwind",
      "Vite"
    ],
    github: "https://github.com/yourusername/portfolio",
    demo: "https://portfolio.vercel.app",
  },
];

export default projects;