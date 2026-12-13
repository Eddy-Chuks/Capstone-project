export const startVideoPlayback = (event) => {
  const video = event.currentTarget;
  if (!video.paused) return;

  video.play().catch((error) => {
    console.warn('Automatic background video playback was blocked:', error);
  });
};
