import { motion } from "framer-motion";

const projects = [
  {
    title: "My Portfolio",
    description:
      "This very site — a responsive, animated portfolio showcasing my work, built with React, TailwindCSS, and Framer Motion.",
    tech: ["React", "TailwindCSS", "Framer Motion", "Vite"],
    github: "https://github.com/lateefat1-ajayi/Web2-Portfolio",
    live: "https://thedevlateefat.netlify.app/",
  },
  {
    title: "Rent Direct",
    description:
      "A full-stack web app that connects landlords and tenants directly — removing middlemen from the rental process. Includes secure authentication, lease documents, and a smooth user experience.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    github: "https://github.com/lateefat1-ajayi/RentDirect.git",
    live: "https://rentdirect-rd.netlify.app/", 
  },
  {
    title: "Weather App",
    description:
      "A responsive app that fetches and displays real-time weather data using a public REST API.",
    tech: ["React", "API", "TailwindCSS"],
    github: "https://github.com/lateefat1-ajayi/Day-four.git",
    live: "https://fourthsky.netlify.app/",
  },
  {
    title: "Food Recipe Finder",
    description:
      "An app where users can search and view recipes fetched from a recipe API. Built during the 30 Days 30 Apps challenge.",
    tech: ["React", "API", "CSS"],
    github: "https://github.com/lateefat1-ajayi/Day-ten.git",
    live: "https://dayten.netlify.app/",
  },
  {
    title: "Music Explorer",
    description:
      "A sleek interface for exploring and playing sample music using external APIs. Built as part of the 30 Days 30 Apps challenge.",
    tech: ["React", "JavaScript", "API"],
    github: "https://github.com/lateefat1-ajayi/Day-twelve.git",
    live: "https://daytwelve.netlify.app/",
  },
  {
    title: "Coming Soon Project",
    description:
      "A work in progress. Currently building something new that will soon join my portfolio!",
    tech: ["React", "MongoDB"],
    github: "#",
    live: null,
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen px-6 py-16 bg-slate-950 text-slate-100">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold text-center mb-12 text-teal"
      >
        Projects
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="bg-slate-900 p-6 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all"
          >
            <h3 className="text-xl font-semibold mb-2 text-teal">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm mb-4">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs border border-teal px-3 py-1 rounded-full text-teal"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  className="text-sm px-4 py-2 border border-teal rounded-lg text-teal hover:bg-teal hover:text-dark transition"
                >
                  GitHub
                </a>
              )}
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  className="text-sm px-4 py-2 bg-teal text-dark font-medium rounded-lg hover:bg-teal/80 transition"
                >
                  Live Demo
                </a>
              ) : (
                <span className="text-xs italic text-slate-500">
                  Coming Soon 🚧
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
