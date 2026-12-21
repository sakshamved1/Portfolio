"use client";

import React, { JSX, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { navlinks } from '@utils/constants';

type Props = {
  href: string;
  title: string;
  onSelect?: () => void;
};

const NavItem = ({ href, title, onSelect }: Props): JSX.Element => {
  const pathname = usePathname();
  const isActive = pathname === href;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      if (href === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/');
      } else if (href.startsWith('/#')) {
        const targetId = href.slice(2);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', href);
        }
      }
    }
    onSelect?.();
  };

  return (
    <li>
      <Link
        href={href}
        onClick={handleClick}
        className={`block w-full px-4 py-2.5 text-center text-sm font-medium transition-colors hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-md ${
          isActive ? 'text-neon-cyan' : 'text-white/70'
        }`}
      >
        {title}
      </Link>
    </li>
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
      <nav className="block min-h-20 md:flex md:h-20 md:items-center md:justify-between px-5 md:px-10 lg:px-16">
        <div className="flex h-20 items-center justify-between">
          <div className='flex items-center gap-4'>
            <Link href="/" className="flex items-center justify-center rounded-full w-10 h-10 bg-neon-cyan text-black text-sm font-bold">
              SV
            </Link>
            <span className='hidden md:block text-base font-semibold leading-relaxed'>Saksham Ved</span>
          </div>
          <div className="flex md:hidden items-center gap-3 h-full">
            <div className="self-start">
              <ThemePullCord />
            </div>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={showMobileNav}
              className="p-2 -mr-2 text-white focus:outline-none"
              onClick={() => setShowMobileNav(!showMobileNav)}>
              {showMobileNav ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>
        <div className={showMobileNav ? 'block border-t border-white/10 py-3 md:border-none md:py-0 md:flex md:items-center md:gap-5' : 'hidden md:flex md:items-center md:gap-5'}>
          <ul className="flex flex-col items-center gap-1 md:flex-row md:items-center md:gap-0">
            {navlinks.map((item, index) => (
              <NavItem
                title={item.title}
                href={item.href}
                onSelect={() => setShowMobileNav(false)}
                key={item.href + index}
              />
            ))}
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
