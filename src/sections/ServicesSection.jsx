import { motion } from "framer-motion";

const services = [
  {
    title: "Custom Web Application Development",
    description:
      "I build tailored web apps for businesses, startups, and personal brands — from idea to working product.",
  },
  {
    title: "Frontend UI Development",
    description:
      "I create modern, responsive, and user-friendly interfaces that look professional and work smoothly across devices.",
  },
  {
    title: "Backend & API Development",
    description:
      "I develop secure backend systems with REST APIs, authentication, database integration, and business logic.",
  },
  {
    title: "Dashboard & Admin Panels",
    description:
      "I build dashboards, admin panels, and management systems for tracking data, users, orders, payments, and reports.",
  },
  {
    title: "E-commerce & Payment Integration",
    description:
      "I create online store features such as product pages, carts, checkout flows, and secure payment integration.",
  },
  {
    title: "Deployment & Maintenance",
    description:
      "I help deploy applications, fix bugs, improve performance, and keep your project stable after launch.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
          My Services
        </p>

        <h2 className="mt-4 text-4xl md:text-5xl font-bold">
          What I can build
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] transition"
            >
              <h3 className="text-2xl font-bold">{service.title}</h3>

              <p className="mt-4 text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}