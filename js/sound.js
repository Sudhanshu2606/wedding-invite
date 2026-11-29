/* ==========================================================================
   WEB AUDIO SOUND ENGINE & MUSIC SYNTHESIZER
   ========================================================================== */
const Sound = (() => {
  let ctx = null;
  let masterGain = null;
  let isAudioActive = false;
  let customAudio = null;
  const NOTE_FREQS = [
    261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25,
  ];

  function playTone(freq, time, duration, volume, type = "sine") {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.1);
  }

  return {
    start() {
      try {
        if (SETTINGS.musicUrl) {
          customAudio = new Audio(SETTINGS.musicUrl);
          customAudio.loop = true;
          customAudio.volume = 0;
          customAudio.play();
          let vol = 0;
          const fadeInterval = setInterval(() => {
            vol = Math.min(0.5, vol + 0.02);
            customAudio.volume = vol;
            if (vol >= 0.5) clearInterval(fadeInterval);
          }, 120);
          isAudioActive = true;
          return;
        }

        ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();

        masterGain = ctx.createGain();
        masterGain.gain.value = 0;

        const delay = ctx.createDelay(1);
        const feedback = ctx.createGain();
        delay.delayTime.value = 0.42;
        feedback.gain.value = 0.38;
        delay.connect(feedback);
        feedback.connect(delay);
        masterGain.connect(delay);
        delay.connect(ctx.destination);
        masterGain.connect(ctx.destination);

        masterGain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 3.5);

        [130.81, 196.0].forEach((f) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.frequency.value = f;
          g.gain.value = 0.04;
          osc.connect(g);
          g.connect(masterGain);
          osc.start();
        });

        const playMelodicNote = () => {
          if (!ctx || ctx.state === "suspended") return;
          const t = ctx.currentTime + 0.05;
          const randomNote =
            NOTE_FREQS[Math.floor(Math.random() * NOTE_FREQS.length)];
          playTone(randomNote, t, 3.2, 0.08, "triangle");
          if (Math.random() < 0.35) {
            playTone(randomNote * 1.5, t + 0.4, 2.5, 0.04, "sine");
          }
        };

        playMelodicNote();
        setInterval(playMelodicNote, 1800);
        isAudioActive = true;
      } catch (err) {
        console.warn(
          "Audio playback not supported or user gesture required:",
          err,
        );
      }
    },

    chime() {
      try {
        if (!ctx) return;
        const t = ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          playTone(freq, t + idx * 0.12, 1.6, 0.12, "sine");
        });
      } catch (e) {}
    },

    tap() {
      try {
        if (!ctx) return;
        const t = ctx.currentTime;
        playTone(196, t, 1.4, 0.16, "sine");
        playTone(392, t, 1.0, 0.08, "triangle");
      } catch (e) {}
    },

    glow() {
      try {
        if (!ctx) return;
        const t = ctx.currentTime;
        [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((freq, idx) => {
          playTone(freq, t + idx * 0.35, 1.8, 0.06, "triangle");
        });
      } catch (e) {}
    },

    doors() {
      try {
        if (!ctx) return;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(85, t);
        osc.frequency.linearRampToValueAtTime(50, t + 2.2);
        filter.type = "lowpass";
        filter.frequency.value = 240;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.08, t + 0.3);
        g.gain.linearRampToValueAtTime(0, t + 2.3);
        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start(t);
        osc.stop(t + 2.4);
      } catch (e) {}
    },

    toggle() {
      try {
        if (customAudio) {
          if (isAudioActive) customAudio.pause();
          else customAudio.play();
        } else if (ctx) {
          if (isAudioActive) ctx.suspend();
          else ctx.resume();
        }
        isAudioActive = !isAudioActive;
      } catch (e) {}
      return isAudioActive;
    },

    isPlaying() {
      return isAudioActive;
    },
  };
})();
