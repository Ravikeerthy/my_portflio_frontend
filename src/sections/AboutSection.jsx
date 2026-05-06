import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="text-white px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10"
      >
        <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
          About Me
        </p>

        <h2 className="mt-4 text-4xl md:text-5xl font-bold">
          I build practical full-stack applications.
        </h2>

        <p className="mt-6 text-gray-300 leading-relaxed text-lg">
          I create modern full-stack web applications that blend clean design,
          smooth user experience, and powerful backend systems. Whether it’s
          dashboards, e-commerce platforms, management systems, or business
          tools, I focus on building digital products that are practical,
          scalable, and made for real-world use.
        </p>
      </motion.div>
    </section>
  );
}
