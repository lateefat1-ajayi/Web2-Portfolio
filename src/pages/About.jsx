import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 bg-slate-950 text-slate-100">
      <div className="max-w-3xl text-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold mb-4 text-teal"
        >
          About Me
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-slate-400 leading-relaxed text-lg"
        >
          Hi! I'm <span className="text-teal font-semibold">Lateefat</span>, a
          <span className="text-teal"> Full Stack Web Developer</span> who loves
          creating interactive and meaningful digital experiences. I enjoy how a
          few lines of code can turn into something useful and beautiful for
          people to use — it honestly feels magical.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-slate-400 leading-relaxed"
        >
          I'm currently focused on improving my skills with the MERN stack and
          building projects that solve real-world problems. I also enjoy
          community work — participating in campaigns and creating content to
          help grow visibility for our tech community.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-slate-400 leading-relaxed italic"
        >
          Outside of coding, I'm an anime fan 🎞️, I love good design, and I
          enjoy finding creative ways to express myself online.
        </motion.p>

        {/* Tech Stack Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mt-6"
        >
          {[
            "React",
            "TailwindCSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "GitHub",
            "Framer Motion",
          ].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 border border-teal rounded-full text-sm text-teal hover:bg-teal hover:text-dark transition"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
