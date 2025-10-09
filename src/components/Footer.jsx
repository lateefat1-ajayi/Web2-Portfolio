export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-center py-8 mt-16">
      <p className="text-slate-400 text-sm">
        © {new Date().getFullYear()} <span className="text-teal font-medium">Lateefat Ajayi</span>
      </p>

      <div className="flex flex-wrap justify-center gap-6 mt-4">
        <a
          href="https://github.com/lateefat1-ajayi"
          target="_blank"
          rel="noreferrer"
          className="text-teal hover:text-teal/80 hover:scale-105 transition transform font-semibold"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/lateefat-ajayi-7099a0312"
          target="_blank"
          rel="noreferrer"
          className="text-teal hover:text-teal/80 hover:scale-105 transition transform font-semibold"
        >
          LinkedIn
        </a>

        <a
          href="https://x.com/lateefat_1?t=ACKeGhH_XrDTZto6wuNXfQ&s=09"
          target="_blank"
          rel="noreferrer"
          className="text-teal hover:text-teal/80 hover:scale-105 transition transform font-semibold"
        >
          X (Twitter)
        </a>

        <a
          href="mailto:ajayilateefat09@gmail.com"
          className="text-teal hover:text-teal/80 hover:scale-105 transition transform font-semibold"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
