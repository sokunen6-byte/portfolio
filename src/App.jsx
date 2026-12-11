import { useCallback, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Preloader from './components/Preloader';
import StarfieldCanvas from './components/StarfieldCanvas';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TelegramQrDialog from './components/TelegramQrDialog';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import {
  getInitialSoundEnabled,
  playUiTick,
  setSoundEnabledStorage,
} from './lib/sound';

export default function App() {
  const [ready, setReady] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundEnabled);
  const telegramDialogRef = useRef(null);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      setSoundEnabledStorage(next);
      playUiTick(next, 840);
      return next;
    });
  }, []);

  const handleUiInteraction = useCallback(() => {
    playUiTick(soundEnabled, 540);
  }, [soundEnabled]);

  const handleOpenTelegram = useCallback(() => {
    telegramDialogRef.current?.open();
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <StarfieldCanvas />
      <div className="ambient-glow" aria-hidden="true" />

      <div className="app-shell">
        <Navbar
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onUiInteraction={handleUiInteraction}
        />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                ready={ready}
                onOpenTelegram={handleOpenTelegram}
                onUiInteraction={handleUiInteraction}
              />
            }
          />
          <Route
            path="/project/:slug"
            element={<ProjectDetailPage onUiInteraction={handleUiInteraction} />}
          />
        </Routes>

        <Footer
          onOpenTelegram={handleOpenTelegram}
          onUiInteraction={handleUiInteraction}
        />
      </div>

      <TelegramQrDialog ref={telegramDialogRef} />
    </>
  );
}
