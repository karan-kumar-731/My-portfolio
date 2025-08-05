import React from "react";

const Hero = () => (
  <section
    id="home"
    className="flex flex-col items-center justify-center min-h-[90vh] py-16 px-4 sm:px-6 bg-white text-center"
  >
    <div className="max-w-2xl">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-blue-800 leading-tight">
        Hi! I'm Karan Kumar
      </h1>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
        Full Stack Developer
      </h2>
      <p className="text-gray-600 text-base sm:text-lg mb-6 px-2 sm:px-0">
        Skilled in JavaScript, HTML5, CSS3, Node.js, Express.js, MongoDB, MySQL, and React.js.
        Experienced with AI tools powering rapid development.
      </p>
      <a
        href="#contact"
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-800 transition duration-300 font-semibold text-sm sm:text-base"
      >
        Contact Me
      </a>
    </div>
  </section>
);

export default Hero;
