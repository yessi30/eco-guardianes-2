import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { STAR_DRAWING_REWARDS } from '@/lib/starDrawingRewards';

const PAGE_SIZE = 6;

const StarPrizes = () => {
  const navigate = useNavigate();
  const { state, requestDrawingReward } = useGame();
  const [pageIndex, setPageIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const totalPages = Math.max(1, Math.ceil(STAR_DRAWING_REWARDS.length / PAGE_SIZE));
  const visibleRewards = useMemo(
    () => STAR_DRAWING_REWARDS.slice(pageIndex * PAGE_SIZE, pageIndex * PAGE_SIZE + PAGE_SIZE),
    [pageIndex],
  );

  const handleRequest = (rewardId: string, cost: number, alreadyRequested: boolean) => {
    if (alreadyRequested) {
      setFeedback('Ya solicitaste este dibujo');
      return;
    }

    if (state.totalScore < cost) {
      setFeedback('No tienes suficientes estrellas para solicitar este dibujo');
      return;
    }

    const requested = requestDrawingReward(rewardId, cost, STAR_DRAWING_REWARDS.find((item) => item.id === rewardId)?.name);
    setFeedback(requested ? 'Solicitud enviada al profesor' : 'No se pudo solicitar el dibujo');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(200,60%,70%)] to-[hsl(120,50%,40%)] relative overflow-hidden">
      <div className="flex items-center justify-between p-4 relative z-10"
        style={{ background: 'hsl(var(--game-header))', borderBottom: '4px solid hsl(145,50%,25%)' }}>
        <button
          type="button"
          onClick={() => navigate('/prizes')}
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: 'hsl(var(--game-success))', color: 'white' }}
          aria-label="Volver a premios"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-foreground">Premios por Estrellas</h1>
        <div className="score-badge">⭐ {state.totalScore}</div>
      </div>

      <div className="p-6 relative z-10">
        <div className="rounded-2xl p-6" style={{ background: 'hsla(150,30%,85%,0.9)' }}>
          <p className="text-center text-base md:text-lg font-bold text-foreground mb-5">
            Aqui puedes ver los dibujos disponibles y solicitar al profesor el que quieras canjear con tus estrellas.
          </p>

          {feedback && (
            <div className="mb-4 rounded-xl px-4 py-3 text-center font-bold"
              style={{ background: 'rgba(255,255,255,0.92)', border: '2px solid hsl(145,45%,40%)', color: 'hsl(145,45%,25%)' }}>
              {feedback}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
            {visibleRewards.map((reward) => {
              const alreadyRequested = state.requestedDrawings.includes(reward.id);
              const canAfford = state.totalScore >= reward.cost;

              return (
                <div key={reward.id} className="w-full max-w-[260px] rounded-2xl bg-white/90 p-4 shadow-lg border-2 border-emerald-700">
                  <img
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-44 object-cover rounded-xl"
                    draggable={false}
                  />
                  <p className="mt-3 text-center text-sm md:text-base font-extrabold text-emerald-900">{reward.name}</p>
                  <p className="mt-1 text-center text-sm font-bold text-amber-700">Precio: ⭐ {reward.cost}</p>
                  <button
                    type="button"
                    onClick={() => handleRequest(reward.id, reward.cost, alreadyRequested)}
                    disabled={alreadyRequested || !canAfford}
                    className="mt-3 w-full rounded-lg px-4 py-2 text-sm md:text-base font-bold text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: alreadyRequested ? 'hsl(145,25%,55%)' : 'hsl(145,55%,45%)' }}
                  >
                    {alreadyRequested ? 'Solicitado' : 'Solicitar al profesor'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5 font-bold text-foreground">
            Pantalla {pageIndex + 1} de {totalPages}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 pb-8 relative z-10">
        {pageIndex > 0 && (
          <button onClick={() => setPageIndex((i) => i - 1)} className="game-button-secondary text-xl">
            REGRESAR
          </button>
        )}
        {pageIndex < totalPages - 1 ? (
          <button onClick={() => setPageIndex((i) => i + 1)} className="game-button text-xl">
            CONTINUAR
          </button>
        ) : (
          <button onClick={() => navigate('/prizes')} className="game-button text-xl">
            VOLVER A PREMIOS
          </button>
        )}
      </div>
    </div>
  );
};

export default StarPrizes;
