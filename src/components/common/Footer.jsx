import { Link } from "react-router-dom";
import Container from "./Container";
import Logo from "./Logo";
import { clinicInfo } from "../../data/clinicData";

function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              aria-label="VitalMove Physiotherapy Home"
              className="inline-flex items-center"
            >
              <Logo className="h-11 w-auto" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              {clinicInfo.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-text-main">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-text-main">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              <li>{clinicInfo.address}</li>
              <li>{clinicInfo.phone}</li>
              <li>{clinicInfo.email}</li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-sm font-semibold text-text-main">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              {clinicInfo.hours.map((entry) => (
                <li key={entry.day} className="flex justify-between gap-4">
                  <span>{entry.day}</span>
                  <span className="text-text-main">{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border-subtle pt-6 text-sm text-text-muted">
          <p>
            © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
