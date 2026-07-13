import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import loginBg from '@/assets/map-bg.png';
import { STAR_DRAWING_REWARDS } from '@/lib/starDrawingRewards';

const DRAWINGS_PER_PAGE = 6;

const ProfessorStarExchange = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { studentSessions } = useGame();

  const initialStudentName = searchParams.get('student');
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(
    initialStudentName && studentSessions.some((student) => student.name === initialStudentName)
      ? initialStudentName
      : studentSessions[0]?.name ?? null,
  );
  const [currentPage, setCurrentPage] = useState(0);

  const selectedStudent = useMemo(
    () => studentSessions.find((student) => student.name === selectedStudentName) ?? null,
    [studentSessions, selectedStudentName],
  );

  const requestedIds = selectedStudent?.requestedDrawings ?? [];
  const requestedSet = useMemo(() => new Set(requestedIds), [requestedIds]);

  const totalPages = Math.max(1, Math.ceil(STAR_DRAWING_REWARDS.length / DRAWINGS_PER_PAGE));
  const clampedPage = Math.min(currentPage, totalPages - 1);

  const visibleRewards = useMemo(() => {
    const start = clampedPage * DRAWINGS_PER_PAGE;
    return STAR_DRAWING_REWARDS.slice(start, start + DRAWINGS_PER_PAGE);
  }, [clampedPage]);

  const openPrintableDocument = (title: string, contentHtml: string) => {
    const printWindow = window.open('', '_blank', 'width=900,height=1200');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            @page { size: auto; margin: 10mm; }
            html, body { margin: 0; padding: 0; }
            body { font-family: Arial, sans-serif; color: #1f2937; }
            .sheet {
              box-sizing: border-box;
              min-height: calc(100vh - 20mm);
              padding: 4mm;
              text-align: center;
              page-break-inside: avoid;
              break-inside: avoid;
            }
            .sheet h1 { margin: 0 0 8px 0; font-size: 26px; line-height: 1.15; color: #14532d; }
            .sheet p { margin: 0 0 10px 0; font-size: 15px; line-height: 1.2; }
            .sheet img {
              display: block;
              width: 100%;
              max-width: 100%;
              max-height: calc(100vh - 95px);
              object-fit: contain;
              margin: 0 auto;
            }
            @media print {
              @page { size: auto; margin: 8mm; }
              .sheet {
                min-height: auto;
                padding: 0;
              }
              .sheet h1 { font-size: 22px; margin-bottom: 6px; }
              .sheet p { font-size: 13px; margin-bottom: 8px; }
              .sheet img { max-height: calc(100vh - 80px); }
            }
          </style>
        </head>
        <body>${contentHtml}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    window.setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const handlePrintDrawing = (drawingId: string) => {
    if (!selectedStudent || !requestedSet.has(drawingId)) return;

    const drawing = STAR_DRAWING_REWARDS.find((item) => item.id === drawingId);
    if (!drawing) return;

    openPrintableDocument(
      `Dibujo para colorear - ${drawing.name}`,
      `<div class="sheet"><h1>${drawing.name}</h1><p>Para: ${selectedStudent.name}</p><img src="${drawing.image}" alt="${drawing.name}" /></div>`,
    );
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
            Estrellas y dibujos
          </h1>
          <button
            onClick={() => navigate('/professor')}
            className="rounded-full px-3 py-1.5 text-xs md:text-sm font-semibold transition-all hover:bg-black/20"
            style={{ background: 'rgba(0,0,0,0.08)', color: 'hsl(145,35%,25%)' }}
          >
            Volver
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
                    onClick={() => {
                      setSelectedStudentName(student.name);
                      setCurrentPage(0);
                    }}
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
                  <p className="text-base font-bold" style={{ color: 'hsl(0,0%,20%)' }}>
                    Estrellas actuales del estudiante: ⭐ {selectedStudent.totalScore}
                  </p>
                  <p className="text-sm font-bold mt-1 mb-4" style={{ color: 'hsl(145,40%,25%)' }}>
                    Solicitudes de dibujo: {requestedIds.length}
                  </p>
                  <div className="rounded-xl p-3 mb-4" style={{ background: 'hsl(145,35%,92%)' }}>
                    <p className="text-sm font-semibold" style={{ color: 'hsl(145,45%,25%)' }}>
                      Las estrellas se descuentan automaticamente cuando el estudiante pulsa "Solicitar al profesor".
                      En este panel solo se visualizan solicitudes e impresion.
                    </p>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold" style={{ color: 'hsl(145,40%,25%)' }}>
                      Pagina {clampedPage + 1} de {totalPages}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                        disabled={clampedPage === 0}
                        className="rounded-lg px-2 py-1 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ backgroundColor: 'hsl(145,35%,90%)', color: 'hsl(145,45%,25%)' }}
                      >
                        Anterior
                      </button>
                      <button
                        onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
                        disabled={clampedPage >= totalPages - 1}
                        className="rounded-lg px-2 py-1 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ backgroundColor: 'hsl(145,55%,45%)', color: 'white' }}
                      >
                        Siguiente
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {visibleRewards.map((reward) => {
                      const requested = requestedSet.has(reward.id);
                      return (
                        <div key={reward.id} className="rounded-xl p-3" style={{ border: '2px solid hsl(145,35%,75%)' }}>
                          <p className="font-bold" style={{ color: 'hsl(145,40%,25%)' }}>
                            {reward.name}
                          </p>
                          <p className="text-sm mb-2" style={{ color: 'hsl(0,0%,25%)' }}>
                            Costo: ⭐ {reward.cost}
                          </p>
                          <img
                            src={reward.image}
                            alt={reward.name}
                            className={`w-full h-40 object-contain mb-2 ${requested ? 'opacity-100' : 'opacity-40 grayscale'}`}
                            draggable={false}
                          />
                          <div className="flex gap-2">
                            <div
                              className="w-full rounded-lg px-2 py-1 text-xs font-semibold text-center"
                              style={{
                                backgroundColor: requested ? 'hsl(145,55%,45%)' : 'hsl(145,35%,90%)',
                                color: requested ? 'white' : 'hsl(145,45%,25%)',
                              }}
                            >
                              {requested ? 'Solicitado' : 'No solicitado'}
                            </div>
                            <button
                              className="w-full rounded-lg px-2 py-1 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              style={{ backgroundColor: 'hsl(145,55%,45%)', color: 'white' }}
                              disabled={!requested}
                              onClick={() => handlePrintDrawing(reward.id)}
                            >
                              Imprimir
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <p className="font-semibold" style={{ color: 'hsl(145,45%,30%)' }}>
                  Selecciona un estudiante para revisar solicitudes.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessorStarExchange;
