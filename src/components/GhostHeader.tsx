"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const mainLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#why", label: "Why PrimeTrust" },
  { href: "#contact", label: "Contact" }
];

const projectLinks = [
  { href: "#projects-ongoing", label: "Ongoing" },
  { href: "#projects-upcoming", label: "Upcoming" }
];

const menuContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1
    }
  }
};

const menuItemVariants = {
  hidden: { opacity: 0, x: 20 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const
    }
  }
};

const LOGO_PRIMARY = "#cc0000";
const DARK_LOGO = isColorDark(LOGO_PRIMARY);

export default function GhostHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const logoNeedsGlow = !scrolled && DARK_LOGO;
  const projectsActive = activeLink.startsWith("#projects");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return;
    }

    document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  const mobileMenuOverlay = typeof document !== "undefined"
    ? createPortal(
        <AnimatePresence>
          {mobileOpen ? (
            <>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="fixed inset-0 z-[70] bg-charcoal/55 backdrop-blur-sm lg:hidden"
                aria-label="Close menu overlay"
                onClick={closeMobileMenu}
              />

              <motion.aside
                initial={{ x: "100%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={{ x: "100%", opacity: 0 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-y-0 right-0 z-[80] w-[80vw] overflow-y-auto overscroll-contain bg-[#121316] text-pearl lg:hidden"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_50%_at_100%_0%,rgba(204,0,0,0.22),transparent_58%)]" />

                <div className="relative flex min-h-full w-full flex-col px-7 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(1.75rem,env(safe-area-inset-top))]">
                  <div className="flex items-center justify-between">
                    <Image
                      src="/primetrust-logo-cropped.png"
                      alt="PrimeTrust Properties Ltd"
                      width={457}
                      height={169}
                      className="h-10 w-auto object-contain"
                    />

                    <button
                      aria-label="Close menu"
                      className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-pearl/5 transition-colors duration-300 hover:bg-pearl/12"
                      onClick={closeMobileMenu}
                    >
                      <span className="absolute h-px w-5 rotate-45 bg-pearl/90" />
                      <span className="absolute h-px w-5 -rotate-45 bg-pearl/90" />
                    </button>
                  </div>

                  <motion.ul
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={menuContainerVariants}
                    className="mt-10 flex flex-col"
                  >
                    {mainLinks.slice(0, 2).map((link) => (
                      <motion.li key={link.label} variants={menuItemVariants}>
                        <Link
                          href={link.href}
                          className={`block border-b border-pearl/15 py-4 font-[family:var(--font-logo)] text-[2rem] leading-none transition-colors duration-300 hover:text-accent ${
                            activeLink === link.href ? "text-accent" : ""
                          }`}
                          onClick={() => {
                            setActiveLink(link.href);
                            closeMobileMenu();
                          }}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}

                    <motion.li variants={menuItemVariants} className="pt-5 text-[10px] uppercase tracking-[0.28em] text-pearl/45">
                      Projects
                    </motion.li>

                    {projectLinks.map((link) => (
                      <motion.li key={link.label} variants={menuItemVariants}>
                        <Link
                          href={link.href}
                          className={`block border-b border-pearl/15 py-4 pl-4 font-[family:var(--font-logo)] text-2xl leading-none transition-colors duration-300 hover:text-accent ${
                            activeLink === link.href ? "text-accent" : ""
                          }`}
                          onClick={() => {
                            setActiveLink(link.href);
                            closeMobileMenu();
                          }}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}

                    {mainLinks.slice(2).map((link) => (
                      <motion.li key={link.label} variants={menuItemVariants}>
                        <Link
                          href={link.href}
                          className={`block border-b border-pearl/15 py-4 font-[family:var(--font-logo)] text-[2rem] leading-none transition-colors duration-300 hover:text-accent ${
                            activeLink === link.href ? "text-accent" : ""
                          }`}
                          onClick={() => {
                            setActiveLink(link.href);
                            closeMobileMenu();
                          }}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>

                  <Link
                    href="#contact"
                    className="group relative mt-8 inline-flex w-full items-center justify-center overflow-hidden rounded-sm border border-accent px-6 py-4 text-[11px] uppercase tracking-[0.24em] text-accent"
                    onClick={() => {
                      setActiveLink("#contact");
                      closeMobileMenu();
                    }}
                  >
                    <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    <span className="relative transition-colors duration-300 group-hover:text-pearl">Book a Consultation</span>
                  </Link>
                </div>
              </motion.aside>
            </>
          ) : null}
        </AnimatePresence>,
        document.body
      )
    : null;

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(239, 235, 228, 0.96)" : "rgba(0, 0, 0, 0)",
          color: scrolled ? "#17181a" : "#f8f6f2",
          borderBottomColor: scrolled ? "rgba(23, 24, 26, 0.12)" : "rgba(248, 246, 242, 0.22)",
          boxShadow: scrolled ? "0 16px 44px rgba(0, 0, 0, 0.12)" : "0 0 0 rgba(0,0,0,0)",
          backdropFilter: scrolled ? "blur(8px)" : "blur(0px)"
        }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b"
      >
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-24 lg:px-10">
          <Link href="#home" className="inline-flex items-center rounded-md px-3 py-2" onClick={() => setActiveLink("#home")}>
            <Image
              src="/primetrust-logo-cropped.png"
              alt="PrimeTrust Properties Ltd"
              width={457}
              height={169}
              className={`h-10 w-auto object-contain transition-all duration-500 sm:h-11 lg:h-16 ${
                logoNeedsGlow ? "brightness-110 drop-shadow-[0_0_16px_rgba(255,255,255,0.56)]" : "drop-shadow-none"
              }`}
              priority
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {mainLinks.slice(0, 2).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`header-link text-xs font-medium uppercase tracking-widest transition-colors duration-300 hover:text-accent ${
                  activeLink === link.href ? "text-accent" : ""
                }`}
                data-active={activeLink === link.href}
                onClick={() => setActiveLink(link.href)}
              >
                {link.label}
              </Link>
            ))}

            <div className="relative" onMouseEnter={() => setProjectsOpen(true)} onMouseLeave={() => setProjectsOpen(false)}>
              <button
                className={`header-link text-xs font-medium uppercase tracking-widest transition-colors duration-300 hover:text-accent ${
                  projectsActive ? "text-accent" : ""
                }`}
                data-active={projectsActive}
              >
                Projects
              </button>
              <AnimatePresence>
                {projectsOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-0 top-8 w-44 rounded-md border border-charcoal/10 bg-pearl/95 p-3 text-charcoal shadow-hush"
                  >
                    {projectLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="header-link block px-2 py-2 text-xs font-medium uppercase tracking-widest transition-colors duration-300 hover:text-accent"
                        data-active={activeLink === link.href}
                        onClick={() => setActiveLink(link.href)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {mainLinks.slice(2).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`header-link text-xs font-medium uppercase tracking-widest transition-colors duration-300 hover:text-accent ${
                  activeLink === link.href ? "text-accent" : ""
                }`}
                data-active={activeLink === link.href}
                onClick={() => setActiveLink(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="#contact"
              className="group relative inline-flex items-center overflow-hidden rounded-sm border border-accent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.25em] text-accent"
              onClick={() => setActiveLink("#contact")}
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="relative transition-colors duration-300 group-hover:text-pearl">Book a Consultation</span>
            </Link>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="absolute inset-0 rounded-full bg-current/0 transition-colors duration-300 group-hover:bg-current/10" />
            <motion.span
              className="absolute left-1/2 top-1/2 h-px -translate-x-1/2 rounded-full bg-current"
              animate={mobileOpen ? { y: 0, rotate: 45, width: 22 } : { y: -4, rotate: 0, width: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="absolute left-1/2 top-1/2 h-px -translate-x-1/2 rounded-full bg-current"
              animate={mobileOpen ? { y: 0, rotate: -45, width: 22 } : { y: 4, rotate: 0, width: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.button>
        </div>
      </motion.header>

      {mobileMenuOverlay}
    </>
  );
}

function isColorDark(hex: string) {
  const cleanHex = hex.replace("#", "");
  const normalized =
    cleanHex.length === 3
      ? cleanHex
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : cleanHex;

  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  return luminance < 0.45;
}