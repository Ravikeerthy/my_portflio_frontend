import { motion } from "framer-motion";

export default function CaseStudySection() {
  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-4xl mx-auto">

        <div className="mb-14">
          <p className="text-purple-300 uppercase tracking-[0.3em] text-sm">
            Case Study
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            How I solve real-world problems
          </h2>
        </div>

        {/* Example Case */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          
          <div>
            <h3 className="text-xl font-semibold text-red-400">Problem</h3>
            <p className="text-gray-400 mt-2">
              Payment status was stuck in "pending" after Stripe checkout, causing confusion in order processing.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-yellow-400">Solution</h3>
            <p className="text-gray-400 mt-2">
              Debugged API flow and implemented proper payment status updates using backend verification and state synchronization.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-400">Impact</h3>
            <p className="text-gray-400 mt-2">
              Ensured accurate order tracking, reduced payment errors, and improved system reliability for real-time operations.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}