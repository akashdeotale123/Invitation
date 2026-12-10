import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { invitation } from './data/invitation';
import { InvitationBook } from './components/book/InvitationBook';
import { InvitationCard } from './components/invitation/InvitationCard';
import { VenueSection } from './components/venue/VenueSection';
import { FallingPetals } from './components/decor/FallingPetals';
import { MusicToggle } from './components/decor/MusicToggle';
import { playChime, playPageTurn } from './lib/audio';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [soundOn] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasMusic = invitation.music.src.length > 0;

  // Music is created lazily; it only starts after a user gesture (the book tap or the toggle).
  useEffect(() => {
    if (!hasMusic) return;
    const audio = new Audio(invitation.music.src);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = invitation.music.volume;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [hasMusic]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    } else {
      audio.pause();
      setMusicOn(false);
    }
  }, []);

  const handleOpen = useCallback(() => {
    playPageTurn(soundOn);
    setOpened(true);
    // Start music on the first user gesture (the tap that opens the book).
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    }
  }, [soundOn]);

  const handlePull = useCallback(() => playChime(soundOn), [soundOn]);

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden">
      <FallingPetals />

      <AnimatePresence mode="wait">
        {!opened ? (
          <InvitationBook
            key="book"
            bride={invitation.bride}
            groom={invitation.groom}
            onOpen={handleOpen}
          />
        ) : null}
      </AnimatePresence>

      {opened && (
        <motion.main
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <InvitationCard config={invitation} onPull={handlePull} />
          <VenueSection venue={invitation.venue} />
          <footer className="px-6 pb-12 pt-6 text-center font-script text-3xl text-champagne-600">
            {invitation.bride.name.split(' ')[0]} &amp; {invitation.groom.name.split(' ')[0]}
          </footer>
        </motion.main>
      )}

      {opened && <MusicToggle playing={musicOn} onToggle={toggleMusic} available={hasMusic} />}
    </div>
  );
}
