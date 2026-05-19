import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import loginBg from '@/assets/map-bg.png';

interface PrizePreview {
  name: string;
  image: string;
  unlocked: boolean;
}

const PRIZES_PER_PAGE = 6;

const ProfessorDashboard = () => {
  const navigate = useNavigate();
  const { studentSessions, resetGame } = useGame();
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(studentSessions[0]?.name ?? null);
  const [prizePage, setPrizePage] = useState(0);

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
        unlocked: selectedStudent.completedLevels.includes('empatia'),
      },
      {
        name: 'Empatía Animal II',
        image: new URL('../assets/premio empantia animal 2.png', import.meta.url).href,
        unlocked: selectedStudent.achievements.includes('perfect_empathy'),
      },
      {
        name: 'Empatía Animal III',
        image: new URL('../assets/premio empantia animal 3.png', import.meta.url).href,
        unlocked:
          selectedStudent.completedLevels.includes('empatia') &&
          selectedStudent.achievements.includes('perfect_empathy'),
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
          <button
            onClick={handleLogout}
            className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all hover:bg-black/20"
            style={{ background: 'rgba(0,0,0,0.08)', color: 'hsl(145,35%,25%)' }}
          >
            Salir
          </button>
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
                  <h2 className="text-xl font-extrabold mb-2" style={{ color: 'hsl(145,50%,30%)' }}>
                    {selectedStudent.name}
                  </h2>
                  <p className="text-base font-bold mb-4" style={{ color: 'hsl(0,0%,20%)' }}>
                    Estrellas obtenidas: ⭐ {selectedStudent.totalScore}
                  </p>

                  <h3 className="text-base font-extrabold mb-2" style={{ color: 'hsl(145,45%,30%)' }}>
                    Premios
                  </h3>
                  <div className="grid grid-cols-3 gap-2 md:gap-3">
                    {visiblePrizes.map((prize) => (
                      <div key={prize.name} className="rounded-lg px-1 py-1">
                        <img
                          src={prize.image}
                          alt={prize.name}
                          className={`w-full h-20 md:h-24 object-contain transition-all duration-300 ${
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
    </div>
  );
};

export default ProfessorDashboard;
