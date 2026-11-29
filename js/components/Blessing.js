/* ==========================================================================
   BLESSING & SACRED INVOCATION SECTION
   ========================================================================== */
function Blessing() {
  return html`
    <section id="blessing" class="py-5 my-3 position-relative">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8 col-md-10 text-center">
            <${Reveal}>
              <div class="card-royal p-4 p-md-5">
                <div class="card-royal-inner-border"></div>

                <div class="mb-3">
                  <p
                    class="font-dev text-maroon mb-1"
                    style=${{
                      fontSize: "clamp(1.6rem, 4.5vw, 2.5rem)",
                      lineHeight: 1.4,
                    }}
                  >
                    ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥<br />
                    ॥ निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
                  </p>
                </div>

                <${Orn} />

                <p
                  class="font-serif text-muted fst-italic lead px-md-4 mt-3"
                  style=${{
                    fontSize: "clamp(1.15rem, 3.5vw, 1.45rem)",
                    lineHeight: 1.7,
                  }}
                >
                  “With the divine grace of Almighty, the sacred blessings of
                  Lord Ganesha, and the loving benevolence of our beloved elders
                  and ancestors, we embark upon this joyous journey of eternal
                  companionship, love, and shared dreams.”
                </p>

                <p
                  class="text-maroon fw-semibold font-serif mt-3 mb-0"
                  style=${{ fontSize: "1.1rem" }}
                >
                  We humbly seek your warm wishes, prayers, and cherished
                  presence.
                </p>
              </div>
            <//>
          </div>
        </div>
      </div>
    </section>
  `;
}
