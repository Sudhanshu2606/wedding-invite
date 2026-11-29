/* ==========================================================================
   HERO BANNER - GRAND ROYAL ENTRANCE
   ========================================================================== */
function Hero({ guest }) {
  const heroRef = useRef();

  const strands = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      height: 32 + (i % 3) * 16,
      delay: i * 0.25,
    }));
  }, []);

  const sparkles = useMemo(() => {
    if (RM) return [];
    return Array.from({ length: 24 }, () => ({
      left: 4 + Math.random() * 92,
      top: 6 + Math.random() * 88,
      size: 8 + Math.random() * 12,
      delay: 0.5 + Math.random() * 5,
      dur: 3 + Math.random() * 3,
    }));
  }, []);

  const petals = useMemo(() => {
    if (RM) return [];
    return Array.from({ length: 16 }, () => ({
      left: Math.random() * 100,
      xOffset: Math.random() * 90 - 45,
      dur: 10 + Math.random() * 8,
      delay: Math.random() * 8,
      scale: 0.7 + Math.random() * 0.6,
    }));
  }, []);

  return html`
    <header ref=${heroRef} id="top" class="hero-wrapper">
      <div class="rays-bg" aria-hidden="true"></div>
      <div class="royal-hero-frame" aria-hidden="true"></div>

      <!-- Hanging Toran Arch -->
      <div class="toran-container" aria-hidden="true">
        ${strands.map(
          (s, idx) => html`
            <span
              key=${idx}
              class="toran-strand"
              style=${{
                height: s.height + "px",
                animationDelay: s.delay + "s",
              }}
            ></span>
          `,
        )}
      </div>

      <!-- Floating Sparkles -->
      ${sparkles.map(
        (sp, idx) => html`
          <span
            key=${"sp-" + idx}
            class="sparkle-dot"
            aria-hidden="true"
            style=${{
              left: sp.left + "%",
              top: sp.top + "%",
              width: sp.size + "px",
              height: sp.size + "px",
              animationDelay: sp.delay + "s",
              animationDuration: sp.dur + "s",
            }}
          ></span>
        `,
      )}

      <!-- Falling Petals -->
      ${petals.map(
        (pt, idx) => html`
          <span
            key=${"pt-" + idx}
            class="petal-fall"
            aria-hidden="true"
            style=${{
              left: pt.left + "%",
              "--x-offset": pt.xOffset + "px",
              animationDuration: pt.dur + "s",
              animationDelay: pt.delay + "s",
              transform: "scale(" + pt.scale + ")",
            }}
          ></span>
        `,
      )}

      <!-- Central Hero Content -->
      <div class="container position-relative z-3">
        <div class="row justify-content-center">
          <div class="col-lg-8 col-md-10">
            <!-- Lord Ganesha Auspicious Icon -->
            <div class="hero-deity-box mb-3">
              <img
                src=${GANESHA_IMAGE}
                alt="Lord Ganesha"
                width="560"
                height="542"
              />
            </div>

            <!-- Sacred Sanskrit Invocation -->
            <p
              class="font-dev text-gold-light mb-2"
              style=${{
                fontSize: "clamp(1.4rem, 4vw, 2rem)",
                letterSpacing: "1px",
              }}
            >
              ॥ ॐ श्री गणेशाय नमः ॥
            </p>

            <!-- Guest Personalization Tag -->
            ${guest
              ? html`
                  <div class="mb-3">
                    <span class="badge badge-royal px-4 py-2">
                      <i class="bi bi-heart-fill text-danger me-2"></i>
                      Cordially welcoming <strong>${guest}</strong> & Family
                    </span>
                  </div>
                `
              : null}

            <!-- Couple Names with Shimmering Gold Effect -->
            <div class="my-2">
              <span
                class="d-block font-sans text-uppercase text-rose-accent fw-medium"
                style=${{ letterSpacing: "4px", fontSize: "0.9rem" }}
              >
                Together with their families
              </span>

              <h1 class="my-2">
                <span
                  class="d-block font-script gold-shimmer-text"
                  style=${{
                    fontSize: "clamp(2.2rem, 7.2vw, 4.8rem)",
                    lineHeight: 1.15,
                  }}
                >
                  Dr. Surabhi Chourasiya
                </span>
                <span
                  class="d-inline-block font-serif text-rose-accent fst-italic my-1"
                  style=${{ fontSize: "clamp(1.2rem, 3.5vw, 1.8rem)" }}
                >
                  ~ weds ~
                </span>
                <span
                  class="d-block font-script gold-shimmer-text"
                  style=${{
                    fontSize: "clamp(2.2rem, 7.2vw, 4.8rem)",
                    lineHeight: 1.15,
                  }}
                >
                  Dr. Nityanand Maurya
                </span>
              </h1>
            </div>

            <!-- Auspicious Dates and Location -->
            <div class="my-4">
              <p
                class="font-date-num mb-1 text-gold-light"
                style=${{ fontSize: "clamp(1.5rem, 4.5vw, 2.2rem)" }}
              >
                8 – 11 February 2027
              </p>
              <p
                class="text-light opacity-75 mb-0"
                style=${{ fontSize: "1.1rem" }}
              >
                <i class="bi bi-geo-alt-fill text-gold me-1"></i> Dhule,
                Maharashtra
              </p>
            </div>

            <!-- Call to Action -->
            <div class="mt-4 pt-2">
              <a
                href="#blessing"
                class="btn btn-gold px-4 py-3 shadow-lg d-inline-flex flex-column align-items-center"
              >
                <span style=${{ fontSize: "1rem", letterSpacing: "1px" }}
                  >EXPLORE INVITATION</span
                >
                <${Chev} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}
