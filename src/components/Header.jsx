import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./Brand";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/#services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(event, to) {
    event.preventDefault();
    setMenuOpen(false);
    if (to === `${location.pathname}`) {
      const id = to.split("#")[1];
      if (id) {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    const [path, hash] = to.split("#");
    navigate(path);
    if (hash) {
      window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }

  const isHome = location.pathname === "/";

  return (
    <header className="header">
      <div className="nav-wrap">
        <Brand />
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {links.map((link) => {
            const active = link.to === "/#services" ? isHome && location.hash === "#services" : location.pathname === link.to;
            return (
              <a
                key={link.label}
                href={link.to}
                onClick={(event) => go(event, link.to)}
                className={active ? "active" : undefined}
              >
                {link.label}
              </a>
            );
          })}
          <a
            className="nav-cta"
            href="/contact"
            onClick={(event) => go(event, "/contact")}
          >
            Start a project <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}