import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import loginBg from '@/assets/map-bg.png';
import { STAR_DRAWING_REWARDS } from '@/lib/starDrawingRewards';

interface CertificatePreview {
  id: 'rio' | 'manualidades' | 'siembra' | 'empatia';
  name: string;
  image: string;
  unlocked: boolean;
}

const ProfessorCertificates = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { studentSessions } = useGame();

  const initialStudentName = searchParams.get('student');
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(
    initialStudentName && studentSessions.some((student) => student.name === initialStudentName)
      ? initialStudentName
      : studentSessions[0]?.name ?? null,
  );

  const selectedStudent = useMemo(
    () => studentSessions.find((student) => student.name === selectedStudentName) ?? null,
    [studentSessions, selectedStudentName],
  );

  const unlockState = useMemo(() => {
    if (!selectedStudent) {
      return {
        rio1: false,
        rio2: false,
        rio3: false,
        empatia1: false,
        empatia2: false,
        empatia3: false,
        siembra1: false,
        siembra2: false,
        manualidades1: false,
        manualidades2: false,
        manualidades3: false,
      };
    }

    const rio1 =
      selectedStudent.achievements.includes('rio_prize_1') ||
      selectedStudent.completedLevels.includes('reciclaje');
    const rio2 =
      selectedStudent.achievements.includes('rio_prize_2') ||
      selectedStudent.achievements.includes('perfect_recycler');
    const rio3 =
      selectedStudent.achievements.includes('rio_prize_3') ||
      (selectedStudent.completedLevels.includes('reciclaje') &&
        selectedStudent.achievements.includes('perfect_recycler'));

    const empatia1 = selectedStudent.completedLevels.includes('empatia');
    const empatia2 = selectedStudent.achievements.includes('perfect_empathy');
    const empatia3 =
      selectedStudent.completedLevels.includes('empatia') &&
      selectedStudent.achievements.includes('perfect_empathy');

    const siembra1 = selectedStudent.completedLevels.includes('cultivo');
    const siembra2 = selectedStudent.achievements.includes('perfect_farmer');

    const manualidades1 =
      selectedStudent.achievements.includes('manualidades_prize_1') ||
      selectedStudent.completedLevels.includes('manualidades');
    const manualidades2 = selectedStudent.achievements.includes('manualidades_prize_2');
    const manualidades3 = selectedStudent.achievements.includes('manualidades_prize_3');

    return {
      rio1,
      rio2,
      rio3,
      empatia1,
      empatia2,
      empatia3,
      siembra1,
      siembra2,
      manualidades1,
      manualidades2,
      manualidades3,
    };
  }, [selectedStudent]);

  const certificates: CertificatePreview[] = useMemo(
    () => [
      {
        id: 'rio',
        name: 'Certificado Guardianes del Río',
        image: new URL('../assets/certificado reciclaje.png', import.meta.url).href,
        unlocked: unlockState.rio1 && unlockState.rio2 && unlockState.rio3,
      },
      {
        id: 'manualidades',
        name: 'Certificado Manualidades',
        image: new URL('../assets/certificado manualidades.png', import.meta.url).href,
        unlocked: unlockState.manualidades1 && unlockState.manualidades2 && unlockState.manualidades3,
      },
      {
        id: 'siembra',
        name: 'Certificado Siembra',
        image: new URL('../assets/certificado siembra.png', import.meta.url).href,
        unlocked: unlockState.siembra1 && unlockState.siembra2,
      },
      {
        id: 'empatia',
        name: 'Certificado Empatía',
        image: new URL('../assets/certificado empatia animal.png', import.meta.url).href,
        unlocked: unlockState.empatia1 && unlockState.empatia2 && unlockState.empatia3,
      },
    ],
    [unlockState],
  );

  const openPrintableDocument = (title: string, contentHtml: string) => {
    const printWindow = window.open('', '_blank', 'width=900,height=1200');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 24px; color: #1f2937; }
            .certificate-image-wrap { display: flex; justify-content: center; align-items: center; }
            .certificate-image { width: min(100%, 900px); height: auto; object-fit: contain; }
            @media print {
              body { padding: 0; }
              .certificate-image { width: 100%; }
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

  const handlePrintCertificate = (certificate: CertificatePreview) => {
    openPrintableDocument(
      certificate.name,
      `<div class="certificate-image-wrap"><img src="${certificate.image}" alt="${certificate.name}" class="certificate-image" /></div>`,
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
            Certificados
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
                    Selecciona un certificado desbloqueado para imprimir.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {certificates.map((certificate) => (
                      <div key={certificate.id} className="rounded-xl p-3" style={{ border: '2px solid hsl(145,35%,75%)' }}>
                        <p className="font-bold mb-2" style={{ color: 'hsl(145,40%,25%)' }}>
                          {certificate.unlocked ? '✅' : '⬜'} {certificate.name}
                        </p>
                        <img
                          src={certificate.image}
                          alt={certificate.name}
                          className={`w-full h-36 object-contain mb-2 ${certificate.unlocked ? 'opacity-100' : 'opacity-40 grayscale'}`}
                          draggable={false}
                        />
                        <button
                          className="rounded-lg px-3 py-1.5 text-sm font-bold bg-emerald-600 text-white border-2 border-emerald-800 w-auto mx-auto block disabled:opacity-50"
                          disabled={!certificate.unlocked}
                          onClick={() => handlePrintCertificate(certificate)}
                        >
                          Imprimir certificado
                        </button>
                      </div>
                    ))}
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
                  Selecciona un estudiante para ver sus certificados.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessorCertificates;
