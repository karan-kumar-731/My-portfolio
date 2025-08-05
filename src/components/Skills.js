import React from "react";
import {
  FaNodeJs,
  FaReact,
  FaDatabase,
  FaAws,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiMysql,
  SiJavascript,
  SiPostman,
  SiTailwindcss,
  SiBootstrap,
} from "react-icons/si";

const SKILLS = [
  { name: "React.js", icon: <FaReact color="#61DBFB" /> },
  { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
  { name: "Express.js", icon: <SiExpress color="#000" /> },
  { name: "MongoDB", icon: <SiMongodb color="#4DB33D" /> },
  { name: "MySQL", icon: <SiMysql color="#005C83" /> },
  { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss color="#38bdf8" /> },
  { name: "Bootstrap 5", icon: <SiBootstrap color="#563d7c" /> },
  { name: "Git", icon: <FaGitAlt color="#F34F29" /> },
  { name: "AWS (Basic)", icon: <FaAws color="#FF9900" /> },
  { name: "Postman", icon: <SiPostman color="#FF6C37" /> },
];

const Skills = () => (
  <section
    id="skills"
    className="py-16 px-4 sm:px-6 md:px-12 bg-blue-50 min-h-screen"
  >
    <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-12 text-center">
      Skills
    </h2>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
      {SKILLS.map((skill) => (
        <div
          key={skill.name}
          className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 hover:scale-105 hover:bg-blue-100 transition-transform duration-300 text-center"
        >
          <div className="text-4xl mb-3">{skill.icon}</div>
          <span className="text-sm sm:text-base font-medium">{skill.name}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
