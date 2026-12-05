import Link from "next/link";
import { NAV_GROUPS } from "../lib/siteNav";

// Line icons for the About column (Guía v2: SVG line icons, no glyphs).
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 7 L12 13 L20 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11 V17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="7.6" r="1.3" fill="currentColor" />
    </svg>
  );
}

// Site-wide footer, NYT-style: wordmark + "Go to Home Page" on top, one
// column per header group (from lib/siteNav.js, so header and footer never
// drift apart), an About column set off by a vertical rule, and a single
// row of small legal links at the bottom.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__masthead">
          <Link className="site-header__brand" href="/" aria-label="Globeing — home">
            <span className="logo-wordmark">
              <span className="logo-wordmark__globe">globe</span>
              <span className="logo-wordmark__ing">ing</span>
            </span>
          </Link>
          <Link href="/" className="site-footer__home">
            Go to Home Page »
          </Link>
        </div>

        <div className="site-footer__grid">
          <nav className="site-footer__sections" aria-label="Footer navigation">
            {NAV_GROUPS.map((group) => (
              <div className="site-footer__col" key={group.id}>
                <span className="site-footer__col-title">{group.label}</span>
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>

          <div className="site-footer__about">
            <span className="site-footer__col-title">About</span>
            <Link href="/contact" className="site-footer__about-link">
              <MailIcon /> Contact
            </Link>
            <Link href="/data-sources" className="site-footer__about-link">
              <InfoIcon /> Data Sources
            </Link>
            <p className="site-footer__tagline">Made to explore the world, one fact at a time.</p>
          </div>
        </div>

        <div className="site-footer__legal">
          <span>© {new Date().getFullYear()} Globeing</span>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          {/* CookieYes reopens its preference centre on any element with this class. */}
          <button type="button" className="site-footer__cookie cky-banner-element">
            Cookie Settings
          </button>
          <Link href="/contact">Contact</Link>
          <Link href="/data-sources">Data Sources</Link>
        </div>
      </div>
    </footer>
  );
}
