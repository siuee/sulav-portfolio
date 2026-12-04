let introAudio: HTMLAudioElement | undefined;

export function playIntroSting() {
  if (!introAudio) introAudio = new Audio('/assets/starting-audio.mp3');
  if (!introAudio.paused && !introAudio.ended) return;

  introAudio.currentTime = 0;
  // If autoplay is blocked, the opening screen's pointer handler can retry.
  void introAudio.play().catch(() => {});
}
