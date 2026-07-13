import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import gameBg from '@/assets/game-bg-river.png';
import info1 from '@/assets/info 1.png';
import info2 from '@/assets/info 2.png';
import info3 from '@/assets/info 3.png';
import info4 from '@/assets/info 4.png';
import info5 from '@/assets/info 5.png';
import info6 from '@/assets/info 6.png';
import info7 from '@/assets/info 7.png';
import info8 from '@/assets/info 8.png';
import juegoRio1Audio from '@/assets/juego rio 1.m4a';
import juegoRio2Audio from '@/assets/juego rio 2.m4a';
import juegoRio3Audio from '@/assets/juego rio 3.m4a';
import juegoRio4Audio from '@/assets/juego rio 4.m4a';
import juegoRio5Audio from '@/assets/juego rio 5.m4a';
import juegoRio6Audio from '@/assets/juego rio 6.m4a';
import juegoRio7Audio from '@/assets/juego rio 7.m4a';
import juegoRio8Audio from '@/assets/juego rio 8.m4a';

const infoSlides = [info1, info2, info3, info4, info5, info6, info7, info8];
const rioSlideAudios = [juegoRio1Audio, juegoRio2Audio, juegoRio3Audio, juegoRio4Audio, juegoRio5Audio, juegoRio6Audio, juegoRio7Audio, juegoRio8Audio];

const RecyclingIntro = () => {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const slide = infoSlides[slideIndex];

  useEffect(() => {
    if (!audioRef.current) return;

    const currentAudio = rioSlideAudios[slideIndex];

    if (audioRef.current.src !== new URL(currentAudio, window.location.href).href) {
      audioRef.current.src = currentAudio;
      audioRef.current.load();
    }

    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  }, [slideIndex]);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${gameBg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />

      {/* Back button */}
      <button onClick={() => navigate('/map')} className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Main content */}
      <div className="flex-1 flex items-start justify-center px-2 pt-0 pb-8">
        <div className="text-center w-full max-w-5xl">
          <img
            src={slide}
            alt={`Pantalla informativa ${slideIndex + 1}`}
            className="mx-auto w-auto max-w-full max-h-[88vh] md:max-h-[90vh] h-auto object-contain mb-12"
            style={{ transform: 'scale(1.1)', transformOrigin: 'top center' }}
            draggable={false}
          />
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex justify-center gap-4 px-4 py-2 rounded-xl bg-transparent">
        {slideIndex > 0 ? (
          <button
            type="button"
            onClick={() => setSlideIndex((prevIndex) => prevIndex - 1)}
            className="game-button-secondary text-base md:text-lg px-6 py-2"
          >
            Regresar
          </button>
        ) : null}

        {slideIndex < infoSlides.length - 1 ? (
          <button
            type="button"
            onClick={() => setSlideIndex((prevIndex) => prevIndex + 1)}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            Continuar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/game/reciclaje/play')}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            ¡JUGAR!
          </button>
        )}
      </div>
    </div>
  );
};

export default RecyclingIntro;
