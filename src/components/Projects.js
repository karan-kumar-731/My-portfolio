import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    title: "E-commerce Platform",
    link: "https://client-side-swart.vercel.app/", 
    description:
      "Designed and developed a React.js frontend for a modern e-commerce site, with product listings, cart, authentication, responsive UI & API integration. Deployed on Vercel.",
    stack: ["React.js", "Tailwind", "API", "Vercel"],
    isLiveDemo: true,
  },
  {
    title: "StaffFlow Manager (MERN)",
    github: "https://github.com/karan-kumar-731/Employee-Data-Management", 
    description:
      "Employee management portal featuring protected routes, role-based access, JWTAuth, CRUD, backend validation & secure API. Real-world experience with scalable teams & API integration.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    title: "Weather App",
    link: "https://weather-app-one-bay-34.vercel.app/",
    description:
      "Developed a Weather Forecast App using React.js and Material-UI. It fetches real-time JSON data for weather and displays detailed weather conditions. Fully responsive and deployed on Vercel.",
    stack: ["React.js", "Material-UI", "API", "Vercel"],
    isLiveDemo: true,
  },
];

const Projects = () => (
  <section
    id="projects"
    className="scroll-mt-24 py-16 px-6 bg-blue-50 min-h-screen"
  >
    <h2 className="text-3xl font-bold text-blue-700 mb-8">Projects</h2>
    <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
      {PROJECTS.map((proj) => (
        <div
          key={proj.title}
          className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 hover:shadow-blue-200 transition-transform duration-300 flex flex-col"
        >
          <h3 className="text-xl font-semibold text-blue-700 mb-3">
            {proj.title}
          </h3>
          <p className="text-gray-700 mb-4 flex-1">{proj.description}</p>
          <div className="flex flex-wrap gap-2 mb-2">
            {proj.stack.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4 mt-3">
            {proj.isLiveDemo && proj.link && (
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700 transition flex items-center gap-1"
              >
                <FaExternalLinkAlt title="Live Demo" />
                <span className="text-sm hidden sm:inline">Live </span>
              </a>
            )}
            {proj.github && (
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-700 transition flex items-center gap-1"
              >
                <FaGithub title="GitHub Repo" />
                <span className="text-sm hidden sm:inline">GitHub</span>
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
