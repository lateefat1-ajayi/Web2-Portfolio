import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-slate-950 text-slate-100 px-6 py-20 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold mb-8 text-teal"
      >
        Let's Connect 🤝
      </motion.h1>

      <p className="max-w-lg text-slate-400 mb-10">
        Feel free to reach out for collaborations, ideas, or just to say hi!
      </p>

      <div className="flex gap-6 text-teal text-2xl">
        <a
          href="mailto:ajayilateefat09@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300 transition"
        >
          <Mail />
        </a>
        <a
          href="https://github.com/lateefat1-ajayi"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300 transition"
        >
          <Github />
        </a>
        <a
          href="https://www.linkedin.com/in/lateefat-ajayi-7099a0312"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300 transition"
        >
          <Linkedin />
        </a>
        <a
          href="https://x.com/lateefat_1?t=ACKeGhH_XrDTZto6wuNXfQ&s=09"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300 transition"
        >
          <Twitter />
        </a>
      </div>
    </section>
  );
}
