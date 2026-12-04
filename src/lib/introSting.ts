export async function playIntroSting(): Promise<boolean> {
  const introAudio = document.getElementById('opening-audio');
  if (!(introAudio instanceof HTMLAudioElement)) return false;
  if (introAudio.ended) introAudio.currentTime = 0;

  try {
    await introAudio.play();
    return true;
  } catch (error) {
    console.info('Opening audio could not start:', error);
    return false;
  }
}
