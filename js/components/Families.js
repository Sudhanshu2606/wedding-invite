/* ==========================================================================
   FAMILIES SECTION (BOOTSTRAP 5 CARDS & GRID)
   ========================================================================== */

function PersonCard({ titleRole, name, relationLines, originCity, iconClass }) {
  return html`
    <div
      class="card-royal p-4 p-md-5 h-100 d-flex flex-column text-center position-relative"
    >
      <div class="card-royal-inner-border"></div>

      <div class="mb-3">
        <span
          class="badge badge-royal text-uppercase"
          style=${{ letterSpacing: "1.5px", fontSize: "0.8rem" }}
        >
          <i class="bi ${iconClass} me-2 text-warning"></i> ${titleRole}
        </span>
      </div>

      <h3
        class="font-script text-maroon mb-2"
        style=${{ fontSize: "clamp(2.4rem, 6vw, 3.2rem)" }}
      >
        ${name}
      </h3>

      <div
        class="d-inline-flex justify-content-center align-items-center gap-2 text-gold mb-3"
      >
        <i class="bi bi-heart-pulse-fill" title="Medical Doctor"></i>
        <span
          class="font-serif fst-italic"
          style=${{ fontSize: "1.05rem", color: "var(--text-muted)" }}
        ></span>
      </div>

      <div class="my-auto py-2">
        ${relationLines.map(
          (line, idx) => html`
            <p
              key=${idx}
              class="font-serif mb-2"
              style=${{
                color: "var(--text-muted)",
                fontSize: "1.1rem",
                lineHeight: 1.5,
              }}
            >
              ${line}
            </p>
          `,
        )}
      </div>

      <div
        class="mt-3 pt-3 border-top"
        style=${{ borderColor: "var(--border-gold)" }}
      >
        <p class="mb-0 text-muted small fw-medium">
          <i class="bi bi-geo-alt-fill text-danger me-1"></i> ${originCity}
        </p>
      </div>
    </div>
  `;
}

function Families() {
  return html`
    <section id="families" class="py-5 position-relative">
      <div class="container">
        <${SectionTitle}
          title="The Royal Families"
          subtitle="Two Families United By Love"
        />

        <${Reveal}>
          <p
            class="text-center font-serif fst-italic text-muted lead mb-5 mx-auto"
            style=${{ maxWidth: "720px" }}
          >
            Chourasiya & Maurya families cordially invite you to celebrate the
            joyous union and wedding ceremonies of
          </p>
        <//>

        <div class="row g-4 align-items-stretch justify-content-center">
          <!-- Bride Family -->
          <div class="col-lg-5 col-md-6">
            <${Reveal} delay=${100}>
              <${PersonCard}
                titleRole="The Bride"
                name="Dr. Surabhi Chourasiya"
                iconClass="bi-gem"
                relationLines=${[
                  "Daughter of Mrs. Bharati Dilip Chourasiya & Mr. Dilip Malikdin Chourasiya",
                  "Sister of Mr. Abhishek Dilip Chourasiya",
                ]}
                originCity="Dhule, Maharashtra"
              />
            <//>
          </div>

          <!-- Central Knot / Emblem -->
          <div
            class="col-lg-2 col-md-12 d-flex align-items-center justify-content-center my-3 my-lg-0"
          >
            <${Reveal} delay=${200}>
              <div class="text-center">
                <div
                  class="d-inline-flex flex-column align-items-center justify-content-center rounded-circle border border-warning shadow-lg"
                  style=${{
                    width: "75px",
                    height: "75px",
                    background: "linear-gradient(135deg, #fae6b2, #d4a340)",
                  }}
                >
                  <i
                    class="bi bi-infinity text-dark"
                    style=${{ fontSize: "1.6rem" }}
                  ></i>
                  <span
                    class="font-serif fw-bold text-dark"
                    style=${{ fontSize: "0.8rem", marginTop: "-4px" }}
                    >WEDS</span
                  >
                </div>
              </div>
            <//>
          </div>

          <!-- Groom Family -->
          <div class="col-lg-5 col-md-6">
            <${Reveal} delay=${300}>
              <${PersonCard}
                titleRole="The Groom"
                name="Dr. Nityanand Maurya"
                iconClass="bi-stars"
                relationLines=${[
                  "Son of Mrs. Shivdevi Sureshpratap Maurya & Late Mr. Sureshpratap Shyamcharanji Maurya",
                  "Brother of Dr. Shweta & Dr. Swati Sureshpratap Maurya",
                ]}
                originCity="Borivali, Mumbai"
              />
            <//>
          </div>
        </div>
      </div>
    </section>
  `;
}
