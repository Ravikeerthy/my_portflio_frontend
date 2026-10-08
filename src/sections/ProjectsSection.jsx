import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Restaurant POS System",
    type: "Full Stack SaaS-style App",
    description:
      "A role-based restaurant management system with POS ordering, table management, kitchen workflow, and Stripe payment integration.",
    tech: ["React", "Material UI", "Node.js", "Express", "MongoDB", "Stripe"],
    live: "https://keerthyrestaurantportfolio.netlify.app",
    github: "https://github.com/Ravikeerthy/client_resta.git",
  },
  {
    title: "Glownest E-commerce",
    type: "Beauty Products Store",
    description:
      "A modern e-commerce platform with product listing, cart management, authentication, wishlist, and checkout flow.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://glownest-e-com.netlify.app/",
    github: "https://github.com/Ravikeerthy/glownest_front_end.git",
  },
  {
    title: "Finance & Expense Tracker",
    type: "Full Stack Finance Application",
    description:
      "A personal finance management application for tracking expenses, monitoring budgets, visualizing spending patterns, and managing financial records with a clean dashboard experience.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    live: "https://expense-tracker-finance.netlify.app/",
    github: "https://github.com/Ravikeerthy/Finance-and-Expense-Tracker.git",
  },
  {
    // id: 4,
    title: "Hindi Tuition Center",
    type: "Frontend Development",
    description:
      "A modern and responsive educational website built using React.js and Tailwind CSS. Features course information, tutor details, student reviews, and an admission enquiry section.",

    tech: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],

    live: "https://srinith-hindi-course.netlify.app",
    github: "https://github.com/Ravikeerthy/srinith-hindi-class.git",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="text-white px-6 pt-20 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
            Featured Work
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Real projects. Real problems. Real solutions.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:bg-white/[0.06] transition"
            >
              <p className="text-sm text-purple-300 mb-3">{project.type}</p>

              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

              <p className="text-gray-400 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-sm rounded-full border border-white/10 px-3 py-1 text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  className="text-purple-300 group-hover:text-purple-200 transition"
                  title="Live Demo"
                >
                  <FaExternalLinkAlt />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  className="text-gray-300 hover:text-white transition"
                  title="Git link"
                >
                  <FaGithub />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
