import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const slides = [
  {
    title: '❤️ Empatía Animal',
    text: 'En este mundo encontrarás animales que necesitan tu ayuda. Deberás escuchar lo que te dicen y elegir la respuesta más empática y responsable.',
  },
  {
    title: '¿Cómo jugar?',
    text: '1. Un animal te contará su situación.\n2. Tendrás 3 opciones de respuesta.\n3. La respuesta empática te dará ❤️ corazones.\n4. Las respuestas negativas te restarán vidas.',
  },
  {
    title: '¡A ayudar!',
    text: 'Tienes 3 vidas (💚). Si pierdes todas, el juego termina. ¡Gana todos los corazones posibles y demuestra tu empatía!',
  },
];

const EmpathyIntro = () => {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = slides[slideIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(340,50%,65%)] via-[hsl(320,40%,55%)] to-[hsl(280,35%,40%)] flex flex-col relative overflow-hidden">
      <button onClick={() => navigate('/map')} className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="modal-board text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6" style={{ color: 'hsl(340,50%,35%)' }}>
            {slide.title}
          </h2>
          <p className="text-base md:text-lg leading-relaxed whitespace-pre-line text-foreground mb-8 text-left">
            {slide.text}
          </p>

          <div className="flex justify-center gap-4 mt-4">
            {slideIndex > 0 && (
              <button onClick={() => setSlideIndex(i => i - 1)} className="game-button-secondary">
                REGRESAR
              </button>
            )}
            {slideIndex < slides.length - 1 ? (
              <button onClick={() => setSlideIndex(i => i + 1)} className="game-button">
                CONTINUAR
              </button>
            ) : (
              <button onClick={() => navigate('/game/empatia/play')} className="game-button">
                ¡JUGAR!
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpathyIntro;
