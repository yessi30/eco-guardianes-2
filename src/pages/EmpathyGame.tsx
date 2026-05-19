import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { ArrowLeft, Heart } from 'lucide-react';

interface DialogOption {
  text: string;
  type: 'empathetic' | 'neutral' | 'negative';
  points: number;
  response: string;
}

interface Scenario {
  animal: string;
  emoji: string;
  dialogue: string;
  options: DialogOption[];
}

const scenarios: Scenario[] = [
  {
    animal: 'Perro callejero',
    emoji: '🐕',
    dialogue: 'Tengo mucha hambre y frío... Llevo días sin un hogar. ¿Puedes ayudarme?',
    options: [
      { text: 'Te llevo a un refugio donde te cuidarán', type: 'empathetic', points: 2, response: '¡Gracias! En el refugio tendré comida y un lugar caliente. 🏠' },
      { text: 'Te doy un poco de comida', type: 'neutral', points: 1, response: 'Gracias por la comida, pero sigo sin hogar... 🍖' },
      { text: 'No es mi problema', type: 'negative', points: -1, response: 'Qué triste... Todos merecemos compasión. 😢' },
    ],
  },
  {
    animal: 'Tortuga marina',
    emoji: '🐢',
    dialogue: 'Hay mucho plástico en el mar. Casi me ahogo con una bolsa que confundí con una medusa...',
    options: [
      { text: 'Organizo una limpieza de playa con mis amigos', type: 'empathetic', points: 2, response: '¡Increíble! Si todos ayudan, el mar estará más limpio. 🌊' },
      { text: 'Prometo no tirar basura al mar', type: 'neutral', points: 1, response: 'Es un buen inicio, pero hay que hacer más. 🤔' },
      { text: 'El mar es muy grande, no pasa nada', type: 'negative', points: -1, response: 'Cada pedazo de plástico cuenta... Mis amigos están enfermando. 😢' },
    ],
  },
  {
    animal: 'Abeja',
    emoji: '🐝',
    dialogue: 'Cada vez hay menos flores en los jardines. Sin flores, no puedo hacer miel ni polinizar las plantas...',
    options: [
      { text: 'Plantaré flores silvestres en mi jardín', type: 'empathetic', points: 2, response: '¡Zumm! ¡Eso es maravilloso! Más flores = más vida. 🌸' },
      { text: 'No sabía que las abejas eran importantes', type: 'neutral', points: 1, response: 'Sin abejas, muchas frutas y verduras desaparecerían. 🍎' },
      { text: 'Las abejas pican, mejor que se vayan', type: 'negative', points: -1, response: 'Solo picamos si nos sentimos amenazadas... Sin nosotras, no habría comida. 😟' },
    ],
  },
  {
    animal: 'Colibrí',
    emoji: '🐦',
    dialogue: 'Los árboles donde hago mi nido están desapareciendo. Necesito un lugar seguro para mi familia.',
    options: [
      { text: 'Ayudo a plantar árboles nativos', type: 'empathetic', points: 2, response: '¡Qué alegría! Nuevos árboles significan nuevos hogares. 🌳' },
      { text: 'Pongo una casita de pájaros', type: 'neutral', points: 1, response: 'Gracias, pero los árboles dan más que solo hogares... dan oxígeno. 🏡' },
      { text: 'Hay muchos árboles, no te preocupes', type: 'negative', points: -1, response: 'Cada día hay menos... Si no actuamos ahora, será muy tarde. 😢' },
    ],
  },
  {
    animal: 'Rana',
    emoji: '🐸',
    dialogue: 'El agua de mi laguna está sucia y mis amigos están enfermando. ¿Qué podemos hacer?',
    options: [
      { text: 'Investigo quién contamina y lo reporto', type: 'empathetic', points: 2, response: '¡Croac! ¡Eres valiente! Reportar ayuda a detener la contaminación. 💧' },
      { text: 'Dejo de usar productos químicos', type: 'neutral', points: 1, response: 'Eso ayuda un poco, pero necesitamos limpiar el agua también. 🧴' },
      { text: 'Es solo una laguna pequeña', type: 'negative', points: -1, response: 'Toda agua importa... Es nuestro hogar y la fuente de vida. 😢' },
    ],
  },
];

const MAX_LIVES = 3;

