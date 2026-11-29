/* ==========================================================================
   NAVIGATION BAR (BOOTSTRAP 5 + REACT) - RSVP REMOVED
   ========================================================================== */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Blessing", href: "#blessing" },
    { label: "Our Families", href: "#families" },
    { label: "Celebrations", href: "#events" },
    { label: "Venue & Directions", href: "#venue" },
  ];

  return html`
    <nav
      class="navbar navbar-expand-lg fixed-top royal-navbar ${scrolled
        ? "shadow-lg py-2"
        : "py-3"}"
    >
      <div class="container">
        <!-- Brand / Couple Names -->
        <a class="navbar-brand navbar-brand-script" href="#top">
          Surabhi & Nityanand
        </a>

        <!-- Mobile Menu Toggle Button -->
        <button
          class="navbar-toggler border-0 text-gold-light"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded=${navOpen}
          onClick=${() => setNavOpen(!navOpen)}
        >
          <i
            class="bi ${navOpen ? "bi-x-lg" : "bi-list"}"
            style=${{ fontSize: "1.8rem" }}
          ></i>
        </button>

        <!-- Navbar Links -->
        <div
          class="collapse navbar-collapse ${navOpen ? "show" : ""}"
          id="weddingNav"
        >
          <ul
            class="navbar-nav ms-auto align-items-lg-center gap-lg-2 my-2 my-lg-0"
          >
            ${navLinks.map(
              (link) => html`
                <li class="nav-item" key=${link.label}>
                  <a
                    class="nav-link text-center"
                    href=${link.href}
                    onClick=${() => setNavOpen(false)}
                  >
                    ${link.label}
                  </a>
                </li>
              `,
            )}
            <li class="nav-item text-center ms-lg-3 mt-2 mt-lg-0">
              <a
                href=${SAVE_ALL_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-gold d-inline-flex align-items-center"
              >
                <i class="bi bi-calendar2-check-fill me-2"></i> Save The Date
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `;
}
