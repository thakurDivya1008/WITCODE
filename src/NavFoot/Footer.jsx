import React from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaYoutube, FaDiscord } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-6 md:space-y-0">
          {/* College Info */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold uppercase">WITCODE</h2>
            <p className="text-sm text-gray-400 mt-1">
              Dr. A. P. J. Abdul Kalam Women's Institute Of Technology, Darbhanga
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center md:justify-start space-x-6">
            <a href="/" className="text-gray-400 hover:text-white">Home</a>
            <a href="/about" className="text-gray-400 hover:text-white">About</a>
            <a href="/events" className="text-gray-400 hover:text-white">Events</a>
            <a href="/resources" className="text-gray-400 hover:text-white">Resources</a>
            <a href="/contact" className="text-gray-400 hover:text-white">Contact</a>
          </div>

          {/* Social Media Links */}
           <div className="flex space-x-6">
            {/* <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <FaGithub className="text-gray-400 hover:text-white text-2xl" />
            </a> */} 
            <a href="https://www.linkedin.com/company/105056331/admin/dashboard/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="text-gray-400 hover:text-white text-2xl" />
            </a>
            <a href="https://www.instagram.com/witcodeclub?utm_source=qr&igsh=MWtsand0dTFlMWp0eA==" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-gray-400 hover:text-white text-2xl" />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-gray-400 hover:text-white text-2xl" />
            </a>
            <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="text-gray-400 hover:text-white text-2xl" />
            </a>
            <a href="https://discord.com/channels/1311292544222761021/1311292544658706542" target="_blank" rel="noopener noreferrer">
              <FaDiscord className="text-gray-400 hover:text-white text-2xl" />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 border-t border-gray-600 pt-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} WITCODE | All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
