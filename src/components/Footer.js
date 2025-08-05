import React from "react";

const Footer = () => (
  <footer className="bg-white border-t py-4 px-4 sm:px-6 mt-12 text-center">
    <span className="text-gray-500 text-sm sm:text-base">
      &copy; {new Date().getFullYear()} Karan Kumar. All rights reserved.
    </span>
  </footer>
);

export default Footer;
