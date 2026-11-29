/* ==========================================================================
   VENUE & LOCATION SHOWCASE SECTION
   ========================================================================== */
function Venue() {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(VENUE_NAME + ", " + VENUE_FULL_ADDRESS);
    setCopied(true);
    Sound.chime();
    setTimeout(() => setCopied(false), 2500);
  };

  return html`
    <section
      id="venue"
      class="py-5 position-relative text-light overflow-hidden"
      style=${{
        background:
          "radial-gradient(ellipse at 50% 20%, #68152b 0%, #3e0a18 55%, #1f0208 100%)",
      }}
    >
      <div
        class="position-absolute inset-0 opacity-20 pointer-events-none"
        style=${{
          backgroundImage:
            "radial-gradient(rgba(246, 221, 149, 0.3) 1px, transparent 1.6px)",
          backgroundSize: "24px 24px",
        }}
      ></div>

      <div class="container position-relative z-2 py-4">
        <${Reveal}>
          <div class="section-title-wrap mb-4">
            <div
              class="text-uppercase fw-semibold tracking-wide text-rose-accent mb-1"
              style=${{ fontSize: "0.85rem", letterSpacing: "2px" }}
            >
              CELEBRATION DESTINATION
            </div>
            <h2 class="section-main-heading text-gold-light">
              The Wedding Venue
            </h2>
            <${Orn} />
          </div>
        <//>

        <div class="row justify-content-center">
          <div class="col-lg-7 col-md-9">
            <${Reveal}>
              <div
                class="card p-4 p-md-5 rounded-4 border-warning border-opacity-50 text-center shadow-lg"
                style=${{
                  background: "rgba(255, 255, 255, 0.06)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div class="mb-3">
                  <span
                    class="badge badge-royal text-uppercase"
                    style=${{ letterSpacing: "1px" }}
                  >
                    <i class="bi bi-geo-alt-fill text-warning me-1"></i> Main
                    Ceremony Resort
                  </span>
                </div>

                <h3
                  class="font-serif fw-bold text-gold-light mb-2"
                  style=${{ fontSize: "clamp(2rem, 5vw, 2.7rem)" }}
                >
                  ${VENUE_NAME}
                </h3>

                <p
                  class="text-light opacity-90 lead mb-4"
                  style=${{ fontSize: "1.15rem" }}
                >
                  ${VENUE_FULL_ADDRESS}
                </p>

                <!-- Amenities Highlights -->
                <div class="row g-2 justify-content-center mb-4 text-start">
                  <div class="col-sm-6">
                    <div
                      class="d-flex align-items-center gap-2 text-gold-light small"
                    >
                      <i class="bi bi-check-circle-fill text-warning"></i>
                      <span>Grand Air-Conditioned Banquet</span>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div
                      class="d-flex align-items-center gap-2 text-gold-light small"
                    >
                      <i class="bi bi-check-circle-fill text-warning"></i>
                      <span>Sprawling Wedding Lawns</span>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div
                      class="d-flex align-items-center gap-2 text-gold-light small"
                    >
                      <i class="bi bi-check-circle-fill text-warning"></i>
                      <span>Valet Parking Available</span>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div
                      class="d-flex align-items-center gap-2 text-gold-light small"
                    >
                      <i class="bi bi-check-circle-fill text-warning"></i>
                      <span>Prime Location in Dhule</span>
                    </div>
                  </div>
                </div>

                <!-- Google Maps & Copy Address Actions -->
                <div class="d-flex flex-wrap justify-content-center gap-3 pt-2">
                  <a
                    href=${GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-gold px-4 py-2 d-inline-flex align-items-center gap-2"
                  >
                    <i class="bi bi-map-fill"></i>
                    <span>Open in Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick=${copyAddress}
                    class="btn btn-outline-gold px-4 py-2 d-inline-flex align-items-center gap-2"
                  >
                    <i class="bi ${copied ? "bi-check2" : "bi-clipboard"}"></i>
                    <span>${copied ? "Address Copied!" : "Copy Address"}</span>
                  </button>
                </div>
              </div>
            <//>
          </div>
        </div>
      </div>
    </section>
  `;
}
