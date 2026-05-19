import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const slides = [
  {
    title: '🌱 ¡Bienvenido al Mundo Cultivo!',
    text: 'En este mundo aprenderás a cultivar plantas paso a paso. Cada herramienta tiene su momento: si te saltas un paso, ¡la planta no crecerá bien!',
  },
  {
    title: '¿Cómo jugar?',
    text: 'Debes usar las herramientas en el orden correcto:\n\n1. 🪥 Rastrillo — Preparar la tierra\n2. 🪏 Pala — Cavar el hoyo\n3. 🌰 Semillas — Plantar\n4. 🚿 Regadera — Regar\n5. 🧪 Fertilizante — Nutrir\n6. ✋ Mano — Cosechar',
  },
  {
    title: '¡Cuidado!',
    text: 'Si seleccionas una herramienta fuera de orden, perderás puntos y el progreso de tu planta se verá afectado. ¡Sigue la secuencia correcta para obtener la mejor cosecha!',
  },
];

const CultivationIntro = () => {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = slides[slideIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(80,50%,60%)] via-[hsl(100,40%,50%)] to-[hsl(30,50%,40%)] flex flex-col relative overflow-hidden">
      <button onClick={() => navigate('/map')} className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="modal-board text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6" style={{ color: 'hsl(100,50%,30%)' }}>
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
              <button onClick={() => navigate('/game/cultivo/play')} className="game-button">
                ¡JUGAR!
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CultivationIntro;
