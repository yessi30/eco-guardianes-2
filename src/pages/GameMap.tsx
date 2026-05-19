import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { LogOut, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import mapBg from '@/assets/map-bg.png';
import escuelaImg from '@/assets/escuela.png';
import liceoImg from '@/assets/liceo.png';
import fishingBoyImg from '@/assets/fishing-boy.png';
import cornFieldImg from '@/assets/corn-field.png';
import capybaraImg from '@/assets/capybara.png';
import musicaMapa from '@/assets/cancion mapa.mp4';

const mapPositions = {
  empathySchool: { top: '21%', left: '32%', width: '21%' },
  recyclingSchool: { top: '15%', right: '15%', width: '18%' },
  recyclingBoy: { top: '38%', right: '33%', width: '18%' },
  cultivationField: { bottom: '7%', left: '10%', width: '20%' },
  capybara: { bottom: '1%', left: '18%', width: '7%' },
} as const;

const GameMap = () => {
  const navigate = useNavigate();
  const { state, resetGame } = useGame();
  const mapRef = useRef<HTMLDivElement | null>(null);
  const capybaraRef = useRef<HTMLButtonElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const capybaraTimeoutRef = useRef<number | null>(null);
  const [showCapybaraMessage, setShowCapybaraMessage] = useState(false);
  const [capybaraPosition, setCapybaraPosition] = useState<{ x: number; y: number } | null>(null);
  const [hasDraggedCapybara, setHasDraggedCapybara] = useState(false);
  const isDraggingCapybaraRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }

    return () => {
      if (capybaraTimeoutRef.current) {
        window.clearTimeout(capybaraTimeoutRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const handleCapybaraClick = () => {
    setShowCapybaraMessage(true);
    if (capybaraTimeoutRef.current) {
      window.clearTimeout(capybaraTimeoutRef.current);
    }
    capybaraTimeoutRef.current = window.setTimeout(() => {
      setShowCapybaraMessage(false);
    }, 3500);
  };

  const handleCapybaraPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    const container = mapRef.current;
    const capybara = capybaraRef.current;
    if (!container || !capybara) return;

    const containerRect = container.getBoundingClientRect();
    const capybaraRect = capybara.getBoundingClientRect();

    const startX = capybaraPosition ? capybaraPosition.x : capybaraRect.left - containerRect.left;
    const startY = capybaraPosition ? capybaraPosition.y : capybaraRect.top - containerRect.top;

    setCapybaraPosition({ x: startX, y: startY });

    dragOffsetRef.current = {
      x: event.clientX - startX,
      y: event.clientY - startY,
    };

    isDraggingCapybaraRef.current = true;
    dragMovedRef.current = false;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isDraggingCapybaraRef.current) return;

      const localX = moveEvent.clientX - containerRect.left - dragOffsetRef.current.x;
      const localY = moveEvent.clientY - containerRect.top - dragOffsetRef.current.y;

      const maxX = containerRect.width - capybaraRect.width;
      const maxY = containerRect.height - capybaraRect.height;

      const clampedX = Math.min(Math.max(localX, 0), Math.max(maxX, 0));
      const clampedY = Math.min(Math.max(localY, 0), Math.max(maxY, 0));

      if (Math.abs(clampedX - startX) > 3 || Math.abs(clampedY - startY) > 3) {
        dragMovedRef.current = true;
        setHasDraggedCapybara(true);
      }

      setCapybaraPosition({ x: clampedX, y: clampedY });
    };

    const handlePointerUp = () => {
      isDraggingCapybaraRef.current = false;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      if (!dragMovedRef.current) {
        handleCapybaraClick();
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleLogout = () => {
    const confirmed = window.confirm('¿Está seguro de cerrar sesión?');
    if (!confirmed) return;
    resetGame();
    navigate('/');
  };

  return (
    <div ref={mapRef} className="relative w-full h-screen overflow-hidden select-none">
      <audio ref={audioRef} src={musicaMapa} loop autoPlay style={{ display: 'none' }} />
      {/* Background */}
      <img
        src={mapBg}
        alt="Mapa del mundo"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Score badge */}
      <div className="absolute top-4 left-4 z-20 score-badge">
        ⭐ {state.totalScore}
      </div>

      {/* Logout button */}
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 z-20 rounded-full px-3 py-2 flex items-center gap-1 text-xs md:text-sm font-semibold transition-all hover:bg-black/35"
        style={{ background: 'rgba(0,0,0,0.2)', color: 'white', backdropFilter: 'blur(2px)' }}
      >
        <LogOut className="w-3.5 h-3.5 md:w-4 md:h-4" />
        Salir
      </button>

      {/* Trophy / Prizes */}
      <button
        onClick={() => navigate('/prizes')}
        className="absolute bottom-4 right-4 z-20 w-16 h-16 rounded-xl flex items-center justify-center transition-transform hover:scale-110"
        style={{ background: 'hsl(var(--game-gold))' }}
      >
        <Trophy className="w-8 h-8" style={{ color: 'hsl(30,60%,15%)' }} />
      </button>

      {/* School icon (Empatía) — top-left area */}
      <button
        onClick={() => navigate('/game/empatia/intro')}
        className="absolute z-10 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        style={mapPositions.empathySchool}
      >
        <img src={escuelaImg} alt="Empatía Animal" className="w-full drop-shadow-xl" />
        {state.completedLevels.includes('empatia') && (
          <div className="absolute -top-2 -right-2 text-2xl">✅</div>
        )}
      </button>

      {/* Back to School icon (Manualidades) — top-right area */}
      <button
        onClick={() => navigate('/game/manualidades/intro')}
        className="absolute z-10 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        style={mapPositions.recyclingSchool}
      >
        <img src={liceoImg} alt="Mundo Manualidades" className="w-full drop-shadow-xl" style={{ filter: 'hue-rotate(-20deg)' }} />
        {state.completedLevels.includes('manualidades') && (
          <div className="absolute -top-2 -right-2 text-2xl">✅</div>
        )}
      </button>

      {/* Fishing boy (Guardianes del Río) — center-right on river */}
      <button
        onClick={() => navigate('/game/reciclaje/intro')}
        className="absolute z-10 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        style={mapPositions.recyclingBoy}
      >
        <img src={fishingBoyImg} alt="Niño pescando" className="w-full drop-shadow-lg" />
      </button>

      {/* Corn field (Cultivo) — bottom-left */}
      <button
        onClick={() => navigate('/game/cultivo/intro')}
        className="absolute z-10 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        style={mapPositions.cultivationField}
      >
        <img src={cornFieldImg} alt="Mundo Cultivo" className="w-full drop-shadow-lg" />
        {state.completedLevels.includes('cultivo') && (
          <div className="absolute -top-2 -right-2 text-2xl">✅</div>
        )}
      </button>

      {/* Capybara mascot — bottom center */}
      {hasDraggedCapybara && (
        <div className="absolute z-10 pointer-events-none" style={{ ...mapPositions.capybara, left: '20%', bottom: '8%', width: '4%' }}>
          <img
            src={capybaraImg}
            alt="Mini capibara"
            className="w-full h-auto object-contain drop-shadow-lg opacity-90"
          />
        </div>
      )}
      <button
        ref={capybaraRef}
        onPointerDown={handleCapybaraPointerDown}
        className="absolute z-10 cursor-grab active:cursor-grabbing touch-none"
        style={
          capybaraPosition
            ? { left: `${capybaraPosition.x}px`, top: `${capybaraPosition.y}px`, width: mapPositions.capybara.width }
            : mapPositions.capybara
        }
      >
        <img
          src={capybaraImg}
          alt="Capybara"
          className="w-full h-auto object-contain animate-bounce drop-shadow-lg"
          style={{ animationDuration: '3s' }}
        />
      </button>

      {showCapybaraMessage && (
        <div
          className="absolute z-20 px-4 py-2 rounded-xl text-sm md:text-base font-semibold"
          style={{
            bottom: '12%',
            left: '27%',
            background: 'rgba(255,255,255,0.92)',
            color: 'hsl(var(--foreground))',
            boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
            maxWidth: '320px'
          }}
        >
          Bienvenido, aqui aprenderas a cuidarme al igual que a la naturaleza.
        </div>
      )}

      {/* Greeting */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-6 py-2 rounded-full font-bold text-lg"
        style={{ background: 'rgba(255,255,255,0.85)', color: 'hsl(var(--foreground))', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
        ¡Hola, {state.playerName || 'Guardián'}! Elige un mundo
      </div>
    </div>
  );
};

export default GameMap;
