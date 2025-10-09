import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 text-slate-100 
      bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 bg-[length:400%_400%] animate-gradientMove"
    >
      {/* Intro Text */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-lg sm:text-xl text-teal mb-2 tracking-wide uppercase"
      >
        Hi, I'm Lateefat Ajayi 👋🏽
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-4xl sm:text-6xl font-bold mb-4"
      >
        Full Stack Web Developer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="max-w-xl text-slate-200 leading-relaxed mb-8"
      >
        I build clean, interactive, and efficient web experiences with the MERN
        stack. I love turning creative ideas into functional digital products.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex gap-4"
      >
        <Link
          to="/projects"
          className="px-6 py-3 bg-teal text-dark font-semibold rounded-lg hover:bg-teal/80 transition"
        >
          View My Work
        </Link>

        <a
          href="mailto:ajayilateefat09@gmail.com"
          className="px-6 py-3 border border-teal text-teal font-semibold rounded-lg hover:bg-teal hover:text-dark transition"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
