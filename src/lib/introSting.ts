let introAudio: HTMLAudioElement | undefined;

export async function playIntroSting(): Promise<boolean> {
  if (!introAudio) introAudio = new Audio('/assets/starting-audio-loud.mp3');
  if (introAudio.ended) introAudio.currentTime = 0;

  try {
    await introAudio.play();
    return true;
  } catch {
    return false;
  }
}
