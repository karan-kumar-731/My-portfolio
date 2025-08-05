import React from "react";

const About = () => (
  <section id="about" className="py-16 px-6 max-w-3xl mx-auto">
    <h2 className="text-3xl font-bold text-blue-700 mb-4">About Me</h2>
    <p className="text-gray-700 leading-relaxed">
      I’m <strong>Karan Kumar</strong>, a passionate Full-Stack Web Developer with a B.Tech in Computer Science & Engineering (2025) from <strong>BNCET, Lucknow</strong>. I specialize in building scalable, efficient, and user-friendly web applications using the <strong>MERN stack (MongoDB, Express.js, React.js, Node.js)</strong>. My expertise lies in frontend development, seamless API integration, and backend architecture.
      <br /><br />
      I enjoy taking on challenging real-world projects and continuously improving my skills to keep up with the ever-evolving tech world. Apart from coding, I have a strong interest in the <strong>stock market and trading</strong>, where I actively follow market trends, analyze data, and sharpen my decision-making skills—bringing the same strategic mindset to tech development.
      <br /><br />
      I'm dedicated, self-motivated, and always eager to learn, grow, and contribute to innovative teams and impactful projects.
    </p>
    <ul className="flex flex-wrap mt-4 gap-4">
      <li className="bg-blue-100 px-3 py-1 rounded hover:bg-blue-200 transition">Lucknow</li>
      <li className="bg-blue-100 px-3 py-1 rounded hover:bg-blue-200 transition">+91 7318485809</li>
      <li className="bg-blue-100 px-3 py-1 rounded hover:bg-blue-200 transition">kc773045@gmail.com</li>
    </ul>
  </section>
);

export default About;
