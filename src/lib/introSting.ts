export async function playIntroSting(): Promise<'started' | 'blocked' | 'unavailable'> {
  const introAudio = document.getElementById('opening-audio');
  if (!(introAudio instanceof HTMLAudioElement)) return 'unavailable';
  if (introAudio.ended) introAudio.currentTime = 0;

  try {
    await introAudio.play();
    return 'started';
  } catch (error) {
    console.info('Opening audio could not start:', error);
    return error instanceof DOMException && error.name === 'NotAllowedError'
      ? 'blocked'
      : 'unavailable';
  }
}
