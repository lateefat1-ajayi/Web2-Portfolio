import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/experience", label: "Experience" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-dark/90 border-b border-slate-800">
        <div className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
          <Link to="/" className="text-teal text-2xl font-semibold tracking-wide">
            LA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:block">
            <ul className="flex gap-8">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`${
                      location.pathname === link.path
                        ? "text-teal border-b-2 border-teal pb-1"
                        : "text-slate-300 hover:text-teal transition-colors duration-200"
                    } font-medium`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-sidebar"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 text-slate-200 hover:border-teal focus:outline-none focus:ring-2 focus:ring-teal/60"
            onClick={() => setIsOpen((v) => !v)}
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="relative w-5 h-5">
              <span
                className={`absolute left-0 top-1 block h-0.5 w-5 bg-current transition-transform duration-300 ${
                  isOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 block h-0.5 w-5 bg-current transition-opacity duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-4 block h-0.5 w-5 bg-current transition-transform duration-300 ${
                  isOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[60] bg-black/50 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile sidebar */}
      <aside
        id="mobile-sidebar"
        className={`md:hidden fixed top-0 right-0 z-[70] h-full w-72 max-w-[80%] bg-slate-900 border-l border-slate-800 shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <span className="text-teal text-xl font-semibold tracking-wide">L A</span>
          <button
            type="button"
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-700 text-slate-200 hover:border-teal focus:outline-none focus:ring-2 focus:ring-teal/60"
            onClick={() => setIsOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <nav className="px-2 py-4">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`block px-6 py-3 ${
                    location.pathname === link.path
                      ? "text-teal bg-slate-800/60"
                      : "text-slate-200 hover:text-teal hover:bg-slate-800/40"
                  } font-medium`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
