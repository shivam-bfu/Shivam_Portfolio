// src/components/Experience.jsx

import { motion } from "framer-motion";

const experiences = [
  {
  company: "Penthara Tech",
  role: "Software Engineer Intern",
  period: "Oct 2025 — Present",
  location: "Mohali, Punjab",

  description:
    "Contributing to MERN stack applications with a focus on responsive frontend development, scalable backend services, API integrations, and workflow automation for enterprise solutions.",

  tech: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
    "Tailwind CSS",
  ],

  gradient:
    "from-violet-500/20 to-fuchsia-500/20",
},
  {
    company: "Sensation Software Solutions",
    role: "Software Engineer Intern",
    period: "Jun 2025 — Aug 2025",
    location: "Mohali, Punjab",

    description:
      "Worked on scalable full stack systems, modern frontend architecture, backend API integration, and production-ready workflows for real-world client applications.",

    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Tailwind",
    ],

    gradient:
      "from-cyan-500/20 to-blue-500/20",
  },

  {
    company: "NSG (National Security Guard)",
    role: "Full Stack Developer & Trainer",
    period: "Apr 2025 — May 2025",
    location: "Gurugram, Haryana",

    description:
      "Developed and demonstrated full stack systems while training personnel on modern web technologies, scalable architectures, and practical implementation workflows.",

    tech: [
      "MERN Stack",
      "Training",
      "System Design",
      "React Native",
    ],

    gradient:
      "from-fuchsia-500/20 to-pink-500/20",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        relative
        py-40
        px-6
        overflow-hidden
      "
    >
     <div className="absolute inset-0 -z-10 overflow-hidden">

  {/* Base transparent (DO NOT use solid black) */}
  <div className="absolute inset-0" />

  {/* Grid */}
  <div
    className="
      absolute inset-0
      opacity-[0.04]
      bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)]
      bg-[size:80px_80px]
    "
  />

  {/* Stronger Glow */}
  <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-cyan-500/15 blur-[180px]" />

  <div className="absolute bottom-[10%] left-[10%] w-[600px] h-[600px] rounded-full bg-fuchsia-500/15 blur-[180px]" />

  {/* NEW: Center glow (important) */}
  <div className="absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[160px]" />

</div>

      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-end
            lg:justify-between
            gap-10
            mb-28
          "
        >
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
              Career Path
            </p>

            <h2
              className="
                text-5xl
                md:text-7xl
                font-bold
                leading-[0.95]
                tracking-tight
              "
            >
              Work
              <span className="block text-white/40">
                experience.
              </span>
            </h2>
          </div>

          <p
            className="
              max-w-xl
              text-lg
              leading-relaxed
              text-gray-400
            "
          >
            Building scalable systems, immersive digital products,
            and modern full stack solutions through real-world
            engineering experience and collaborative development.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative">
          {/* LINE */}
          <div
            className="
              absolute
              left-[22px]
              top-0
              bottom-0
              w-[1px]
              bg-white/10
              hidden md:block
            "
          />

          <div className="space-y-14">
            {experiences.map((item, index) => (
              <motion.div
                key={item.company}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="
                  relative
                  flex
                  gap-8
                "
              >
                {/* DOT */}
                <div
                  className="
                    hidden
                    md:flex
                    relative
                    z-10
                    mt-5
                  "
                >
                  <div
                    className="
                      w-11
                      h-11
                      rounded-full
                      border
                      border-white/10
                      bg-white/[0.05]
                      backdrop-blur-xl
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <div
                      className="
                        w-3
                        h-3
                        rounded-full
                        bg-white
                      "
                    />
                  </div>
                </div>

                {/* CARD */}
                <motion.div
                  whileHover={{
                    y: -8,
                  }}
                  className={`
                    group
                    relative
                    overflow-hidden
                    flex-1
                    rounded-[36px]
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-2xl
                    p-10
                    transition-all
                    duration-500
                    shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                  `}
                >
                  {/* HOVER GLOW */}
                  <div
                    className={`
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      transition-all
                      duration-700
                      bg-gradient-to-br
                      ${item.gradient}
                    `}
                    style={{
                      filter: "blur(120px)",
                    }}
                  />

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

                  <div className="relative z-10">
                    {/* TOP */}
                    <div
                      className="
                        flex
                        flex-col
                        lg:flex-row
                        lg:items-start
                        lg:justify-between
                        gap-6
                        mb-10
                      "
                    >
                      <div>
                        {/* ROLE */}
                        <h3
                          className="
                            text-3xl
                            md:text-4xl
                            font-bold
                            mb-3
                          "
                        >
                          {item.role}
                        </h3>

                        {/* COMPANY */}
                        <p
                          className="
                            text-lg
                            text-gray-300
                          "
                        >
                          {item.company}
                        </p>
                      </div>

                      {/* PERIOD */}
                      <div
                        className="
                          px-5
                          py-3
                          rounded-full
                          border
                          border-white/10
                          bg-white/[0.04]
                          backdrop-blur-xl
                          text-sm
                          text-gray-300
                          whitespace-nowrap
                        "
                      >
                        {item.period}
                      </div>
                    </div>

                    {/* LOCATION */}
                    <p
                      className="
                        uppercase
                        tracking-[0.2em]
                        text-sm
                        text-gray-500
                        mb-8
                      "
                    >
                      {item.location}
                    </p>

                    {/* DESC */}
                    <p
                      className="
                        text-lg
                        leading-relaxed
                        text-gray-400
                        max-w-4xl
                      "
                    >
                      {item.description}
                    </p>

                    {/* TECH */}
                    <div
                      className="
                        flex
                        flex-wrap
                        gap-3
                        mt-10
                      "
                    >
                      {item.tech.map((tech) => (
                        <div
                          key={tech}
                          className="
                            px-4
                            py-2
                            rounded-full
                            border
                            border-white/10
                            bg-white/[0.04]
                            backdrop-blur-xl
                            text-sm
                            text-gray-300
                          "
                        >
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CORNER LIGHT */}
                  <div
                    className="
                      absolute
                      -top-10
                      -right-10
                      w-40
                      h-40
                      rounded-full
                      bg-white/[0.03]
                      blur-3xl
                    "
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
