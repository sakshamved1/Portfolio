"use client";

import React, { JSX, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { navlinks } from '@utils/constants';

type Props = {
  href: string;
  title: string;
};

const NavItem = ({ href, title }: Props): JSX.Element => {
  const pathname = usePathname();
  return (
    <Link href={href}>
      <li
        className={`
          px-5 py-2 pt-1 md:pt-4 md:px-4 md:text-center
          ${pathname === href ? 'border-b-2 md:border-none' : ''} 
          `}>
        <p className="text-sm font-medium text-white/70 transition-colors hover:text-neon-cyan">
          {title}
        </p>
      </li>
    </Link>
  );
};

const Navbar = (): JSX.Element => {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const currentTheme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : document.documentElement.classList.contains("light-theme") ? "light" : "dark";
    setTheme(currentTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.classList.remove("dark-theme", "light-theme");
    document.documentElement.classList.add(`${nextTheme}-theme`);
    document.documentElement.style.colorScheme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  };

  const ThemePullCord = () => (
    <button
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={toggleTheme}
      className="theme-pull-cord group relative h-12 w-10 overflow-visible"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <motion.span
        key={theme}
        initial={{ y: -8 }}
        animate={{ y: 0 }}
        whileTap={{ y: 10 }}
        transition={{ type: "spring", stiffness: 420, damping: 16 }}
        className="absolute left-1/2 top-0 h-full -translate-x-1/2"
      >
        <span className="theme-pull-cord-line absolute left-1/2 top-0 h-8 w-px -translate-x-1/2" />
        <span className={`absolute left-1/2 top-6 h-8 w-8 -translate-x-1/2 rounded-full border text-base leading-8 text-center shadow-[0_0_18px_rgba(199,255,61,0.28)] ${theme === "light" ? "border-neon-cyan/70 bg-neon-cyan" : "border-amber-300/70 bg-amber-300"}`}>
          <span aria-hidden="true" className="block -translate-y-px">{theme === "light" ? "🦉" : "☀️"}</span>
        </span>
      </motion.span>
    </button>
  );

  return (
    <div
      className="sticky top-0 z-50 mx-auto w-full border-b border-white/10 bg-deep-bg/85 backdrop-blur-xl">
      <nav className="block md:flex justify-between items-center h-20 px-5 md:px-10 lg:px-16">
        <div className="flex justify-between">
          <div className='flex items-center gap-4'>
            <Link href="/" className="flex items-center justify-center rounded-full w-10 h-10 bg-neon-cyan text-black text-sm font-bold">
              SV
            </Link>
            <span className='hidden md:block text-base font-semibold leading-relaxed'>Saksham Ved</span>
          </div>
          <div className="flex md:hidden items-center gap-2">
            <ThemePullCord />
            <button
              type="button"
              className="text-white focus:outline-none"
              onClick={() => setShowMobileNav(!showMobileNav)}>
              <FaBars size={18} />
            </button>
          </div>
        </div>
        <div className={showMobileNav ? 'block pt-3 transition-all' : 'hidden md:flex md:items-center md:gap-5'}>
          <ul className="md:flex md:flex-row">
            {navlinks.map((item, index) => <NavItem title={item.title} href={item.href} key={item.href + index} />)}
          </ul>
          <div className="hidden md:block">
            <ThemePullCord />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
