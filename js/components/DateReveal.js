/* ==========================================================================
   DATE REVEAL & SAVE THE DATE SECTION
   ========================================================================== */
function DateReveal() {
  return html`
    <section
      id="date"
      class="py-5 my-4 position-relative text-center text-light overflow-hidden"
      style=${{
        background:
          "radial-gradient(ellipse at 50% 20%, #731b31 0%, #460c1b 55%, #24030a 100%)",
      }}
    >
      <div
        class="position-absolute inset-0 opacity-25 pointer-events-none"
        style=${{
          backgroundImage:
            "radial-gradient(rgba(246, 221, 149, 0.3) 1px, transparent 1.6px)",
          backgroundSize: "24px 24px",
        }}
      ></div>

      <div class="container position-relative z-2 py-4">
        <${Reveal}>
          <div class="row justify-content-center">
            <div class="col-lg-8 col-md-10">
              <p
                class="font-script text-gold-light mb-1"
                style=${{ fontSize: "clamp(2.4rem, 6vw, 3.8rem)" }}
              >
                Save The Auspicious Dates
              </p>

              <div class="my-2">
                <span
                  class="font-date-num text-gold-light d-block"
                  style=${{
                    fontSize: "clamp(3.8rem, 14vw, 7.5rem)",
                    lineHeight: 1,
                  }}
                >
                  8 – 11
                </span>
                <span
                  class="font-script text-rose-accent d-block my-1"
                  style=${{ fontSize: "clamp(2.2rem, 8vw, 4rem)" }}
                >
                  February 2027
                </span>
              </div>

              <p
                class="font-sans text-light opacity-90 my-3"
                style=${{ fontSize: "1.2rem" }}
              >
                <i class="bi bi-geo-alt-fill text-gold me-2"></i>Dhule,
                Maharashtra
              </p>

              <!-- Live Countdown Widget -->
              <div class="d-flex justify-content-center my-4">
                <${Countdown} />
              </div>

              <!-- Calendar CTA Button -->
              <div class="mt-4 pt-2">
                <a
                  href=${SAVE_ALL_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-gold btn-lg px-4 py-3 d-inline-flex align-items-center gap-2 shadow"
                >
                  <i class="bi bi-calendar-plus-fill"></i>
                  <span>Add All Celebrations to Calendar</span>
                </a>
              </div>
            </div>
          </div>
        <//>
      </div>
    </section>
  `;
}
