import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaStripe,
  FaPython,
  FaJava,
  FaBootstrap,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFramer,
  SiJavascript,
  SiMui,
} from "react-icons/si";

const skills = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Material UI", icon: <SiMui /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
      { name: "Framer Motion", icon: <SiFramer /> },
      { name: "JavaScript", icon: <SiJavascript /> },
    ],
  },

  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Python (Basic)", icon: <FaPython /> },
      { name: "Java (Basic)", icon: <FaJava /> },
    ],
  },

  {
    title: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Stripe", icon: <FaStripe /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
          Skills
        </p>

        <h2 className="mt-4 text-4xl md:text-5xl font-bold">
          Technologies I work with
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:bg-white/[0.05] transition"
            >
              <h3 className="text-2xl font-bold mb-6">{skill.title}</h3>

              <div className="space-y-4">
                {skill.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-4 text-gray-300"
                  >
                    <div className="text-2xl text-purple-300">{item.icon}</div>

                    <p>{item.name}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
