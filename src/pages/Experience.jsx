import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Web Development Learner (FreeCodeCamp)",
      period: "Oct - Dec 2024",
      description:
        "Began my web development journey by completing beginner projects on HTML, CSS, and JavaScript through FreeCodeCamp. Built small practice websites while learning responsive design principles.",
    },
    {
      role: "Web Developer (DLT Africa Bootcamp)",
      period: "Jan - Jun 2025",
      description:
        "Participated in a 6-month intensive Web2 development bootcamp. Collaborated on group projects and built personal projects that strengthened my React and full-stack development skills.",
    },
    {
      role: "Contributor — FinTrust",
      period: "Jul - Aug 2025",
      description:
        "Contributed to the development of FinTrust, a credit scoring and lending web platform. Worked on UI improvements and helped refine frontend logic and data flow.",
    },
    {
      role: "Creator — Rent Direct",
      period: "Jul - Sep 2025",
      description:
        "Designed and built Rent Direct, a property rental and lease management platform. Implemented features for digital lease documents, landlord–tenant interactions, and payment documentation.",
    },
    {
      role: "Continuous Learning",
      period: "Present",
      description:
        "Currently improving my React, Express, and MongoDB skills while exploring backend architecture and refining UI/UX design practices.",
    },
  ];

  return (
<section className="min-h-screen text-slate-100 px-6 py-20 flex flex-col items-center ">
      {/* Animated Gradient Background */}

      {/* Content */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-4xl sm:text-5xl font-bold mb-12 text-teal text-center"
      >
        Experience
      </motion.h1>

      <div className="relative max-w-3xl space-y-8">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            className="border-l-4 border-teal pl-6 py-4 hover:bg-slate-900/40 rounded-lg transition"
          >
            <h3 className="text-xl font-semibold">{exp.role}</h3>
            <p className="text-sm text-teal mb-2">{exp.period}</p>
            <p className="text-slate-300 leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