const EmpathyGame = () => {
  const navigate = useNavigate();
  const { addScore, completeLevel, addAchievement } = useGame();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [feedback, setFeedback] = useState<{ type: string; text: string } | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const scenario = scenarios[currentIndex];

  const handleChoice = useCallback((option: DialogOption, index: number) => {
    if (feedback || gameOver) return;
    setSelectedOption(index);

    const newHearts = option.type === 'empathetic' ? hearts + option.points : hearts;
    const newLives = option.type === 'negative' ? lives - 1 : lives;

    setHearts(newHearts);
    setLives(newLives);
    setFeedback({ type: option.type, text: option.response });

    setTimeout(() => {
      setFeedback(null);
      setSelectedOption(null);

      if (newLives <= 0) {
        addScore(newHearts * 100);
        completeLevel('empatia');
        setGameOver(true);
        return;
      }

      if (currentIndex + 1 >= scenarios.length) {
        addScore(newHearts * 100);
        if (newLives === MAX_LIVES) addAchievement('perfect_empathy');
        completeLevel('empatia');
        setGameOver(true);
      } else {
        setCurrentIndex(i => i + 1);
      }
    }, 2500);
  }, [feedback, gameOver, hearts, lives, currentIndex, addScore, completeLevel, addAchievement]);

  if (gameOver) {
    const perfect = lives === MAX_LIVES;
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[hsl(340,50%,65%)] to-[hsl(280,35%,40%)]">
        <div className="modal-board text-center">
          <h2 className="text-3xl font-extrabold mb-2" style={{ color: 'hsl(340,50%,35%)' }}>
            {lives > 0 ? '❤️ ¡Nivel Completado!' : '💔 Fin del Juego'}
          </h2>
          <div className="text-6xl my-4">{perfect ? '🏆' : lives > 0 ? '⭐' : '😢'}</div>
          <p className="text-xl font-bold mb-2">Corazones: {hearts} ❤️</p>
          <p className="text-lg mb-2">Vidas restantes: {'💚'.repeat(lives)}{'🖤'.repeat(MAX_LIVES - lives)}</p>
          <p className="text-2xl font-extrabold mb-6">
            Puntuación: <span style={{ color: hearts * 100 >= 0 ? 'hsl(var(--game-success))' : 'hsl(var(--game-error))' }}>{hearts * 100}</span>
          </p>
          {perfect && (
            <p className="text-lg font-bold mb-4" style={{ color: 'hsl(var(--game-gold))' }}>
              🏅 ¡Logro desbloqueado: Corazón de Oro!
            </p>
          )}
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/map')} className="game-button-secondary">MAPA</button>
            <button onClick={() => navigate('/prizes')} className="game-button">PREMIOS</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(340,50%,65%)] via-[hsl(320,40%,55%)] to-[hsl(280,35%,40%)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3 relative z-10">
        <button onClick={() => navigate('/map')} className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-extrabold" style={{ color: 'white', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
          Empatía Animal
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-lg">{'💚'.repeat(lives)}{'🖤'.repeat(MAX_LIVES - lives)}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 mb-2">
        <div className="flex items-center justify-between text-sm font-bold mb-1" style={{ color: 'white' }}>
          <span>{currentIndex + 1}/{scenarios.length}</span>
          <span>{hearts} ❤️</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.3)' }}>
          <div className="h-full rounded-full transition-all duration-500" style={{
            width: `${(currentIndex / scenarios.length) * 100}%`,
            background: 'linear-gradient(90deg, hsl(340,60%,55%), hsl(300,50%,50%))',
          }} />
        </div>
      </div>

      {/* Animal & dialogue */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4">
        <div className="text-8xl animate-bounce">{scenario.emoji}</div>
        <h3 className="text-xl font-bold" style={{ color: 'white', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
          {scenario.animal}
        </h3>

        {/* Dialogue bubble */}
        <div className="relative rounded-2xl p-5 max-w-md w-full" style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}>
          <p className="text-base font-medium text-foreground leading-relaxed">"{scenario.dialogue}"</p>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rotate-45" style={{ background: 'rgba(255,255,255,0.95)' }} />
        </div>

        {/* Response feedback */}
        {feedback && (
          <div className={`rounded-xl p-4 max-w-md w-full text-center font-bold ${feedback.type === 'empathetic' ? 'bg-green-100 text-green-800' : feedback.type === 'neutral' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
            {feedback.text}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="px-4 pb-6 flex flex-col gap-3 max-w-md mx-auto w-full">
        {scenario.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleChoice(option, i)}
            disabled={!!feedback}
            className={`p-4 rounded-xl text-left font-medium transition-all duration-200 ${selectedOption === i
              ? option.type === 'empathetic' ? 'ring-4 ring-green-400' : option.type === 'neutral' ? 'ring-4 ring-yellow-400' : 'ring-4 ring-red-400'
              : 'hover:scale-[1.02]'
            } ${feedback ? 'opacity-60' : ''}`}
            style={{ background: 'rgba(255,255,255,0.9)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
          >
            <span className="text-foreground">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmpathyGame;
