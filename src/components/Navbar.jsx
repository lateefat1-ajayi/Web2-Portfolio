import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/experience", label: "Experience" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-dark/90 border-b border-slate-800">
      <div className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
        <h1 className="text-teal text-2xl font-semibold tracking-wide">
          Lateefat.dev
        </h1>

        <nav>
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
      </div>
    </header>
  );
}
