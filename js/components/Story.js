/* ==========================================================================
   OUR STORY & PHOTO GALLERY (OPTIONAL SECTION)
   ========================================================================== */
function Story() {
  const photos = SETTINGS.photos || [];
  const storyItems = SETTINGS.story || [];

  if (!photos.length && !storyItems.length) {
    return null;
  }

  return html`
    <section id="story" class="py-5 position-relative">
      <div class="container">
        <!-- Section Header -->
        <${SectionTitle}
          title="Our Journey of Love"
          subtitle="Two Souls, One Heart"
        />

        <!-- Story Paragraphs -->
        ${storyItems.map(
          (item, idx) => html`
            <${Reveal} key=${idx} className="mb-4">
              <div class="row justify-content-center">
                <div class="col-lg-8 col-md-10">
                  <div class="card-royal p-4 p-md-5">
                    <div class="card-royal-inner-border"></div>
                    <div class="row align-items-center g-4">
                      ${item.photo &&
                      html`
                        <div class="col-md-5">
                          <img
                            src=${item.photo}
                            alt=${item.title || "Our Story"}
                            loading="lazy"
                            class="img-fluid rounded-4 border border-warning shadow"
                          />
                        </div>
                      `}
                      <div class=${item.photo ? "col-md-7" : "col-12"}>
                        <h3
                          class="font-script text-maroon mb-2"
                          style=${{ fontSize: "2.5rem" }}
                        >
                          ${item.title}
                        </h3>
                        <p
                          class="font-serif text-muted lead mb-0"
                          style=${{ lineHeight: 1.7 }}
                        >
                          ${item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            <//>
          `,
        )}

        <!-- Photo Grid if only photos provided -->
        ${!storyItems.length &&
        photos.length > 0 &&
        html`
          <div class="row g-3 justify-content-center">
            ${photos.map(
              (url, idx) => html`
                <div key=${idx} class="col-6 col-md-4 col-lg-3">
                  <div
                    class="card-royal overflow-hidden rounded-4 border-warning shadow-sm"
                  >
                    <img
                      src=${url}
                      alt="Wedding celebration preview"
                      loading="lazy"
                      class="img-fluid w-100 object-fit-cover"
                      style=${{ aspectRatio: "1/1" }}
                    />
                  </div>
                </div>
              `,
            )}
          </div>
        `}
      </div>
    </section>
  `;
}
