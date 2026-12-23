import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import Logo from "./Logo";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = ({ isActive }) =>
    `text-sm sm:text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
      isActive
        ? "text-primary underline decoration-primary decoration-2 underline-offset-8"
        : "text-text-muted hover:text-text-main"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="VitalMove Physiotherapy Home"
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Logo className="h-14 w-auto sm:h-16" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
            <Button to="/contact" variant="primary" className="min-h-[44px] px-5 py-2.5">
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle text-text-main transition-colors hover:bg-bg-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="border-t border-border-subtle py-5 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `py-2 text-base font-medium transition-colors ${
                      isActive ? "text-primary" : "text-text-main hover:text-primary"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Button to="/contact" onClick={closeMenu} className="mt-2 w-full">
                Book Appointment
              </Button>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}

export default Navbar;
