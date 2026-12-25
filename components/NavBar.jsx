import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="nav-brand" href="#home" aria-label="Go to home">
          MB
        </a>
    
        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>

        <nav className={isOpen ? "nav-links nav-links-open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#research" onClick={closeMenu}>Research</a>
          <a href="#achievements" onClick={closeMenu}>Achievements</a>
          <a href="#credentials" onClick={closeMenu}>Credentials</a>
          <a
            className="nav-resume"
            href="/files/Muhammad_Burhan_Ahmed_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
