import React from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
} from "react-icons/fa";

const Contact = () => (
  <section
    id="contact"
    className="py-16 px-4 sm:px-6 md:px-12 bg-white max-w-3xl mx-auto text-center"
  >
    <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-4">
      Contact
    </h2>
    <p className="mb-8 text-gray-700 text-sm sm:text-base">
      Let's connect for opportunities, collaborations, or queries!
    </p>

    <div className="flex flex-col gap-4 items-center text-sm sm:text-base">
      <a
        href="mailto:kc773045@gmail.com"
        className="flex items-center gap-2 hover:text-blue-700 transition"
      >
        <FaEnvelope className="text-lg" />
        kc773045@gmail.com
      </a>
      <a
        href="https://linkedin.com/in/karan-kumar-623852258"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:text-blue-700 transition"
      >
        <FaLinkedin className="text-lg" />
        LinkedIn
      </a>
      <a
        href="https://github.com/karan-kumar-731"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:text-gray-700 transition"
      >
        <FaGithub className="text-lg" />
        GitHub
      </a>
      <a
        href="tel:+917318485809"
        className="flex items-center gap-2 hover:text-blue-700 transition"
      >
        <FaPhoneAlt className="text-lg" />
        +91 7318485809
      </a>
    </div>
  </section>
);

export default Contact;
