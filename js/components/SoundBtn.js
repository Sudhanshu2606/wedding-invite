/* ==========================================================================
   FLOATING MUSIC TOGGLE BUTTON WITH EQUALIZER
   ========================================================================== */
function SoundBtn() {
  const [isPlaying, setIsPlaying] = useState(true);

  const handleToggle = () => {
    const newState = Sound.toggle();
    setIsPlaying(newState);
  };

  return html`
    <button
      type="button"
      class="music-fab-btn"
      aria-label=${isPlaying
        ? "Pause background music"
        : "Play background music"}
      onClick=${handleToggle}
      title=${isPlaying ? "Mute Music" : "Play Music"}
    >
      ${isPlaying
        ? html`
            <div class="sound-bars-wrap" aria-hidden="true">
              <span class="sound-bar"></span>
              <span class="sound-bar"></span>
              <span class="sound-bar"></span>
              <span class="sound-bar"></span>
            </div>
          `
        : html`
            <i
              class="bi bi-volume-mute-fill"
              style=${{ fontSize: "1.4rem" }}
            ></i>
          `}
    </button>
  `;
}
