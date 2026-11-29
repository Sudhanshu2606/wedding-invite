/* ==========================================================================
   COVER / ROYAL UNBOXING EXPERIENCE (NAME INPUT REMOVED)
   ========================================================================== */
function Cover({ stage, onTap }) {
  return html`
    <div
      class="cover-overlay ${stage}"
      onClick=${onTap}
      style=${{ cursor: stage === "closed" ? "pointer" : "default" }}
      title="Tap anywhere to open invitation"
    >
      <!-- Left & Right Palace Gates -->
      <div
        class="door-panel door-left"
        style=${{ pointerEvents: "none" }}
        aria-hidden="true"
      ></div>
      <div
        class="door-panel door-right"
        style=${{ pointerEvents: "none" }}
        aria-hidden="true"
      ></div>

      <!-- Center Medallion: Lord Ganesha & Spiritual Radiance -->
      <div class="cover-center" style=${{ pointerEvents: "none" }}>
        <div class="cover-ganesha-ring">
          <img
            src=${GANESHA_IMAGE}
            alt="Lord Ganesha"
            width="560"
            height="542"
          />
        </div>

        <div class="mt-4 text-center px-3">
          <p
            class="font-dev text-gold-light mb-1"
            style=${{ fontSize: "1.4rem" }}
          >
            ॥ श्री गणेशाय नमः ॥
          </p>
          <h2
            class="font-script text-gold-light"
            style=${{ fontSize: "clamp(2.4rem, 6vw, 3.8rem)" }}
          >
            Surabhi & Nityanand
          </h2>
          <p
            class="font-serif text-rose-accent fst-italic"
            style=${{ fontSize: "1.15rem" }}
          >
            Request the honour of your auspicious presence
          </p>
        </div>
      </div>

      <!-- Interactive Tap to Open Button -->
      ${stage === "closed" &&
      html`
        <div
          class="position-absolute start-50 translate-middle-x text-center"
          style=${{ bottom: "12%", zIndex: 100 }}
        >
          <button
            type="button"
            class="btn tap-seal-btn d-inline-flex align-items-center gap-2"
            onClick=${(e) => {
              e.stopPropagation();
              onTap();
            }}
            aria-label="Tap to open the royal invitation"
          >
            <i class="bi bi-envelope-open-heart-fill"></i>
            <span>Tap Anywhere to Open</span>
          </button>
        </div>
      `}
    </div>
  `;
}
