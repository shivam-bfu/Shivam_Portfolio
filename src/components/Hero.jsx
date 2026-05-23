// src/components/Hero.jsx

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="about"
      className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
        px-6
      "
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        
        {/* Base */}
        <div className="absolute inset-0 " />

        {/* Glow 1 */}
        <div
          className="
            absolute
            top-[5%]
            left-[10%]
            w-[400px]
            h-[400px]
            rounded-full
            bg-cyan-500/20
            blur-[130px]
          "
        />

        {/* Glow 2 */}
        <div
          className="
            absolute
            bottom-[5%]
            right-[10%]
            w-[400px]
            h-[400px]
            rounded-full
            bg-fuchsia-500/20
            blur-[130px]
          "
        />

        {/* Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.04]
            bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]
            bg-[size:70px_70px]
          "
        />
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl w-full">
        <div className="max-w-5xl">
          
          {/* STATUS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="
              inline-flex
              items-center
              gap-3
              px-5
              py-3
              rounded-full
              border border-white/10
              bg-white/5
              backdrop-blur-xl
              text-sm
              text-gray-300
              mb-10
            "
          >
            <span className="text-green-400 text-lg">
              ●
            </span>

            Available For Work
          </motion.div>

          {/* MAIN TEXT */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="
              text-6xl
              sm:text-7xl
              lg:text-[110px]
              font-bold
              leading-[0.95]
              tracking-tight
            "
          >
            SHIVAM
          </motion.h1>

          {/* SUBTEXT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              mt-6
              text-2xl
              md:text-3xl
              text-gray-300
              font-medium
              leading-relaxed
            "
          >
            Full Stack Developer
            <span className="text-white"> • </span>
            MERN Stack
            <span className="text-white"> • </span>
            React Native
            <span className="text-white"> • </span>
            AI Systems
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="
              mt-10
              max-w-3xl
              text-lg
              md:text-xl
              leading-relaxed
              text-gray-400
            "
          >
            Building immersive web and mobile experiences with
            scalable backend systems, modern UI/UX, AI-powered
            applications, and high-performance architectures.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="
              flex flex-wrap
              gap-5
              mt-14
            "
          >
            {/* PRIMARY */}
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.03,
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                px-8
                py-4
                rounded-full
                bg-white
                text-black
                font-semibold
                text-lg
                shadow-[0_0_40px_rgba(255,255,255,0.12)]
              "
            >
              View Projects →
            </motion.a>

            {/* SECONDARY */}
            <motion.a
              href="/ShivamResume.pdf"
              target="_blank"
              whileHover={{
                scale: 1.03,
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                px-8
                py-4
                rounded-full
                border border-white/10
                bg-white/5
                backdrop-blur-xl
                text-white
                font-semibold
                text-lg
                hover:bg-white/10
                transition-all
              "
            >
              Resume
            </motion.a>
          </motion.div>

          {/* SOCIAL TEXT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
            className="
              flex flex-wrap
              gap-8
              mt-16
              text-gray-500
              text-sm
              tracking-wide
            "
          >
            <a
              href="https://github.com/shivam-bfu"
              target="_blank"
              className="
                hover:text-white
                transition-all
              "
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/shivam-655135300"
              target="_blank"
              className="
                hover:text-white
                transition-all
              "
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:shivam15630@gmail.com"
              className="
                hover:text-white
                transition-all
              "
            >
              Email ↗
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}