"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Research", href: "/research" },
    { name: "Publications", href: "/publications" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white text-gray-800 shadow-md relative z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <h1 className="font-bold text-xl uppercase tracking-wider">Nitik</h1>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:underline decoration-blue-500 decoration-2 underline-offset-8 transition-all font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Hamburger Menu Button (Hidden on Desktop) */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="relative w-6 h-5">
            {/* Top Line */}
            <span
              className={`absolute block w-6 h-0.5 bg-gray-800 transition-all duration-300 ease-in-out ${
                isOpen ? "rotate-45 top-2" : "top-0"
              }`}
            ></span>
            {/* Middle Line (Fades out) */}
            <span
              className={`absolute block w-6 h-0.5 bg-gray-800 transition-all duration-300 ease-in-out top-2 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            {/* Bottom Line */}
            <span
              className={`absolute block w-6 h-0.5 bg-gray-800 transition-all duration-300 ease-in-out ${
                isOpen ? "-rotate-45 top-2" : "top-4"
              }`}
            ></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu (Overlay) */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)} // Close menu when a link is clicked
              className="text-lg font-medium hover:text-blue-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
