// src/components/Footer.jsx

import { motion } from "framer-motion";

const links = [
  {
    name: "About",
    href: "#about",
  },

  {
    name: "Skills",
    href: "#skills",
  },

  {
    name: "Projects",
    href: "#projects",
  },

  {
    name: "Experience",
    href: "#experience",
  },
];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/shivam-bfu",
  },

  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/shivam-655135300",
  },

  {
    name: "Email",
    href: "mailto:shivam15630@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="
        relative
        overflow-hidden
        px-6
        pt-40
        pb-16
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 ">
        {/* GRID */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
            bg-[size:80px_80px]
          "
        />

        {/* GLOW */}
        <div
          className="
            absolute
            top-[10%]
            left-[10%]
            w-[450px]
            h-[450px]
            rounded-full
            bg-cyan-500/10
            blur-[160px]
          "
        />

        <div
          className="
            absolute
            bottom-[0%]
            right-[10%]
            w-[450px]
            h-[450px]
            rounded-full
            bg-fuchsia-500/10
            blur-[160px]
          "
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* MAIN CARD */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-3xl
            px-8
            md:px-14
            py-16
            shadow-[0_20px_80px_rgba(0,0,0,0.35)]
          "
        >
          {/* TOP LIGHT */}
          <div
            className="
              absolute
              top-0
              left-0
              w-full
              h-[1px]
              bg-white/10
            "
          />

          {/* BIG BACKGROUND TEXT */}
          <div
            className="
              absolute
              -bottom-10
              right-0
              text-[120px]
              md:text-[180px]
              font-bold
              text-white/[0.02]
              select-none
              pointer-events-none
              leading-none
            "
          >
            SHIVAM
          </div>

          {/* CONTENT */}
          <div
            className="
              relative
              z-10
              grid
              lg:grid-cols-2
              gap-16
            "
          >
            {/* LEFT */}
            <div>
              <p
                className="
                  uppercase
                  tracking-[0.35em]
                  text-sm
                  text-gray-500
                  mb-5
                "
              >
                Let's Build
              </p>

              <h2
                className="
                  text-5xl
                  md:text-7xl
                  font-bold
                  leading-[0.95]
                  tracking-tight
                  mb-8
                "
              >
                Have an
                <span className="block text-white/40">
                  idea?
                </span>
              </h2>

              <p
                className="
                  text-lg
                  leading-relaxed
                  text-gray-400
                  max-w-xl
                "
              >
                I build immersive digital experiences, scalable
                full stack systems, AI-powered products, and
                premium interfaces focused on performance and
                modern design.
              </p>

              {/* CTA */}
              <motion.a
                href="mailto:shivam15630@gmail.com"
                whileHover={{
                  y: -3,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  mt-12
                  px-8
                  py-5
                  rounded-full
                  bg-white
                  text-black
                  font-medium
                "
              >
                Start a Project

                <span
                  className="
                    text-xl
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </motion.a>
            </div>

            {/* RIGHT */}
            <div
              className="
                flex
                flex-col
                justify-between
              "
            >
              {/* LINKS */}
              <div
                className="
                  grid
                  sm:grid-cols-2
                  gap-12
                "
              >
                {/* NAVIGATION */}
                <div>
                  <p
                    className="
                      text-sm
                      uppercase
                      tracking-[0.25em]
                      text-gray-500
                      mb-6
                    "
                  >
                    Navigation
                  </p>

                  <div className="space-y-4">
                    {links.map((link) => (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        whileHover={{
                          x: 5,
                        }}
                        className="
                          block
                          text-lg
                          text-gray-300
                          hover:text-white
                          transition
                        "
                      >
                        {link.name}
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* SOCIALS */}
                <div>
                  <p
                    className="
                      text-sm
                      uppercase
                      tracking-[0.25em]
                      text-gray-500
                      mb-6
                    "
                  >
                    Connect
                  </p>

                  <div className="space-y-4">
                    {socials.map((social) => (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        whileHover={{
                          x: 5,
                        }}
                        className="
                          block
                          text-lg
                          text-gray-300
                          hover:text-white
                          transition
                        "
                      >
                        {social.name}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>

              {/* BOTTOM */}
              <div
                className="
                  flex
                  flex-col
                  md:flex-row
                  md:items-center
                  md:justify-between
                  gap-5
                  mt-20
                  pt-8
                  border-t
                  border-white/10
                "
              >
                <p className="text-gray-500">
                  © 2026 Shivam. Crafted with React &
                  Tailwind CSS.
                </p>

                <motion.a
                  href="#about"
                  whileHover={{
                    y: -3,
                  }}
                  className="
                    text-gray-400
                    hover:text-white
                    transition
                  "
                >
                  Back to top ↑
                </motion.a>
              </div>
            </div>
          </div>

          {/* CORNER GLOW */}
          <div
            className="
              absolute
              -top-20
              -right-20
              w-[300px]
              h-[300px]
              rounded-full
              bg-white/[0.03]
              blur-3xl
            "
          />
        </motion.div>
      </div>
    </footer>
  );
}