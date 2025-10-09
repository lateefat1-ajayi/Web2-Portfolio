export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-dark text-center py-6 mt-16">
      <p className="text-slate-400 text-sm">
        © {new Date().getFullYear()} Lateefat Ajayi
      </p>

      <div className="flex justify-center gap-6 mt-3">
        <a
          href="https://github.com/lateefat1-ajayi"
          target="_blank"
          rel="noreferrer"
          className="text-teal hover:text-teal/80 font-semibold transition"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/lateefat-ajayi-7099a0312"
          target="_blank"
          rel="noreferrer"
          className="text-teal hover:text-teal/80 font-semibold transition"
        >
          LinkedIn
        </a>
        <a
          href="mailto:ajayilateefat09@gmail.com"
          className="text-teal hover:text-teal/80 font-semibold transition"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
