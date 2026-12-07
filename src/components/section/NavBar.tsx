"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Links from "@/components/button/Links";
import H from "@/components/text/H";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Products" },
  { href: "/service", label: "Services" },
  { href: "/aboutus", label: "About Us" },
  { href: "/contactus", label: "Contact Us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="relative z-50 w-full">
      <nav
        ref={navRef}
        aria-label="Main Navigation"
        className="relative max-w-[1080px] mx-auto px-4 py-4 border-b-2 border-[var(--colour-gray)]"
      >
        <div className="flex items-center justify-between">
          {/* Brand / Logo */}
          <div onClick={() => setIsOpen(false)}>
            <Links href="/">
              <div className="flex gap-1 items-center">
                <Image
                  width={100}
                  height={50}
                  alt="dharminsoft logo"
                  src="/dharminsoft.avif"
                  priority
                  className="drop-shadow-sm drop-shadow-white"
                />
              </div>
            </Links>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Links key={link.href} href={link.href}>
                <H weight="400">{link.label}</H>
              </Links>
            ))}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden relative z-50 p-2 -mr-2 text-[var(--colour-front)] cursor-pointer touch-manipulation"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6 fill-none stroke-current"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 fill-none stroke-current"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`md:hidden absolute top-full left-0 w-full z-[60]
    bg-[var(--colour-back)]
    border-b-2 border-[var(--colour-gray)]
    shadow-lg 
    transition-all duration-300 ease-in-out
    ${
      isOpen
        ? "max-h-96 opacity-100 visible pointer-events-auto"
        : "max-h-0 opacity-0 invisible pointer-events-none"
    }
  `}
        >
          <div className="px-4 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <div key={`mobile-${link.href}`} onClick={() => setIsOpen(false)}>
                <Links href={link.href}>
                  <H weight="400">{link.label}</H>
                </Links>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
