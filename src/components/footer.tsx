"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { socialUrls } from '@utils/constants';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub />, url: socialUrls.github, label: "GitHub", external: true },
    { icon: <FaLinkedin />, url: socialUrls.linkedin, label: "LinkedIn", external: true },
    { icon: <FaEnvelope />, url: socialUrls.email, label: "Email", external: false },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-black">

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">

          {/* Status */}
          <div className="flex flex-col items-center md:items-start order-2 md:order-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-neon-cyan/80 tracking-widest uppercase">
                Available for Opportunities
              </span>
            </div>
            <p className="text-xs text-gray-500 font-mono">
              © {currentYear} Saksham Ved
            </p>
          </div>

          {/* Back to top */}
          <div className="order-1 md:order-2">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 border border-white/15 rounded-full text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-black hover:bg-neon-cyan hover:border-neon-cyan"
            >
              <span className="relative z-10 text-xs font-bold text-neon-cyan font-mono tracking-widest uppercase group-hover:text-white transition-colors">
                Back to top
              </span>
            </motion.button>
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-4 order-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-gray-400 hover:text-neon-cyan transition-colors text-xl transform hover:scale-110 duration-300"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
