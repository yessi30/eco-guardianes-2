import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import fondoEmpatiaAnimalImg from '@/assets/fondo empatia animal.png';
import empatia1Img from '@/assets/empatia 1.png';
import empatia2Img from '@/assets/empatia 2.png';
import empatia3Img from '@/assets/empatia 3.png';
import animales1Audio from '@/assets/animales 1.m4a';
import animales2Audio from '@/assets/animales 2.m4a';
import animales3Audio from '@/assets/animales 3.m4a';

const slides = [empatia1Img, empatia2Img, empatia3Img];

const EmpathyIntro = () => {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isLastSlide = slideIndex === slides.length - 1;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const audioBySlide: Record<number, string> = {
      0: animales1Audio,
      1: animales2Audio,
      2: animales3Audio,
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
      className="min-h-screen w-full relative overflow-hidden"
      style={{
        backgroundImage: `url(${fondoEmpatiaAnimalImg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <audio ref={audioRef} preload="auto" style={{ display: 'none' }} />

      <div className="absolute inset-0 bg-black/45" />

      <button onClick={() => navigate('/map')} className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
        <ArrowLeft className="w-6 h-6" />
      </button>

      <img
        src={slides[slideIndex]}
        alt={`Lamina de empatia ${slideIndex + 1}`}
        className="absolute inset-0 z-10 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex justify-center gap-4 px-4 py-2 rounded-xl bg-transparent">
        {slideIndex > 0 ? (
          <button
            type="button"
            onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
            className="game-button-secondary text-base md:text-lg px-6 py-2"
          >
            Regresar
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => {
            if (isLastSlide) {
              navigate('/game/empatia/play');
              return;
            }
            setSlideIndex((i) => Math.min(slides.length - 1, i + 1));
          }}
          className="game-button text-base md:text-lg px-6 py-2"
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default EmpathyIntro;
