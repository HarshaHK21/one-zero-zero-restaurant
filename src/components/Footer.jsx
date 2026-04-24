export default function Footer() {
  const columns = [
    {
      heading: 'Restaurant',
      links: [
        { label: 'Our Story', href: '#' },
        { label: 'Philosophy', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Careers', href: '#' },
      ],
    },
    {
      heading: 'Experience',
      links: [
        { label: 'Tasting Menu', href: '#' },
        { label: 'Wine Pairing', href: '#' },
        { label: 'Private Dining', href: '#' },
        { label: 'Events', href: '#' },
      ],
    },
    {
      heading: 'Locations',
      links: [
        { label: 'Colombo', href: '#' },
        { label: 'Dubai', href: '#' },
        { label: 'Opening Hours', href: '#' },
        { label: 'Contact Us', href: '#' },
      ],
    },
    {
      heading: 'Connect',
      links: [
        { label: 'Instagram', href: '#' },
        { label: 'Newsletter', href: '#' },
        { label: 'Gift Cards', href: '#' },
        { label: 'Partnerships', href: '#' },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* ── Top row: Logo + 4 link columns ── */}
        <div className="footer-top">
          {/* Logo */}
          <div className="footer-logo">
            <span className="footer-logo-text">100°</span>
          </div>

          {/* Link columns */}
          <div className="footer-columns">
            {columns.map((col) => (
              <div key={col.heading} className="footer-col">
                <h4 className="footer-col-heading">{col.heading}</h4>
                <ul className="footer-col-links">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="footer-link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 100° Restaurant. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#" className="footer-legal-link">
              Privacy Policy
            </a>
            <a href="#" className="footer-legal-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
