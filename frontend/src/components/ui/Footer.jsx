import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-100 text-gray-700 py-6 mt-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} JobFinder. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="text-sm hover:text-[#6A38C2]">
              About Us
            </a>
            <a href="#" className="text-sm hover:text-[#6A38C2]">
              Contact
            </a>
            <a href="#" className="text-sm hover:text-[#6A38C2]">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
