import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const manualidadesBg = new URL('../assets/fondo manualidades.png', import.meta.url).href;
const infoManualidades1 = new URL('../assets/info manualidades  1.png', import.meta.url).href;
const infoManualidades2 = new URL('../assets/info manualidades  2.png', import.meta.url).href;
const infoManualidades3 = new URL('../assets/info manualidades 3.png', import.meta.url).href;
const juegoManualidades1Audio = new URL('../assets/juego manualidades 1.m4a', import.meta.url).href;
const juegoManualidades2Audio = new URL('../assets/juego manualidades 2.m4a', import.meta.url).href;
const juegoManualidades3Audio = new URL('../assets/juego manualidades 3.m4a', import.meta.url).href;

const infoSlides = [infoManualidades1, infoManualidades2, infoManualidades3];

const ManualidadesIntro = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [slideIndex, setSlideIndex] = useState(() => {
    const slideParam = searchParams.get('slide');

    if (slideParam === 'last') {
      return infoSlides.length - 1;
    }

    const parsedSlide = Number(slideParam);
    if (Number.isInteger(parsedSlide) && parsedSlide >= 1 && parsedSlide <= infoSlides.length) {
      return parsedSlide - 1;
    }

    return 0;
  });
  const slide = infoSlides[slideIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const audioBySlide: Record<number, string> = {
      0: juegoManualidades1Audio,
      1: juegoManualidades2Audio,
      2: juegoManualidades3Audio,
    };

    const currentAudio = audioBySlide[slideIndex];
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
  }, [slideIndex]);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${manualidadesBg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />

      <button
        onClick={() => navigate('/map')}
        className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="flex-1 flex items-start justify-center px-2 pt-0 pb-8">
        <div className="text-center w-full max-w-5xl">
          <img
            src={slide}
            alt={`Pantalla informativa de manualidades ${slideIndex + 1}`}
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
            onClick={() => setSlideIndex((prevIndex) => Math.max(0, prevIndex - 1))}
            className="game-button-secondary text-base md:text-lg px-6 py-2"
          >
            Regresar
          </button>
        ) : null}

        {slideIndex < infoSlides.length - 1 ? (
          <button
            type="button"
            onClick={() => setSlideIndex((prevIndex) => Math.min(infoSlides.length - 1, prevIndex + 1))}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            Continuar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/game/manualidades/play/mariposa2')}
            className="game-button text-base md:text-lg px-6 py-2"
          >
            ¡JUGAR!
          </button>
        )}
      </div>
    </div>
  );
};

export default ManualidadesIntro;
