/* ==========================================================================
   SHARED UI ELEMENTS, ICONS & ANIMATION HELPERS
   ========================================================================== */

const Chev = () => html`
  <svg
    class="mt-2"
    width="24"
    height="14"
    viewBox="0 0 24 14"
    aria-hidden="true"
    style=${{ animation: "bounceChev 1.8s infinite ease-in-out" }}
  >
    <path
      d="M2 2l10 10L22 2"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
`;

const CalIcon = ({ size = 18 }) => html`
  <i
    class="bi bi-calendar2-heart-fill me-2"
    style=${{ fontSize: size + "px" }}
  ></i>
`;

const MapPinIcon = ({ size = 18 }) => html`
  <i class="bi bi-geo-alt-fill me-2" style=${{ fontSize: size + "px" }}></i>
`;

function Reveal({ children, delay = 0, className = "" }) {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const el = domRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return html`
    <div
      ref=${domRef}
      class="reveal-on-scroll ${isVisible ? "is-visible" : ""} ${className}"
      style=${{ transitionDelay: delay + "ms" }}
    >
      ${children}
    </div>
  `;
}

const Orn = () => html`
  <div class="ornament-divider" aria-hidden="true">
    <span class="ornament-line"></span>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
    <span class="ornament-line reverse"></span>
  </div>
`;

const SectionTitle = ({ title, subtitle, children }) => html`
  <${Reveal} className="section-title-wrap">
    ${subtitle &&
    html`<div
      class="text-uppercase fw-semibold tracking-wide text-rose-accent mb-1"
      style=${{ fontSize: "0.85rem", letterSpacing: "2px" }}
    >
      ${subtitle}
    </div>`}
    <h2 class="section-main-heading">${title || children}</h2>
    <${Orn} />
  <//>
`;

// Backwards compatibility alias
const Title = SectionTitle;

const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes bounceChev {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }
`;
document.head.appendChild(styleSheet);
