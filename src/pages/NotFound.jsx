import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-slate-950 text-slate-100 px-6">
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-6xl font-bold text-teal mb-4"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-slate-400 mb-8"
      >
        Oops! Looks like you wandered off the path. This page doesn’t exist.
      </motion.p>

      <Link
        to="/"
        className="px-6 py-3 bg-teal text-dark font-semibold rounded-lg hover:bg-teal/80 transition"
      >
        Back to Home
      </Link>
    </section>
  );
}
