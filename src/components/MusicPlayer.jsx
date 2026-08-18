import { useEffect, useRef } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio("/music/love.mp3");

    audio.loop = true;
    audio.volume = 1;
    audio.preload = "auto";

    audioRef.current = audio;

    const startMusic = () => {
      audio.play().catch(() => {});
    };

    // Direct autoplay attempt
    startMusic();

    // Agar browser ne autoplay block kiya ho,
    // first interaction par automatically start ho jayega
    const unlockMusic = () => {
      startMusic();
    };

    document.addEventListener("click", unlockMusic, { once: true });
    document.addEventListener("touchstart", unlockMusic, { once: true });
    document.addEventListener("keydown", unlockMusic, { once: true });

    return () => {
      document.removeEventListener("click", unlockMusic);
      document.removeEventListener("touchstart", unlockMusic);
      document.removeEventListener("keydown", unlockMusic);
    };
  }, []);

  return null;
}

export default MusicPlayer;