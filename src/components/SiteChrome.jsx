import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { RouteLink } from "./RouteLink";

const groups = [
  {
    label: "Programs",
    links: [
      ["Playgroup & Bal Vatika", "/bal-vatika/"],
      ["Academic tuition", "/tuitions/"],
      ["Weekend classes", "/weekend-classes/"],
    ],
  },
  {
    label: "Community",
    links: [
      ["Our team", "/our-team/"],
      ["Our achievers", "/our-achievers/"],
      ["Parent stories", "/testimonials-parents/"],
      ["Student stories", "/testimonials-students/"],
    ],
  },
];

function NavGroup({ group, closeAll }) {
  const detailsRef = useRef(null);
  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
    closeAll?.();
  };

  return (
    <details className="nav-group" ref={detailsRef}>
      <summary>{group.label}<ChevronDown aria-hidden="true" size={15} /></summary>
      <div className="nav-panel">
        {group.links.map(([label, href]) => (
          <RouteLink key={href} to={href} onNavigate={close}>{label}</RouteLink>
        ))}
      </div>
    </details>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.menuOpen = menuOpen ? "true" : "false";
    return () => delete document.body.dataset.menuOpen;
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announcement">
        <span>Admissions open for Playgroup, Bal Vatika, and tuition</span>
        <a href="tel:+917678127027">Call +91 76781 27027</a>
      </div>
      <header className="site-header">
        <RouteLink className="brand" to="/" aria-label="Smaartshala home" onNavigate={closeMenu}>
          <picture>
            <source srcSet="/images/logo-wordmark.webp" type="image/webp" />
            <img src="/images/logo-wordmark.png" width="720" height="217" alt="Smaartshala — Holistic Development Centre" />
          </picture>
        </RouteLink>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <RouteLink to="/">Home</RouteLink>
          <NavGroup group={groups[0]} />
          <RouteLink to="/about/">About</RouteLink>
          <NavGroup group={groups[1]} />
          <RouteLink to="/gallery/">Gallery</RouteLink>
          <RouteLink to="/downloads/">Resources</RouteLink>
        </nav>

        <RouteLink className="button button--compact desktop-cta" to="/contact/">
          Enquire now <ArrowRight aria-hidden="true" size={18} />
        </RouteLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav id="mobile-menu" className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-label="Mobile navigation">
          <RouteLink to="/" onNavigate={closeMenu}>Home</RouteLink>
          {groups.flatMap((group) => group.links).map(([label, href]) => (
            <RouteLink key={href} to={href} onNavigate={closeMenu}>{label}</RouteLink>
          ))}
          <RouteLink to="/about/" onNavigate={closeMenu}>About us</RouteLink>
          <RouteLink to="/gallery/" onNavigate={closeMenu}>Gallery</RouteLink>
          <RouteLink to="/downloads/" onNavigate={closeMenu}>Downloads</RouteLink>
          <RouteLink className="button" to="/contact/" onNavigate={closeMenu}>Enquire now <ArrowRight aria-hidden="true" size={18} /></RouteLink>
        </nav>
      </header>
    </>
  );
}

const footerGroups = [
  ["Programs", [["Playgroup & Bal Vatika", "/bal-vatika/"], ["Academic tuition", "/tuitions/"], ["Weekend classes", "/weekend-classes/"]]],
  ["Smaartshala", [["About us", "/about/"], ["Our team", "/our-team/"], ["Our achievers", "/our-achievers/"]]],
  ["Explore", [["Gallery", "/gallery/"], ["Parent stories", "/testimonials-parents/"], ["Student stories", "/testimonials-students/"], ["Downloads", "/downloads/"]]],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div className="footer-lead">
          <p className="footer-statement">A place to become more curious, capable, and kind.</p>
          <RouteLink className="brand brand--footer" to="/" aria-label="Smaartshala home">
            <picture>
              <source srcSet="/images/logo-wordmark.webp" type="image/webp" />
              <img src="/images/logo-wordmark.png" width="720" height="217" alt="Smaartshala" loading="lazy" />
            </picture>
          </RouteLink>
        </div>
        <div className="footer-index" aria-label="Footer navigation">
          {footerGroups.map(([heading, links]) => (
            <div key={heading}>
              <h2>{heading}</h2>
              {links.map(([label, href]) => <RouteLink key={href} to={href}>{label}</RouteLink>)}
            </div>
          ))}
          <div>
            <h2>Visit</h2>
            <RouteLink to="/contact/">Contact us</RouteLink>
            <a href="tel:+917678127027">+91 76781 27027</a>
            <a href="mailto:smartshalaofficial@gmail.com">Email us</a>
          </div>
        </div>
        <div className="footer-meta">
          <div className="footer-links">
            <a href="https://www.instagram.com/smartshalaa/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/SMAARTshalaa/" target="_blank" rel="noreferrer">Facebook</a>
          </div>
          <p>© {new Date().getFullYear()} Smaartshala</p>
        </div>
      </div>
    </footer>
  );
}
