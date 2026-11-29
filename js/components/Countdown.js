/* ==========================================================================
   LIVE COUNTDOWN TIMER COMPONENT
   ========================================================================== */
function Countdown() {
  const targetEpoch = new Date("2027-02-08T17:00:00+05:30").getTime();
  const [currentEpoch, setCurrentEpoch] = useState(Date.now());

  useEffect(() => {
    const timerInterval = setInterval(() => setCurrentEpoch(Date.now()), 1000);
    return () => clearInterval(timerInterval);
  }, []);

  const diffMs = Math.max(0, targetEpoch - currentEpoch);
  const units = [
    { label: "Days", value: Math.floor(diffMs / (1000 * 60 * 60 * 24)) },
    { label: "Hours", value: Math.floor((diffMs / (1000 * 60 * 60)) % 24) },
    { label: "Minutes", value: Math.floor((diffMs / (1000 * 60)) % 60) },
    { label: "Seconds", value: Math.floor((diffMs / 1000) % 60) },
  ];

  return html`
    <div
      class="row g-2 g-sm-3 justify-content-center w-100 my-3"
      role="timer"
      aria-label="Countdown to wedding celebrations"
    >
      ${units.map(
        (u) => html`
          <div key=${u.label} class="col-3 px-1 px-sm-2" style=${{ maxWidth: "105px" }}>
            <div class="countdown-box h-100">
              <div class="countdown-num">
                ${String(u.value).padStart(2, "0")}
              </div>
              <div class="countdown-label">${u.label}</div>
            </div>
          </div>
        `,
      )}
    </div>
  `;
}
