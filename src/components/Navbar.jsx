// src/components/Navbar.jsx

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Contact", href: "mailto:shivam15630@gmail.com"},
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ACTIVE SECTION
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          fixed
          top-5
          left-1/2
          -translate-x-1/2
          z-50
          w-[95%]
          md:w-auto
        "
      >
        <div
          className={`
            flex items-center justify-between
            px-6 md:px-8
            h-16
            border border-white/10
            backdrop-blur-2xl
            shadow-[0_8px_32px_rgba(0,0,0,0.35)]
            transition-all
            duration-500

            ${
              scrolled
                ? `
                  bg-black/70
                  rounded-2xl
                  scale-[0.98]
                `
                : `
                  bg-white/5
                  rounded-2xl
                `
            }
          `}
        >
          {/* LOGO */}
          <motion.a
            href="/"
            whileHover={{
              scale: 1.08,
              rotate: -2,
            }}
            className="
              text-white
              text-xl
              md:text-2xl
              font-semibold
              tracking-[0.2em]
              mr-10
            "
          >
            SHIVAM
          </motion.a>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link, index) => {
              const isActive =
                active.toLowerCase() ===
                link.title.toLowerCase();

              return (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="
                    relative
                    px-5
                    py-2
                    rounded-full
                    text-sm
                    overflow-hidden
                  "
                >
                  {/* ACTIVE PILL */}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-pill"
                      transition={{
                        type: "spring",
                        bounce: 0.25,
                        duration: 0.6,
                      }}
                      className="
                        absolute
                        inset-0
                        bg-white/10
                        border border-white/10
                        rounded-full
                      "
                    />
                  )}

                  {/* HOVER GLOW */}
                  <motion.div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      hover:opacity-100
                      transition-opacity
                      duration-300
                      bg-gradient-to-r
                      from-white/5
                      to-white/10
                    "
                  />

                  <span
                    className={`relative z-10 transition ${
                      isActive
                        ? "text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {link.title}
                  </span>
                </motion.a>
              );
            })}
          </div>

          {/* RESUME BUTTON */}
          <motion.a
            href="/ShivamResume.pdf"
            target="_blank"
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 30px rgba(255,255,255,0.2)",
            }}
            whileTap={{ scale: 0.95 }}
            className="
              hidden md:flex
              ml-6
              px-5
              py-2
              rounded-full
              bg-white
              text-black
              text-sm
              font-medium
              transition-all
              duration-300
            "
          >
            Resume
          </motion.a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-white"
          >
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenu(false)}
              className="
                fixed inset-0
                bg-black/60
                backdrop-blur-md
                z-40
              "
            />

            {/* MOBILE PANEL */}
            <motion.div
              initial={{
                opacity: 0,
                y: -40,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -40,
                scale: 0.95,
              }}
              transition={{
                type: "spring",
                damping: 18,
              }}
              className="
                fixed
                top-24
                left-1/2
                -translate-x-1/2
                w-[92%]
                rounded-3xl
                border border-white/10
                bg-black/80
                backdrop-blur-2xl
                z-50
                p-8
                md:hidden
              "
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    onClick={() => setMobileMenu(false)}
                    className="
                      flex items-center
                      justify-between
                      px-5
                      py-4
                      rounded-2xl
                      bg-white/5
                      hover:bg-white/10
                      transition-all
                    "
                  >
                    <span className="text-white text-lg">
                      {link.title}
                    </span>

                    <span className="text-gray-500">
                      →
                    </span>
                  </motion.a>
                ))}

                <motion.a
                  href="/ShivamResume.pdf"
                  target="_blank"
                  whileTap={{ scale: 0.97 }}
                  className="
                    mt-4
                    py-4
                    rounded-2xl
                    bg-white
                    text-black
                    text-center
                    font-semibold
                  "
                >
                  Download Resume
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}