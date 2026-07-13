import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { ArrowLeft } from 'lucide-react';
import contenidoPdf from '@/assets/contenido pdf.pdf';

interface PrizeCard {
  image: string;
  name: string;
  unlocked: (params: {
    completedLevels: string[];
    achievements: string[];
    allWorldsCompleted: boolean;
  }) => boolean;
}

const prizeCards: PrizeCard[] = [
  {
    image: new URL('../assets/premio guardianes de rio 1.png', import.meta.url).href,
    name: 'Guardianes del Río I',
    unlocked: ({ completedLevels, achievements }) => achievements.includes('rio_prize_1') || completedLevels.includes('reciclaje'),
  },
  {
    image: new URL('../assets/premio guardianes de rio 2.png', import.meta.url).href,
    name: 'Guardianes del Río II',
    unlocked: ({ achievements }) => achievements.includes('rio_prize_2') || achievements.includes('perfect_recycler'),
  },
  {
    image: new URL('../assets/premio guardianes de rio 3.png', import.meta.url).href,
    name: 'Guardianes del Río III',
    unlocked: ({ completedLevels, achievements }) => achievements.includes('rio_prize_3') || (completedLevels.includes('reciclaje') && achievements.includes('perfect_recycler')),
  },
  {
    image: new URL('../assets/premio empantia animal 1.png', import.meta.url).href,
    name: 'Empatía Animal I',
    unlocked: ({ completedLevels, achievements }) => achievements.includes('empatia_prize_1') || completedLevels.includes('empatia'),
  },
  {
    image: new URL('../assets/premio empantia animal 2.png', import.meta.url).href,
    name: 'Empatía Animal II',
    unlocked: ({ achievements }) => achievements.includes('empatia_prize_2') || achievements.includes('perfect_empathy'),
  },
  {
    image: new URL('../assets/premio empantia animal 3.png', import.meta.url).href,
    name: 'Empatía Animal III',
    unlocked: ({ completedLevels, achievements }) => achievements.includes('empatia_prize_3') || (completedLevels.includes('empatia') && achievements.includes('perfect_empathy')),
  },
  {
    image: new URL('../assets/premio siembra 1.png', import.meta.url).href,
    name: 'Siembra I',
    unlocked: ({ completedLevels }) => completedLevels.includes('cultivo'),
  },
  {
    image: new URL('../assets/premio siembra 2.png', import.meta.url).href,
    name: 'Siembra II',
    unlocked: ({ achievements }) => achievements.includes('perfect_farmer'),
  },
  {
    image: new URL('../assets/premio manualidades 1.png', import.meta.url).href,
    name: 'Manualidades I',
    unlocked: ({ completedLevels }) => completedLevels.includes('manualidades'),
  },
  {
    image: new URL('../assets/premio manualidades 2.png', import.meta.url).href,
    name: 'Manualidades II',
    unlocked: ({ achievements }) => achievements.includes('perfect_manualidades'),
  },
  {
    image: new URL('../assets/premio manualidades 3.png', import.meta.url).href,
    name: 'Manualidades III',
    unlocked: ({ completedLevels, achievements }) => completedLevels.includes('manualidades') && achievements.includes('perfect_manualidades'),
  },
];

const FIRST_PAGE_COUNT = 6;

const Prizes = () => {
  const navigate = useNavigate();
  const { state } = useGame();
  const [pageIndex, setPageIndex] = useState(0);
  const openContenidoPdf = () => {
    window.open(contenidoPdf, '_blank', 'noopener,noreferrer');
  };
  const allWorldsCompleted = ['reciclaje', 'empatia', 'cultivo'].every(level => state.completedLevels.includes(level));

  const pages = [
    prizeCards.slice(0, FIRST_PAGE_COUNT),
    prizeCards.slice(FIRST_PAGE_COUNT),
  ];

  const visiblePrizes = pages[pageIndex];
  const isLastPage = pageIndex === pages.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(200,60%,70%)] to-[hsl(120,50%,40%)] relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 relative z-10"
        style={{ background: 'hsl(var(--game-header))', borderBottom: '4px solid hsl(145,50%,25%)' }}>
        <button
          type="button"
          onClick={() => navigate('/prizes/estrellas')}
          className="score-badge"
          aria-label="Ir a premios por estrellas"
        >
          ⭐ {state.totalScore}
        </button>
        <h1 className="text-3xl font-extrabold text-primary-foreground">Premios</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openContenidoPdf}
            className="rounded-full px-3 py-1.5 text-xs md:text-sm font-extrabold"
            style={{ background: 'hsl(45,90%,55%)', color: 'hsl(145,35%,22%)' }}
          >
            Contenido
          </button>
          <button
            type="button"
            onClick={() => navigate('/map')}
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: 'hsl(var(--game-success))', color: 'white' }}
            aria-label="Volver al mapa"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Achievements grid */}
      <div className="p-6 relative z-10">
        <div className="rounded-2xl p-6" style={{ background: 'hsla(150,30%,85%,0.9)' }}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
            {visiblePrizes.map((prize, index) => {
              const unlocked = prize.unlocked({
                completedLevels: state.completedLevels,
                achievements: state.achievements,
                allWorldsCompleted,
              });

              return (
              <div key={prize.image} className="w-full max-w-[280px]">
                <img
                  src={prize.image}
                  alt={`Premio ${pageIndex * FIRST_PAGE_COUNT + index + 1}`}
                  className={`w-full h-auto object-contain transition-all duration-300 ${unlocked ? 'opacity-100 grayscale-0' : 'opacity-35 grayscale'}`}
                  draggable={false}
                />
                <p className={`text-center mt-2 text-xs font-bold ${unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {prize.name}
                </p>
              </div>
            );})}
          </div>
          <div className="text-center mt-4 font-bold text-foreground">
            Pantalla {pageIndex + 1} de {pages.length}
          </div>
        </div>
      </div>

      {/* Continue button */}
      <div className="flex justify-center gap-4 pb-8 relative z-10">
        {pageIndex > 0 && (
          <button onClick={() => setPageIndex(i => i - 1)} className="game-button-secondary text-xl">
            REGRESAR
          </button>
        )}
        {!isLastPage ? (
          <button onClick={() => setPageIndex(i => i + 1)} className="game-button text-xl">
            CONTINUAR
          </button>
        ) : (
          <button onClick={() => navigate('/map')} className="game-button text-xl">
            IR AL MAPA
          </button>
        )}
      </div>
    </div>
  );
};

export default Prizes;
