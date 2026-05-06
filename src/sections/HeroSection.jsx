import { motion } from "framer-motion";
import HeroCanvas from "../components/HeroCanvas";
import { FaReact, FaNodeJs, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";

export default function HeroSection() {
  return (
    <>
      <nav className="relative z-20 max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between">
        <a href="#" className="text-2xl font-black tracking-tight">
          Keerthy<span className="text-purple-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#about" className="hover:text-white transition">
            About Me
          </a>
          <a href="#services" className="hover:text-white transition">
            Services
          </a>
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>
          <a href="#skills" className="hover:text-white transition">
            Skills
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Ravikeerthy"
            target="_blank"
            className="text-xl text-gray-300 hover:text-white transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/keerthana-ravi-a0b803228/"
            target="_blank"
            className="text-xl text-gray-300 hover:text-white transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-500 transition text-sm font-semibold"
          >
            Hire Me
          </a>
        </div>
      </nav>
      <section className="text-white px-6 pt-36 pb-24">
        <div className="absolute inset-0 opacity-40">
          <HeroCanvas />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-44 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm tracking-[0.3em] text-purple-200 uppercase"
            >
              Full Stack Developer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-5 text-5xl md:text-7xl font-black leading-tight"
            >
              I build web apps with purpose.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mt-6 text-gray-300 text-lg max-w-xl"
            >
              Modern full-stack applications with clean interfaces, secure APIs,
              database-driven logic, and smooth user experiences.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative hidden md:flex justify-center items-center"
          >
            <div className="absolute w-80 h-80 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="relative w-80 h-80 rounded-[3rem] bg-white/10 border border-white/20 backdrop-blur-xl rotate-6 shadow-2xl flex items-center justify-center">
              <div className="-rotate-6 text-center">
                <p className="text-purple-200 text-sm tracking-[0.3em] uppercase">
                  MERN
                </p>
                <h2 className="mt-3 text-6xl font-black">DEV</h2>
                <p className="mt-3 text-gray-300">React • APIs • MongoDB</p>
              </div>
            </div>

            <FloatingIcon className="-top-6 left-8" icon={<FaReact />} />
            <FloatingIcon className="top-12 -right-4" icon={<FaNodeJs />} />
            <FloatingIcon className="bottom-8 left-0" icon={<SiMongodb />} />
            <FloatingIcon className="-bottom-4 right-16" icon={<SiExpress />} />
          </motion.div>
        </div>

        <div className="relative z-20 max-w-6xl mx-auto px-6 -mt-28 grid md:grid-cols-3 gap-6">
          {[
            [
              "High-Converting UI",
              "I design clean, responsive interfaces that make your product easy to use and professional on every device.",
            ],
            [
              "Reliable Backend Systems",
              "I build secure APIs, authentication flows, and server logic that keep your application stable and ready to scale.",
            ],
            [
              "Business-Focused Apps",
              "I create full-stack solutions for real workflows like orders, payments, dashboards, users, and data management.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6 shadow-2xl hover:-translate-y-2 transition"
            >
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm text-gray-300">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FloatingIcon({ icon, className }) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute w-20 h-20 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl flex items-center justify-center text-4xl text-purple-200 shadow-xl ${className}`}
    >
      {icon}
    </motion.div>
  );
}
