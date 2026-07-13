import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import fondoCultivoBase from '@/assets/fondo de cultivo.png';
import fondoCultivo1 from '@/assets/fondo de cultivo 1.png';
import fondoCultivo2 from '@/assets/fondo de cultivo 2.png';
import fondoCultivo3 from '@/assets/fondo de cultivo 3.png';
import fondoCultivo4 from '@/assets/fondo de cultivo 4.png';
import fondoCultivo5 from '@/assets/fondo de cultivo 5.png';
import fondoCultivo6 from '@/assets/fondo de cultivo 6.png';
import fondoCultivo7 from '@/assets/fondo de cultivo 7.png';
import fondoCultivo8 from '@/assets/fondo de cultivo 8.png';
import cultivo1Audio from '@/assets/cultivo 1.m4a';
import cultivo2Audio from '@/assets/cultivo 2.m4a';
import cultivo3Audio from '@/assets/cultivo 3.m4a';
import cultivo4Audio from '@/assets/cultivo 4.m4a';
import cultivo5Audio from '@/assets/cultivo 5.m4a';
import cultivo6Audio from '@/assets/cultivo 6.m4a';
import cultivo7Audio from '@/assets/cultivo 7.m4a';
import cultivo8Audio from '@/assets/cultivo 8.m4a';

const CultivationIntro = () => {
  const backgrounds = [
    fondoCultivo1,
    fondoCultivo2,
    fondoCultivo3,
    fondoCultivo4,
    fondoCultivo5,
    fondoCultivo6,
    fondoCultivo7,
    fondoCultivo8,
  ];
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isLastSlide = currentIndex === backgrounds.length - 1;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const audioBySlide: Record<number, string> = {
      0: cultivo1Audio,
      1: cultivo2Audio,
      2: cultivo3Audio,
      3: cultivo4Audio,
      4: cultivo5Audio,
      5: cultivo6Audio,
      6: cultivo7Audio,
      7: cultivo8Audio,
    };

    const currentAudio = audioBySlide[currentIndex];
    if (!currentAudio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.removeAttribute('src');
    audio.load();

    window.requestAnimationFrame(() => {
      if (!audioRef.current) return;
      audioRef.current.src = currentAudio;
      audioRef.current.load();
      audioRef.current.currentTime = 0;
      void audioRef.current.play().catch(() => {});
    });
  }, [currentIndex]);

  return (
    <div
      className="min-h-screen w-full relative"
      style={{
        backgroundImage: `url(${fondoCultivoBase})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />

      <div className="absolute inset-0 bg-black/35" />

      <img
        src={backgrounds[currentIndex]}
        alt={`Lamina de cultivo ${currentIndex + 1}`}
        className="absolute inset-0 z-10 w-full h-full object-cover pointer-events-none"
      />

      <button
        type="button"
        onClick={() => navigate('/map')}
        className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}
        aria-label="Volver al mapa principal"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex justify-center gap-4 px-4 py-2 rounded-xl bg-transparent">
        {currentIndex > 0 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
            className="game-button-secondary text-base md:text-lg px-6 py-2"
          >
            Regresar
          </button>
        ) : null}

        {isLastSlide ? (
          <button
            type="button"
            onClick={() => navigate('/game/cultivo/play')}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            ¡JUGAR!
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCurrentIndex(i => Math.min(backgrounds.length - 1, i + 1))}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            Continuar
          </button>
        )}
      </div>
    </div>
  );
};

export default CultivationIntro;
