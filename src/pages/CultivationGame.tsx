import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { ArrowLeft, Check, X } from 'lucide-react';

interface Tool {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

const tools: Tool[] = [
  { id: 'rastrillo', name: 'Rastrillo', emoji: '🪥', description: 'Preparar la tierra' },
  { id: 'pala', name: 'Pala', emoji: '🪏', description: 'Cavar el hoyo' },
  { id: 'semillas', name: 'Semillas', emoji: '🌰', description: 'Plantar semillas' },
  { id: 'regadera', name: 'Regadera', emoji: '🚿', description: 'Regar la planta' },
  { id: 'fertilizante', name: 'Fertilizante', emoji: '🧪', description: 'Nutrir la tierra' },
  { id: 'mano', name: 'Mano', emoji: '✋', description: 'Cosechar' },
];

const plantStages = ['🟤', '🕳️', '🌰', '🌱', '🪴', '🌻'];

const POINTS_CORRECT = 150;
const POINTS_WRONG = -100;

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

const CultivationGame = () => {
  const navigate = useNavigate();
  const { addScore, completeLevel, addAchievement } = useGame();
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [shuffledTools] = useState(() => shuffle(tools));

  const handleToolSelect = useCallback((toolId: string) => {
    if (feedback || gameOver) return;

    const expectedTool = tools[currentStep];
    const isCorrect = expectedTool.id === toolId;

    if (isCorrect) {
      setScore(s => s + POINTS_CORRECT);
      setFeedback('correct');
      setFeedbackText(`¡Correcto! ${expectedTool.emoji} ${expectedTool.description}`);

      setTimeout(() => {
        setFeedback(null);
        if (currentStep + 1 >= tools.length) {
          const finalScore = score + POINTS_CORRECT;
          addScore(finalScore);
          if (mistakes === 0) addAchievement('perfect_farmer');
          completeLevel('cultivo');
          setGameOver(true);
        } else {
          setCurrentStep(s => s + 1);
        }
      }, 1000);
    } else {
      setScore(s => s + POINTS_WRONG);
      setMistakes(m => m + 1);
      setFeedback('wrong');
      const selectedTool = tools.find(t => t.id === toolId);
      setFeedbackText(`¡No! Necesitas ${expectedTool.emoji} ${expectedTool.name}, no ${selectedTool?.emoji}`);

      setTimeout(() => {
        setFeedback(null);
      }, 1200);
    }
  }, [currentStep, feedback, gameOver, score, mistakes, addScore, completeLevel, addAchievement]);

  if (gameOver) {
    const perfect = mistakes === 0;
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[hsl(80,50%,60%)] to-[hsl(120,50%,40%)]">
        <div className="modal-board text-center">
          <h2 className="text-3xl font-extrabold mb-2" style={{ color: 'hsl(100,50%,30%)' }}>
            🌻 ¡Cosecha Completa!
          </h2>
          <div className="text-6xl my-4">{perfect ? '🏆' : mistakes <= 2 ? '⭐' : '💪'}</div>
          <p className="text-xl font-bold mb-2">Errores: {mistakes}</p>
          <p className="text-2xl font-extrabold mb-6">
            Puntuación: <span style={{ color: score >= 0 ? 'hsl(var(--game-success))' : 'hsl(var(--game-error))' }}>{score}</span>
          </p>
          {perfect && (
            <p className="text-lg font-bold mb-4" style={{ color: 'hsl(var(--game-gold))' }}>
              🏅 ¡Logro desbloqueado: Agricultor Perfecto!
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
    <div className="min-h-screen bg-gradient-to-b from-[hsl(80,50%,60%)] via-[hsl(100,40%,50%)] to-[hsl(30,50%,40%)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3 relative z-10">
        <button onClick={() => navigate('/map')} className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'hsl(var(--game-success))', color: 'white' }}>
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl md:text-2xl font-extrabold" style={{ color: 'white', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
          Mundo Cultivo
        </h1>
        <div className="score-badge text-base">⭐ {score}</div>
      </div>

      {/* Progress */}
      <div className="px-4 mb-2">
        <div className="flex items-center justify-between text-sm font-bold mb-1" style={{ color: 'white' }}>
          <span>Paso {currentStep + 1} de {tools.length}</span>
          <span>Errores: {mistakes}</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.3)' }}>
          <div className="h-full rounded-full transition-all duration-500" style={{
            width: `${(currentStep / tools.length) * 100}%`,
            background: 'linear-gradient(90deg, hsl(var(--game-success)), hsl(80,70%,50%))',
          }} />
        </div>
      </div>

      {/* Feedback overlay */}
      {feedback && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className={`text-center animate-bounce px-8 py-4 rounded-2xl ${feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'} text-white`}
            style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}>
            <div className="flex items-center gap-2 text-xl font-extrabold">
              {feedback === 'correct' ? <Check className="w-7 h-7" /> : <X className="w-7 h-7" />}
              {feedbackText}
            </div>
          </div>
        </div>
      )}

      {/* Plant visualization */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <div className="text-8xl transition-all duration-700">{plantStages[currentStep]}</div>
        <p className="text-lg font-bold" style={{ color: 'white', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
          Siguiente: {tools[currentStep].description}
        </p>

        {/* Step indicators */}
        <div className="flex gap-2 mt-2">
          {tools.map((t, i) => (
            <div key={t.id} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${i < currentStep ? 'scale-100' : i === currentStep ? 'scale-125 ring-2 ring-white' : 'opacity-40'}`}
              style={{ background: i < currentStep ? 'hsl(var(--game-success))' : i === currentStep ? 'hsl(var(--game-gold))' : 'rgba(255,255,255,0.3)' }}>
              {i < currentStep ? '✓' : t.emoji}
            </div>
          ))}
        </div>
      </div>

      {/* Tools grid */}
      <div className="px-4 pb-6">
        <p className="text-center text-sm font-bold mb-3" style={{ color: 'white' }}>Selecciona la herramienta correcta:</p>
        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          {shuffledTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleToolSelect(tool.id)}
              disabled={!!feedback}
              className="flex flex-col items-center gap-1 p-4 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-60"
              style={{ background: 'rgba(255,255,255,0.9)', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}
            >
              <span className="text-4xl">{tool.emoji}</span>
              <span className="text-xs font-bold text-foreground">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CultivationGame;
