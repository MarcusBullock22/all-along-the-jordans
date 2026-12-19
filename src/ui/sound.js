let audio,
  enabled = false;

function tone(freq) {
  if (!enabled) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(audio.destination);
  gain.gain.setValueAtTime(0.15, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
  osc.start();
  osc.stop(audio.currentTime + 0.26);
}
get("sound").onclick = () => {
  audio ??= new AudioContext();
  audio.resume();
  enabled = !enabled;
  get("sound").textContent = enabled ? "Sound on" : "Sound off";
  tone(550);
};
