import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import loginBg from '@/assets/map-bg.png';
import { STAR_DRAWING_REWARDS } from '@/lib/starDrawingRewards';
import contenidoPdf from '@/assets/contenido pdf.pdf';

interface PrizePreview {
  name: string;
  image: string;
  unlocked: boolean;
}

const PRIZES_PER_PAGE = 6;

type StarHistoryResultFilter = 'all' | 'correct' | 'failed' | 'spent';
type StarHistoryGameFilter = 'all' | 'juego rio' | 'juego cultivo' | 'juego manualidades' | 'juego empatia animal';

const STAR_GAMES = [
  'juego rio',
  'juego cultivo',
  'juego manualidades',
  'juego empatia animal',
] as const;

const ProfessorDashboard = () => {
  const navigate = useNavigate();
  const { studentSessions, resetGame } = useGame();
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(studentSessions[0]?.name ?? null);
  const [prizePage, setPrizePage] = useState(0);
  const [showStarHistory, setShowStarHistory] = useState(false);
  const [showGameAttempts, setShowGameAttempts] = useState(false);
  const [starHistoryResultFilter, setStarHistoryResultFilter] = useState<StarHistoryResultFilter>('all');
  const [starHistoryGameFilter, setStarHistoryGameFilter] = useState<StarHistoryGameFilter>('all');

  const selectedStudent = useMemo(
    () => studentSessions.find((student) => student.name === selectedStudentName) ?? null,
    [studentSessions, selectedStudentName],
  );

  const prizes: PrizePreview[] = useMemo(() => {
    if (!selectedStudent) return [];

    const allWorldsCompleted = ['reciclaje', 'empatia', 'cultivo'].every((level) =>
      selectedStudent.completedLevels.includes(level),
    );

    return [
      {
        name: 'Guardianes del Río I',
        image: new URL('../assets/premio guardianes de rio 1.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('rio_prize_1') ||
          selectedStudent.completedLevels.includes('reciclaje'),
      },
      {
        name: 'Guardianes del Río II',
        image: new URL('../assets/premio guardianes de rio 2.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('rio_prize_2') ||
          selectedStudent.achievements.includes('perfect_recycler'),
      },
      {
        name: 'Guardianes del Río III',
        image: new URL('../assets/premio guardianes de rio 3.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('rio_prize_3') ||
          (selectedStudent.completedLevels.includes('reciclaje') &&
            selectedStudent.achievements.includes('perfect_recycler')),
      },
      {
        name: 'Empatía Animal I',
        image: new URL('../assets/premio empantia animal 1.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('empatia_prize_1') ||
          selectedStudent.completedLevels.includes('empatia'),
      },
      {
        name: 'Empatía Animal II',
        image: new URL('../assets/premio empantia animal 2.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('empatia_prize_2') ||
          selectedStudent.achievements.includes('perfect_empathy'),
      },
      {
        name: 'Empatía Animal III',
        image: new URL('../assets/premio empantia animal 3.png', import.meta.url).href,
        unlocked:
          selectedStudent.achievements.includes('empatia_prize_3') ||
          (selectedStudent.completedLevels.includes('empatia') &&
            selectedStudent.achievements.includes('perfect_empathy')),
      },
      {
        name: 'Siembra I',
        image: new URL('../assets/premio siembra 1.png', import.meta.url).href,
        unlocked: selectedStudent.completedLevels.includes('cultivo'),
      },
      {
        name: 'Siembra II',
        image: new URL('../assets/premio siembra 2.png', import.meta.url).href,
        unlocked: selectedStudent.achievements.includes('perfect_farmer'),
      },
      {
        name: 'Manualidades I',
        image: new URL('../assets/premio manualidades 1.png', import.meta.url).href,
        unlocked:
          selectedStudent.completedLevels.includes('reciclaje') &&
          selectedStudent.completedLevels.includes('empatia'),
      },
      {
        name: 'Manualidades II',
        image: new URL('../assets/premio manualidades 2.png', import.meta.url).href,
        unlocked:
          selectedStudent.completedLevels.includes('cultivo') &&
          selectedStudent.completedLevels.includes('empatia'),
      },
      {
        name: 'Manualidades III',
        image: new URL('../assets/premio manualidades 3.png', import.meta.url).href,
        unlocked: allWorldsCompleted,
      },
    ];
  }, [selectedStudent]);

  const totalPrizePages = Math.max(1, Math.ceil(prizes.length / PRIZES_PER_PAGE));
  const visiblePrizes = useMemo(
    () => prizes.slice(prizePage * PRIZES_PER_PAGE, prizePage * PRIZES_PER_PAGE + PRIZES_PER_PAGE),
    [prizes, prizePage],
  );

  useEffect(() => {
    setPrizePage(0);
  }, [selectedStudentName]);

  const handleLogout = () => {
    resetGame();
    navigate('/');
  };

  const selectedStudentQuery = selectedStudentName
    ? `?student=${encodeURIComponent(selectedStudentName)}`
    : '';
  const openContenidoPdf = () => {
    window.open(contenidoPdf, '_blank', 'noopener,noreferrer');
  };

  const filteredStarHistory = useMemo(() => {
    if (!selectedStudent) return [];

    return selectedStudent.starHistory.filter((entry) => {
      const normalizedSource = entry.source.trim().toLowerCase();
      const isGain = entry.amount > 0;
      const isLoss = entry.amount < 0;
      const matchesResult =
        starHistoryResultFilter === 'all' ||
        (starHistoryResultFilter === 'correct' && isGain) ||
        (starHistoryResultFilter === 'failed' && isLoss) ||
        (starHistoryResultFilter === 'spent' && normalizedSource.includes('premios por estrellas'));

      const matchesGame =
        starHistoryGameFilter === 'all' || normalizedSource === starHistoryGameFilter;

      return matchesResult && matchesGame;
    });
  }, [selectedStudent, starHistoryGameFilter, starHistoryResultFilter]);

  const gameAttemptSummary = useMemo(() => {
    if (!selectedStudent) return [];

    return STAR_GAMES.map((gameId) => {
      const gameEntries = selectedStudent.starHistory.filter((entry) => entry.source.trim().toLowerCase() === gameId);
      return {
        id: gameId,
        totalAttempts: gameEntries.length,
        correctAttempts: gameEntries.filter((entry) => entry.amount > 0).length,
        failedAttempts: gameEntries.filter((entry) => entry.amount < 0).length,
      };
    });
  }, [selectedStudent]);

  const exportStarHistoryPdf = () => {
    if (!selectedStudent) return;

    const printWindow = window.open('', '_blank', 'width=980,height=1200');
    if (!printWindow) return;

    const activeResultLabel =
      starHistoryResultFilter === 'all'
        ? 'Todos'
        : starHistoryResultFilter === 'correct'
          ? 'Intentos correctos'
          : starHistoryResultFilter === 'failed'
            ? 'Intentos fallidos'
            : 'Estrellas gastadas';

    const activeGameLabel =
      starHistoryGameFilter === 'all'
        ? 'Todos'
        : starHistoryGameFilter === 'juego rio'
          ? 'Juego río'
          : starHistoryGameFilter === 'juego cultivo'
            ? 'Juego cultivo'
            : starHistoryGameFilter === 'juego manualidades'
              ? 'Juego manualidades'
              : 'Juego empatia animal';

    const historyRows = filteredStarHistory
      .map((entry) => {
        const isGain = entry.amount >= 0;
        return `
          <tr>
            <td>${new Date(entry.timestamp).toLocaleString('es-CO')}</td>
            <td>${isGain ? 'Ganado' : 'Gastado'}</td>
            <td>${entry.source}</td>
            <td>${entry.detail}</td>
            <td style="text-align:right;color:${isGain ? '#166534' : '#b91c1c'};font-weight:700;">${isGain ? '+' : ''}${entry.amount}</td>
          </tr>
        `;
      })
      .join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Historial de estrellas - ${selectedStudent.name}</title>
          <style>
            @page { size: A4; margin: 12mm; }
            html, body { margin: 0; padding: 0; }
            body { font-family: Arial, sans-serif; color: #1f2937; }
            .page { padding: 0; }
            .header {
              border: 3px solid #14532d;
              border-radius: 18px;
              padding: 16px 18px;
              margin-bottom: 16px;
              background: #ecfdf5;
            }
            .header h1 { margin: 0 0 6px 0; font-size: 24px; color: #14532d; }
            .header p { margin: 4px 0; font-size: 13px; }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 12px;
            }
            th, td {
              border: 1px solid #cbd5e1;
              padding: 8px;
              vertical-align: top;
            }
            th {
              background: #14532d;
              color: white;
              text-align: left;
            }
            tbody tr:nth-child(even) { background: #f8fafc; }
            .empty {
              border: 2px dashed #86efac;
              border-radius: 16px;
              padding: 18px;
              text-align: center;
              color: #166534;
              font-weight: 700;
            }
            .footer {
              margin-top: 12px;
              font-size: 11px;
              color: #475569;
            }
            @media print {
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="page">
            <div class="header">
              <h1>Historial de estrellas</h1>
              <p><strong>Estudiante:</strong> ${selectedStudent.name}</p>
              <p><strong>Saldo actual:</strong> ⭐ ${selectedStudent.totalScore}</p>
              <p><strong>Filtro de resultado:</strong> ${activeResultLabel}</p>
              <p><strong>Filtro de juego:</strong> ${activeGameLabel}</p>
            </div>
            <div style="border:2px solid #86efac;border-radius:16px;padding:12px 14px;margin-bottom:14px;background:#f0fdf4;">
              <p style="margin:0 0 8px 0;font-weight:700;color:#14532d;">Intentos por juego</p>
              <table>
                <thead>
                  <tr>
                    <th>Juego</th>
                    <th style="text-align:right;">Intentos</th>
                    <th style="text-align:right;">Correctos</th>
                    <th style="text-align:right;">Fallidos</th>
                  </tr>
                </thead>
                <tbody>
                  ${gameAttemptSummary
                    .map(
                      (game) => `
                        <tr>
                          <td>${game.id}</td>
                          <td style="text-align:right;">${game.totalAttempts}</td>
                          <td style="text-align:right;color:#166534;font-weight:700;">${game.correctAttempts}</td>
                          <td style="text-align:right;color:#b91c1c;font-weight:700;">${game.failedAttempts}</td>
                        </tr>
                      `,
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
            ${historyRows ? `
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Juego / origen</th>
                    <th>Detalle</th>
                    <th style="text-align:right;">⭐</th>
                  </tr>
                </thead>
                <tbody>
                  ${historyRows}
                </tbody>
              </table>
            ` : `
              <div class="empty">No hay movimientos que coincidan con los filtros actuales.</div>
            `}
            <div class="footer">
              Exportado desde Eco Guardians.
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    window.setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden bg-cover bg-center p-4 md:p-8"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div className="max-w-6xl mx-auto bg-white/90 rounded-3xl shadow-2xl p-4 md:p-6 relative z-10">
        <div className="flex items-center justify-between mb-6 gap-3">
          <h1 className="text-2xl md:text-3xl font-extrabold" style={{ color: 'hsl(145,60%,25%)' }}>
            Panel del Profesor
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/professor/certificates${selectedStudentQuery}`)}
              className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all"
              style={{ background: 'hsl(145,55%,45%)', color: 'white' }}
            >
              Certificados
            </button>
            <button
              onClick={() => navigate(`/professor/stars${selectedStudentQuery}`)}
              className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all"
              style={{ background: 'hsl(45,90%,55%)', color: 'hsl(145,35%,25%)' }}
            >
              Estrellas
            </button>
            <button
              onClick={openContenidoPdf}
              className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all"
              style={{ background: 'hsl(201,80%,52%)', color: 'white' }}
            >
              Contenido
            </button>
            <button
              onClick={handleLogout}
              className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all hover:bg-black/20"
              style={{ background: 'rgba(0,0,0,0.08)', color: 'hsl(145,35%,25%)' }}
            >
              Salir
            </button>
          </div>
        </div>

        {studentSessions.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center" style={{ border: '2px dashed hsl(145,40%,55%)' }}>
            <p className="text-lg font-bold" style={{ color: 'hsl(145,40%,30%)' }}>
              Aun no hay estudiantes con sesion registrada.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="rounded-2xl bg-white p-4" style={{ border: '2px solid hsl(145,35%,70%)' }}>
              <h2 className="text-lg font-extrabold mb-3" style={{ color: 'hsl(145,50%,30%)' }}>
                Estudiantes
              </h2>
              <div className="flex flex-col gap-2 max-h-[60vh] overflow-auto pr-1">
                {studentSessions.map((student) => (
                  <button
                    key={student.name}
                    onClick={() => setSelectedStudentName(student.name)}
                    className="text-left rounded-xl px-3 py-2 font-semibold transition-all"
                    style={{
                      background:
                        selectedStudentName === student.name
                          ? 'hsl(145,55%,45%)'
                          : 'hsl(145,35%,92%)',
                      color: selectedStudentName === student.name ? 'white' : 'hsl(145,45%,25%)',
                    }}
                  >
                    {student.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 rounded-2xl bg-white p-4" style={{ border: '2px solid hsl(145,35%,70%)' }}>
              {selectedStudent ? (
                <>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h2 className="text-xl font-extrabold" style={{ color: 'hsl(145,50%,30%)' }}>
                      {selectedStudent.name}
                    </h2>
                    <button
                      onClick={() => {
                        setStarHistoryResultFilter('all');
                        setStarHistoryGameFilter('all');
                        setShowStarHistory(true);
                      }}
                      className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all"
                      style={{ background: 'hsl(45,90%,55%)', color: 'hsl(145,35%,25%)' }}
                    >
                      Historial de estrellas
                    </button>
                  </div>
                  <p className="text-base font-bold mb-4" style={{ color: 'hsl(0,0%,20%)' }}>
                    Estrellas obtenidas: ⭐ {selectedStudent.totalScore}
                  </p>

                  <button
                    onClick={() => setShowGameAttempts((current) => !current)}
                    className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all mb-3"
                    style={{ background: 'hsl(201,80%,52%)', color: 'white' }}
                  >
                    {showGameAttempts ? 'Ocultar intentos por juego' : 'Intentos por juego'}
                  </button>

                  {showGameAttempts && (
                    <div className="rounded-2xl p-4 mb-4" style={{ background: 'hsl(145,35%,94%)', border: '2px solid hsl(145,35%,70%)' }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {gameAttemptSummary.map((game) => (
                          <div key={game.id} className="rounded-xl bg-white p-3" style={{ border: '2px solid hsl(145,35%,75%)' }}>
                            <p className="font-extrabold mb-2" style={{ color: 'hsl(145,40%,22%)' }}>
                              {game.id}
                            </p>
                            <p className="text-sm font-semibold" style={{ color: 'hsl(0,0%,25%)' }}>
                              Intentos: <span className="font-extrabold">{game.totalAttempts}</span>
                            </p>
                            <p className="text-sm font-semibold" style={{ color: 'hsl(145,50%,30%)' }}>
                              Correctos: <span className="font-extrabold">{game.correctAttempts}</span>
                            </p>
                            <p className="text-sm font-semibold" style={{ color: 'hsl(8,70%,40%)' }}>
                              Fallidos: <span className="font-extrabold">{game.failedAttempts}</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <h3 className="text-base font-extrabold mb-2" style={{ color: 'hsl(145,45%,30%)' }}>
                    Premios
                  </h3>
                  <div className="grid grid-cols-3 gap-2 md:gap-3">
                    {visiblePrizes.map((prize) => (
                      <div key={prize.name} className="rounded-lg px-1 py-1">
                        <img
                          src={prize.image}
                          alt={prize.name}
                          className={`w-full h-24 md:h-32 object-contain transition-all duration-300 ${
                            prize.unlocked ? 'opacity-100 grayscale-0' : 'opacity-35 grayscale'
                          }`}
                          draggable={false}
                        />
                        <p
                          className="text-center mt-1 text-[11px] md:text-xs font-bold leading-tight"
                          style={{ color: prize.unlocked ? 'hsl(145,45%,25%)' : 'hsl(0,0%,45%)' }}
                        >
                          {prize.unlocked ? '✅' : '⬜'} {prize.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-3">
                    <button
                      onClick={() => setPrizePage((p) => Math.max(0, p - 1))}
                      className="game-button-secondary"
                      disabled={prizePage === 0}
                    >
                      ANTERIOR
                    </button>
                    <span className="text-sm font-bold" style={{ color: 'hsl(145,45%,30%)' }}>
                      {prizePage + 1}/{totalPrizePages}
                    </span>
                    <button
                      onClick={() => setPrizePage((p) => Math.min(totalPrizePages - 1, p + 1))}
                      className="game-button"
                      disabled={prizePage >= totalPrizePages - 1}
                    >
                      SIGUIENTE
                    </button>
                  </div>

                  <h3 className="text-base font-extrabold mt-6 mb-2" style={{ color: 'hsl(145,45%,30%)' }}>
                    Dibujos solicitados
                  </h3>
                  {selectedStudent.requestedDrawings?.length ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedStudent.requestedDrawings.map((drawingId) => {
                        const drawing = STAR_DRAWING_REWARDS.find((item) => item.id === drawingId);
                        if (!drawing) return null;

                        return (
                          <div key={drawing.id} className="rounded-xl bg-[hsl(145,35%,92%)] p-2">
                            <img
                              src={drawing.image}
                              alt={drawing.name}
                              className="w-full h-20 md:h-24 object-cover rounded-lg"
                              draggable={false}
                            />
                            <p className="text-center mt-1 text-[11px] md:text-xs font-bold" style={{ color: 'hsl(145,45%,25%)' }}>
                              ✅ {drawing.name}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-semibold" style={{ color: 'hsl(145,45%,30%)' }}>
                      Este estudiante aun no ha solicitado dibujos.
                    </p>
                  )}
                </>
              ) : (
                <p className="font-semibold" style={{ color: 'hsl(145,45%,30%)' }}>
                  Selecciona un estudiante para ver su progreso.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {showStarHistory && selectedStudent && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowStarHistory(false)} />
          <div
            className="relative z-10 w-full max-w-2xl rounded-3xl p-5 md:p-6"
            style={{
              background: 'linear-gradient(180deg, hsl(54,95%,72%) 0%, hsl(36,95%,58%) 100%)',
              border: '4px solid hsl(24,80%,36%)',
              boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
            }}
          >
            <div className="flex items-center justify-between mb-3 gap-3">
              <h3 className="text-xl md:text-2xl font-black" style={{ color: 'hsl(145,40%,20%)' }}>
                Historial de estrellas
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={exportStarHistoryPdf}
                  className="rounded-full px-3 py-1 text-xs md:text-sm font-bold"
                  style={{ background: 'hsl(145,55%,45%)', color: 'white' }}
                >
                  Exportar PDF
                </button>
                <button
                  onClick={() => setShowStarHistory(false)}
                  className="rounded-full px-3 py-1 text-xs md:text-sm font-bold"
                  style={{ background: 'hsl(0,0%,100%)', color: 'hsl(145,40%,24%)', border: '2px solid hsl(145,35%,45%)' }}
                >
                  Cerrar
                </button>
              </div>
            </div>

            <p className="font-bold mb-2" style={{ color: 'hsl(145,35%,24%)' }}>
              Estudiante: {selectedStudent.name}
            </p>
            <p className="font-bold mb-4" style={{ color: 'hsl(145,35%,24%)' }}>
              Saldo actual: ⭐ {selectedStudent.totalScore}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <label className="flex flex-col gap-1 text-sm font-bold" style={{ color: 'hsl(145,35%,24%)' }}>
                Filtrar por resultado
                <select
                  value={starHistoryResultFilter}
                  onChange={(event) => setStarHistoryResultFilter(event.target.value as StarHistoryResultFilter)}
                  className="rounded-xl px-3 py-2"
                  style={{ border: '2px solid hsl(145,35%,70%)', background: 'white' }}
                >
                  <option value="all">Todos</option>
                  <option value="correct">Intentos correctos</option>
                  <option value="failed">Intentos fallidos</option>
                  <option value="spent">Estrellas gastadas</option>
                </select>
              </label>

              <label className="flex flex-col gap-1 text-sm font-bold" style={{ color: 'hsl(145,35%,24%)' }}>
                Filtrar por juego
                <select
                  value={starHistoryGameFilter}
                  onChange={(event) => setStarHistoryGameFilter(event.target.value as StarHistoryGameFilter)}
                  className="rounded-xl px-3 py-2"
                  style={{ border: '2px solid hsl(145,35%,70%)', background: 'white' }}
                >
                  <option value="all">Todos</option>
                  <option value="juego rio">Juego río</option>
                  <option value="juego cultivo">Juego cultivo</option>
                  <option value="juego manualidades">Juego manualidades</option>
                  <option value="juego empatia animal">Juego empatia animal</option>
                </select>
              </label>
            </div>

            <div className="max-h-[55vh] overflow-auto rounded-2xl bg-white/90 p-3" style={{ border: '2px solid hsl(145,35%,70%)' }}>
              {filteredStarHistory.length ? (
                <div className="flex flex-col gap-2">
                  {filteredStarHistory.map((entry) => {
                    const isGain = entry.amount >= 0;
                    const movementLabel = isGain ? 'Ganado en:' : 'Gastado en:';
                    const isSpent = entry.source.toLowerCase().includes('premios por estrellas');
                    return (
                      <div
                        key={entry.id}
                        className="rounded-xl px-3 py-2"
                        style={{
                          background: isGain ? 'hsl(145,45%,92%)' : isSpent ? 'hsl(45,95%,92%)' : 'hsl(8,80%,93%)',
                          border: `2px solid ${isGain ? 'hsl(145,45%,70%)' : isSpent ? 'hsl(45,85%,74%)' : 'hsl(8,70%,75%)'}`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm md:text-base font-extrabold" style={{ color: 'hsl(145,40%,22%)' }}>
                            {movementLabel} {entry.source}
                          </p>
                          <p className="text-sm md:text-base font-black" style={{ color: isGain ? 'hsl(145,60%,30%)' : 'hsl(8,70%,42%)' }}>
                            {isGain ? '+' : ''}{entry.amount} ⭐
                          </p>
                        </div>
                        <p className="text-xs md:text-sm font-semibold" style={{ color: 'hsl(0,0%,30%)' }}>
                          {entry.detail}
                        </p>
                        <p className="text-[11px] md:text-xs font-semibold mt-1" style={{ color: 'hsl(0,0%,40%)' }}>
                          {new Date(entry.timestamp).toLocaleString('es-CO')}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm md:text-base font-bold" style={{ color: 'hsl(145,40%,28%)' }}>
                  Aun no hay movimientos de estrellas registrados para este estudiante.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessorDashboard;
