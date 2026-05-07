import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        "https://my-portfolio-backend-zxp5.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      alert("Message sent successfully!");
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="text-white px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10"
      >
        <div className="text-center">
          <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
            Contact
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Let’s build something useful
          </h2>

          <p className="mt-6 text-gray-400">
            Have a project idea, business requirement, or developer opportunity?
            Send me a message and let’s connect.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="w-full rounded-2xl bg-black/50 border border-white/10 px-5 py-4 outline-none focus:border-purple-400"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email"
            required
            className="w-full rounded-2xl bg-black/50 border border-white/10 px-5 py-4 outline-none focus:border-purple-400"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your message"
            rows="5"
            required
            className="w-full rounded-2xl bg-black/50 border border-white/10 px-5 py-4 outline-none focus:border-purple-400 resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-purple-600 py-4 font-semibold hover:bg-purple-500 transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="https://github.com/Ravikeerthy"
            target="_blank"
            className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition font-semibold text-center"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/keerthana-ravi-a0b803228/"
            target="_blank"
            className="px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition font-semibold text-center"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
