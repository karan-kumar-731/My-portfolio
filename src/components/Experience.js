import React from "react";

const Experience = () => (
  <section
    id="experience"
    className="py-16 px-4 sm:px-6 md:px-12 bg-gray-50 min-h-screen"
  >
    <h2 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-10 text-center">
      Experience
    </h2>

    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 hover:shadow-xl transition duration-300">
      <span className="block font-semibold text-xl sm:text-2xl mb-3 text-blue-900">
        Full Stack Developer Intern
      </span>
      <span className="text-gray-500 text-sm sm:text-base mb-4 block">
        Pragyavani Solutions (Remote) | Feb 2025 – May 2025
      </span>

      <ul className="list-disc ml-5 sm:ml-6 space-y-3 text-gray-700 text-sm sm:text-base">
        <li>
          Contributed to the development of a comprehensive internal company
          management system by building dynamic dashboards, secure
          authentication flows, and form-based modules.
        </li>
        <li>
          Built scalable and reusable frontend components using{" "}
          <strong>React.js</strong> with responsive design principles,
          ensuring smooth user experience across mobile and desktop devices.
        </li>
        <li>
          Designed and implemented secure and efficient{" "}
          <strong>RESTful APIs</strong> using <strong>Express.js</strong>,
          handling complex data manipulation and seamless frontend-backend
          communication.
        </li>
        <li>
          Managed data operations using <strong>MongoDB</strong>, enabling
          real-time data updates and optimized queries for performance.
        </li>
        <li>
          Collaborated closely with the UI/UX and backend teams in an Agile
          environment, attending regular stand-ups and code reviews to ensure
          timely and high-quality deliverables.
        </li>
        <li>
          Gained hands-on experience in full-stack development, deployment,
          API integration, and real-world debugging across multiple modules
          in a production-grade application.
        </li>
      </ul>
    </div>
  </section>
);

export default Experience;
