/* ==========================================================================
   EVENTS & CELEBRATION ITINERARY SECTION (BOOTSTRAP 5 TABS & CARDS)
   ========================================================================== */
function Events() {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const currentDay = WEDDING_DAYS[activeDayIndex];

  return html`
    <section id="events" class="py-5 position-relative">
      <div class="container">
        <${SectionTitle}
          title="Wedding Celebrations"
          subtitle="Itinerary of Auspicious Ceremonies"
        />

        <!-- Bootstrap Day Selector Pills -->
        <div class="row justify-content-center mb-4">
          <div class="col-lg-8 col-md-10">
            <ul
              class="nav nav-pills nav-fill nav-pills-royal gap-2 gap-sm-3"
              role="tablist"
            >
              ${WEDDING_DAYS.map(
                (day, idx) => html`
                  <li class="nav-item" key=${day.dayId} role="presentation">
                    <button
                      class="nav-link w-100 ${idx === activeDayIndex
                        ? "active"
                        : ""}"
                      type="button"
                      role="tab"
                      aria-selected=${idx === activeDayIndex}
                      onClick=${() => setActiveDayIndex(idx)}
                    >
                      <div
                        class="font-date-num"
                        style=${{ fontSize: "1.25rem" }}
                      >
                        ${day.label}
                      </div>
                      <div class="small opacity-75">${day.weekday}</div>
                    </button>
                  </li>
                `,
              )}
            </ul>
          </div>
        </div>

        <div class="row justify-content-center">
          <div class="col-lg-8 col-md-10">
            <div class="text-center my-4">
              <h3
                class="font-script text-maroon"
                style=${{ fontSize: "2.6rem" }}
              >
                ${currentDay.fullDate}
              </h3>
            </div>

            <!-- Event Cards List -->
            <div class="d-flex flex-column gap-3">
              ${currentDay.events.map((event, eventIdx) => {
                const calUrl = getGoogleCalendarUrl(
                  event.title + " – " + WEDDING_TITLE,
                  event.startIso + "/" + event.endIso,
                  event.address || event.venue,
                  (event.theme ? event.theme + ". " : "") +
                    "Maurya & Chourasiya families invite you.",
                );

                return html`
                  <div
                    key=${eventIdx}
                    class="card-royal event-item-card p-4 shadow-sm"
                  >
                    <div
                      class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3"
                    >
                      <div class="flex-grow-1">
                        <div
                          class="d-flex flex-wrap align-items-center gap-2 mb-2"
                        >
                          <span class="badge badge-royal">
                            <i class="bi ${event.icon} me-1 text-warning"></i>
                            ${event.time}
                          </span>
                          ${event.theme &&
                          html`
                            <span class="badge bg-light text-dark border">
                              ${event.theme}
                            </span>
                          `}
                        </div>

                        <h4
                          class="font-serif fw-bold text-maroon mb-1"
                          style=${{ fontSize: "1.45rem" }}
                        >
                          ${event.title}
                        </h4>

                        <p
                          class="text-muted small mb-0 d-flex align-items-center"
                        >
                          <i class="bi bi-geo-alt-fill text-danger me-1"></i>
                          ${event.venue}
                        </p>
                      </div>

                      <div class="mt-2 mt-sm-0 flex-shrink-0">
                        <a
                          href=${calUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn btn-outline-gold btn-sm d-inline-flex align-items-center"
                          title="Add this ceremony to Google Calendar"
                        >
                          <i class="bi bi-calendar-event me-1"></i> Add to
                          Calendar
                        </a>
                      </div>
                    </div>
                  </div>
                `;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
