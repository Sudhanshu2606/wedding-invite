/* ==========================================================================
   APP ROOT - ROYAL WEDDING INVITATION CONTROLLER (NO RSVP)
   ========================================================================== */
function App() {
  const [stage, setStage] = useState("closed");
  const [guestName, setGuestName] = useState(GUEST_PARAM);

  useEffect(() => {
    // Unlock scrolling when invitation is open
    document.documentElement.style.overflow = stage === "done" ? "" : "hidden";
  }, [stage]);

  const handleTapOpen = () => {
    // If user clicks while opening, immediately finish
    if (stage !== "closed") {
      setStage("done");
      window.scrollTo(0, 0);
      return;
    }

    // Start ambient soundtrack and sound effects
    Sound.start();
    Sound.tap();

    if (RM) {
      setStage("done");
      return;
    }

    // Majestic, graceful opening sequence (balanced royal timing)
    setStage("lit");
    setTimeout(() => Sound.glow(), 300);
    setTimeout(() => {
      setStage("open");
      Sound.doors();
    }, 1400);
    setTimeout(() => Sound.chime(), 2400);
    setTimeout(() => {
      setStage("done");
      window.scrollTo(0, 0);
    }, 3400);
  };

  const isHeroShown = stage === "open" || stage === "done";
  const isFullyLoaded = stage === "done";

  return html`
    <${Fragment}>
      <!-- Main Hero Header -->
      ${isHeroShown && html`<${Hero} guest=${guestName} />`}

      <!-- Post-Open Invitation Content (RSVP Removed) -->
      ${isFullyLoaded &&
      html`
        <${Nav} />
        <${SoundBtn} />
        <main>
          <${Blessing} />
          <${Families} />
          <${DateReveal} />
          <${Events} />
          <${Story} />
          <${Venue} />
        </main>

        <!-- Royal Warm Footer -->
        <footer
          class="py-5 text-center position-relative mt-5 border-top"
          style=${{
            borderColor: "var(--border-gold)",
            background: "var(--bg-card)",
          }}
        >
          <div class="container">
            <p class="font-serif text-muted fst-italic lead mb-2">
              We warmly look forward to celebrating each precious moment with
              you and your family.
            </p>
            <h4
              class="font-script text-maroon my-2"
              style=${{ fontSize: "clamp(2.4rem, 6vw, 3.4rem)" }}
            >
              With Love & Regards,<br />
              Chourasiya & Maurya Families
            </h4>
            <div class="ornament-divider my-3">
              <span class="ornament-line"></span>
              <i class="bi bi-heart-fill text-danger"></i>
              <span class="ornament-line reverse"></span>
            </div>
            <p class="small text-muted mb-0 font-date-num" style=${{ letterSpacing: "0.5px" }}>
              8 – 11 February 2027 · Dhule, Maharashtra
            </p>
          </div>
        </footer>
      `}

      <!-- Opening Cover Overlay -->
      ${!isFullyLoaded &&
      html` <${Cover} stage=${stage} onTap=${handleTapOpen} /> `}
    <//>
  `;
}

// Render React 18 Root
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
