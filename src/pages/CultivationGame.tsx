import { useRef, useState, useEffect } from 'react';
import fondoCultivoImg from '@/assets/fondo de cultivo.png';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import botonMano from '@/assets/boton mano.png';
import botonAbono from '@/assets/boton abono.png';
import botonRegadera from '@/assets/boton regadera.png';
import botonSemillas from '@/assets/boton semillas.png';
import botonPala from '@/assets/boton pala.png';
import botonRastrillo from '@/assets/boton rastrillo.png';
import manoImg from '@/assets/mano.png';
import abonoImg from '@/assets/abono.png';
import regaderaImg from '@/assets/regadera.png';
import regaderaAguaGif from '@/assets/regadera agua.gif';
import semillasImg from '@/assets/semillas.png';
import palaImg from '@/assets/palaa.png';
import rastrilloImg from '@/assets/rastrillo.png';
import basura1Img from '@/assets/basura 1.png';
import basura2Img from '@/assets/basura 2.png';
import basura3Img from '@/assets/basura 3.png';
import basura4Img from '@/assets/basura 4.png';
import basura5Img from '@/assets/basura 5.png';
import agujeroImg from '@/assets/agujero.png';
import agujeroConSemillasImg from '@/assets/agujero con semilas.png';
import agujeroTapadoImg from '@/assets/agujero tapado.png';
import soltarSemillasGif from '@/assets/soltar semillas.gif';
import premioSiembra1Img from '@/assets/premio siembra 1.png';
import premioSiembra2Img from '@/assets/premio siembra 2.png';
import planta1Img from '@/assets/planta 1.png';
import planta3Img from '@/assets/planta 3.png';
import sacoMaizImg from '@/assets/saco de maiz.png';
import planta2Img from '@/assets/planta 2.png';
import maizImg from '@/assets/maiz.png';
import maizMenosUnoImg from '@/assets/maiz menos uno.png';
import maizMenosDosImg from '@/assets/maiz menos dos.png';
import maizMenosTresImg from '@/assets/maiz menos tres.png';
import musicaCultivo from '@/assets/musica cultivo.mp3';
import { useGame } from '@/context/GameContext';

const CultivationGame = () => {
  const MAX_AGUJEROS = 8;
  const ANIMATION_DURATION_MS = 1400;
  const MIN_AGUJERO_DISTANCE_PERCENT = 8;
  const PREMIO_SIEMBRA_2_THRESHOLD = 1540;
  const WRONG_TOOL_PENALTY = 20;
  const HARVEST_MESSAGE = 'Por ultimo recoje la cosecha con el guante y colocala en el saco';
  const POSITIVE_FEEDBACK_MESSAGES = ['Asi es', 'Lo haces bien'];
  const INCORRECT_TOOL_MESSAGE = 'Herramienta incorrecta';
  const navigate = useNavigate();
  const { addScore, completeLevel, addAchievement } = useGame();
  const [showPremiosModal, setShowPremiosModal] = useState(false);
  const [showHarvestRewardModal, setShowHarvestRewardModal] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [removedBasura, setRemovedBasura] = useState<Set<number>>(new Set());
  const [agujeros, setAgujeros] = useState<Array<{ id: number; x: number; y: number; planted: boolean; planting: boolean; covered: boolean; grown?: boolean; fertilizationLevel?: number; harvestLevel?: number }>>([]);
  const [wateringId, setWateringId] = useState<number | null>(null);
  const [wateringPhaseStarted, setWateringPhaseStarted] = useState(false);
  const [harvestCount, setHarvestCount] = useState(0);
  const [draggingCorn, setDraggingCorn] = useState<{ sourceId: number; x: number; y: number } | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [penaltyPoints, setPenaltyPoints] = useState(0);
  const [actionFeedback, setActionFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const syncedStarsRef = useRef(0);
  const feedbackTimeoutRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicStartedRef = useRef(false);
  const tierraZoneRef = useRef<HTMLDivElement | null>(null);
  const sacoRef = useRef<HTMLImageElement | null>(null);
  const toolButtons = [
    { key: 'mano', image: botonMano, label: 'Mano' },
    { key: 'abono', image: botonAbono, label: 'Abono' },
    { key: 'regadera', image: botonRegadera, label: 'Regadera' },
    { key: 'semillas', image: botonSemillas, label: 'Semillas' },
    { key: 'pala', image: botonPala, label: 'Pala' },
    { key: 'rastrillo', image: botonRastrillo, label: 'Rastrillo' },
  ];
  const basuraEnTierra = [basura1Img, basura2Img, basura3Img, basura4Img, basura5Img];
  const removedCount = removedBasura.size;
  const tareaCompletada = removedCount === basuraEnTierra.length;
  const agujerosCompletados = agujeros.length === MAX_AGUJEROS;
  const isShovelStage = tareaCompletada && !agujerosCompletados;
  const plantedCount = agujeros.filter((agujero) => agujero.planted).length;
  const coveredCount = agujeros.filter((agujero) => agujero.covered).length;
  const agujerosTapadosCompletados = coveredCount === MAX_AGUJEROS;
  const seededOrBeyondCount = agujeros.filter((agujero) => agujero.planted || agujero.covered || agujero.grown).length;
  const coveredOrBeyondCount = agujeros.filter((agujero) => agujero.covered || agujero.grown).length;
  const wateredCount = agujeros.filter((agujero) => agujero.grown).length;
  const fertilizedOnceCount = agujeros.filter((agujero) => (agujero.fertilizationLevel ?? 0) >= 1).length;
  const fullyFertilizedCount = agujeros.filter((agujero) => (agujero.fertilizationLevel ?? 0) >= 3).length;
  const estrellasBase = (
    removedCount +
    agujeros.length +
    seededOrBeyondCount +
    coveredOrBeyondCount +
    wateredCount +
    fertilizedOnceCount +
    fullyFertilizedCount +
    harvestCount
  ) * 20;
  const estrellas = Math.max(estrellasBase - penaltyPoints, 0);
  const guiaTexto = !tareaCompletada
    ? 'Primero utiliza el rastrillo para limpiar la basura'
    : !agujerosCompletados
      ? 'Ahora usa la pala para abrir los agujeros'
      : 'Llena los agujeros con las semillas';
  const toolCursorMap: Record<string, string> = {
    mano: manoImg,
    abono: abonoImg,
    regadera: regaderaImg,
    semillas: semillasImg,
    pala: palaImg,
    rastrillo: rastrilloImg,
  };
  const selectedToolCursor = activeTool ? toolCursorMap[activeTool] : null;
  const cursorToolImage = activeTool === 'rastrillo'
    ? rastrilloImg
    : activeTool === 'pala'
      ? palaImg
      : selectedToolCursor;

  const semillasListas = tareaCompletada && agujeros.length === MAX_AGUJEROS && plantedCount === MAX_AGUJEROS;
  const grownCount = agujeros.filter((a) => a.grown).length;
  const [allPlantasGrown, setAllPlantasGrown] = useState(false);
  const [semillasCompleted, setSemillasCompleted] = useState(false);
  const isSeedStage = agujerosCompletados && !semillasCompleted;
  const isCoverStage = semillasCompleted && !agujerosTapadosCompletados && !wateringPhaseStarted;
  const isWateringStage = semillasCompleted && !isCoverStage && !allPlantasGrown;
  const allPlantasFertilized = agujeros.length > 0 && agujeros.every((a) => (a.fertilizationLevel ?? 0) >= 2);
  const allPlantasHarvestReady = agujeros.length > 0 && agujeros.every((a) => (a.fertilizationLevel ?? 0) === 3);
  const isFirstFertilizeStage = allPlantasGrown && !allPlantasFertilized;
  const isSecondFertilizeStage = allPlantasFertilized && !allPlantasHarvestReady;
  const allTasksCompleted = harvestCount >= 24;
  const earnedSiembraRewardTier: 1 | 2 | null = allTasksCompleted
    ? (estrellas >= PREMIO_SIEMBRA_2_THRESHOLD ? 2 : 1)
    : null;
  const progresoSembrando = !tareaCompletada
    ? 0
    : !agujerosCompletados
      ? 1
      : !semillasCompleted
        ? 2
        : !wateringPhaseStarted
          ? 2
          : !allPlantasGrown
            ? 3
            : !allPlantasFertilized
              ? 4
              : !allPlantasHarvestReady
                ? 4
                : !allTasksCompleted
                  ? 5
                  : 6;

  useEffect(() => {
    const allGrown = agujeros.length > 0 && agujeros.every((a) => a.grown === true);
    if (allGrown && !allPlantasGrown) {
      // eslint-disable-next-line no-console
      console.log('Todas las plantas están en pantalla.');
    }
    setAllPlantasGrown(allGrown);
  }, [agujeros]);

  useEffect(() => {
    const delta = estrellas - syncedStarsRef.current;
    if (delta === 0) return;

    addScore(delta, 'Juego cultivo', delta >= 0 ? 'Avance en cultivo' : 'Penalizacion en cultivo');
    syncedStarsRef.current = estrellas;
  }, [estrellas, addScore]);

  useEffect(() => {
    if (allTasksCompleted) {
      completeLevel('cultivo');
      addAchievement('siembra_prize_1');
      if (estrellas >= PREMIO_SIEMBRA_2_THRESHOLD) {
        addAchievement('siembra_prize_2');
        addAchievement('perfect_farmer');
      }
      setShowHarvestRewardModal(true);
    }
  }, [allTasksCompleted, estrellas, completeLevel, addAchievement]);

  useEffect(() => {
    const audio = new Audio(musicaCultivo);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const startBackgroundMusic = () => {
      const currentAudio = audioRef.current;
      if (!currentAudio || musicStartedRef.current) return;
      musicStartedRef.current = true;
      currentAudio.play().catch(() => {
        musicStartedRef.current = false;
      });
    };

    audio.play()
      .then(() => {
        musicStartedRef.current = true;
      })
      .catch(() => {
        musicStartedRef.current = false;
      });

    window.addEventListener('pointerdown', startBackgroundMusic, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startBackgroundMusic);
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
      musicStartedRef.current = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const showFeedback = (text: string, type: 'success' | 'error') => {
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }

    setActionFeedback({ text, type });
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setActionFeedback(null);
      feedbackTimeoutRef.current = null;
    }, 1000);
  };

  const showSuccessFeedback = () => {
    const randomIndex = Math.floor(Math.random() * POSITIVE_FEEDBACK_MESSAGES.length);
    showFeedback(POSITIVE_FEEDBACK_MESSAGES[randomIndex], 'success');
  };

  const showIncorrectToolFeedback = () => {
    showFeedback(INCORRECT_TOOL_MESSAGE, 'error');
  };

  const guiaTextoFinal = !tareaCompletada
    ? 'Primero utiliza el rastrillo para limpiar la basura'
    : !agujerosCompletados
      ? 'Ahora usa la pala para abrir los agujeros'
      : !semillasCompleted
        ? 'Llena los agujeros con las semillas'
        : !agujerosTapadosCompletados && !wateringPhaseStarted
          ? 'Utiliza la pala para tapar los agujeros'
          : !allPlantasGrown
            ? 'Ahora usa la regadera para que las plantas reciban agua'
            : !allPlantasFertilized
              ? 'Usa el abono para hacer crecer a las plantas'
              : !allPlantasHarvestReady
                ? 'Agrega mas abono a las plantas'
                : HARVEST_MESSAGE;
  const harvestPhaseActive = guiaTextoFinal === HARVEST_MESSAGE;

  const handleSceneMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setCursorPosition({ x: event.clientX, y: event.clientY });
    if (draggingCorn) {
      setDraggingCorn((prev) => (prev ? { ...prev, x: event.clientX, y: event.clientY } : prev));
    }
  };

  const handleSceneMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool !== 'mano' || !harvestPhaseActive || draggingCorn || harvestCount >= 24) return;
    if (showPremiosModal || showHarvestRewardModal) return;

    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    if (target.closest('[data-ui-overlay="true"]')) return;

    const clickedPlantEl = target.closest<HTMLElement>('[data-harvest-plant-id]');
    if (!clickedPlantEl) return;

    const holeIdFromTarget = Number(clickedPlantEl.dataset.harvestPlantId);
    if (!Number.isFinite(holeIdFromTarget)) return;

    const holeIndexClicked = agujeros.findIndex((agujero) => {
      const harvestLevel = agujero.harvestLevel ?? 0;
      return agujero.id === holeIdFromTarget && (agujero.fertilizationLevel ?? 0) === 3 && harvestLevel < 3;
    });

    if (holeIndexClicked === -1) return;

    event.preventDefault();

    const holeId = agujeros[holeIndexClicked].id;
    setAgujeros((prev) =>
      prev.map((agujero) =>
        agujero.id === holeId
          ? { ...agujero, harvestLevel: Math.min((agujero.harvestLevel ?? 0) + 1, 3) }
          : agujero,
      ),
    );

    setDraggingCorn({ sourceId: holeId, x: event.clientX, y: event.clientY });
  };

  const handleSceneMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingCorn) return;

    const sacoRect = sacoRef.current?.getBoundingClientRect();
    const droppedInSaco = Boolean(
      sacoRect &&
      event.clientX >= sacoRect.left &&
      event.clientX <= sacoRect.right &&
      event.clientY >= sacoRect.top &&
      event.clientY <= sacoRect.bottom,
    );

    if (droppedInSaco) {
      setHarvestCount((prev) => Math.min(prev + 1, 24));
      showSuccessFeedback();
    } else {
      setAgujeros((prev) =>
        prev.map((agujero) =>
          agujero.id === draggingCorn.sourceId
            ? { ...agujero, harvestLevel: Math.max((agujero.harvestLevel ?? 1) - 1, 0) }
            : agujero,
        ),
      );
    }

    setDraggingCorn(null);
  };

  const handleSceneClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (showPremiosModal || showHarvestRewardModal) return;

    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    if (target.closest('[data-ui-overlay="true"]')) return;

    const tierraRect = tierraZoneRef.current?.getBoundingClientRect();
    if (!tierraRect) return;

    const clickDentroDeTierra =
      event.clientX >= tierraRect.left &&
      event.clientX <= tierraRect.right &&
      event.clientY >= tierraRect.top &&
      event.clientY <= tierraRect.bottom;

    if (!clickDentroDeTierra) return;

    // Etapa 1: mientras no se limpie toda la basura, la pala no debe abrir agujeros.
    if (!tareaCompletada && activeTool === 'pala') return;

    // Etapa 2: durante "Ahora usa la pala...", cualquier otra herramienta se penaliza y se bloquea.
    if (isShovelStage && activeTool && activeTool !== 'pala') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    // Etapa 3: durante "Llena los agujeros con las semillas", cualquier otra herramienta se penaliza y se bloquea.
    if (isSeedStage && activeTool && activeTool !== 'semillas') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    // Etapa 4: durante "Utiliza la pala para tapar los agujeros", cualquier otra herramienta se penaliza y se bloquea.
    if (isCoverStage && activeTool && activeTool !== 'pala') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    // Etapa 5: durante "Ahora usa la regadera...", cualquier otra herramienta se penaliza y se bloquea.
    if (isWateringStage && activeTool && activeTool !== 'regadera') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    // Etapa 6 y 7: durante las fases de abono, cualquier otra herramienta se penaliza y se bloquea.
    if ((isFirstFertilizeStage || isSecondFertilizeStage) && activeTool && activeTool !== 'abono') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    // Etapa 8: durante la cosecha, cualquier otra herramienta se penaliza y se bloquea.
    if (harvestPhaseActive && activeTool && activeTool !== 'mano') {
      setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
      showIncorrectToolFeedback();
      return;
    }

    if (activeTool !== 'pala' && activeTool !== 'semillas' && activeTool !== 'regadera' && activeTool !== 'abono') return;

    const sceneRect = event.currentTarget.getBoundingClientRect();
    const normalizedX = Math.min(Math.max(((event.clientX - sceneRect.left) / sceneRect.width) * 100, 0), 100);
    const normalizedY = Math.min(Math.max(((event.clientY - sceneRect.top) / sceneRect.height) * 100, 0), 100);

    if (activeTool === 'pala') {
      const holeIndexToCover = agujeros.findIndex((agujero) => {
        if (!agujero.planted || agujero.planting || agujero.covered) return false;
        const dx = agujero.x - normalizedX;
        const dy = agujero.y - normalizedY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 6;
      });

      if (holeIndexToCover !== -1) {
        setAgujeros((prev) =>
          prev.map((agujero, index) =>
            index === holeIndexToCover ? { ...agujero, covered: true } : agujero,
          ),
        );
        showSuccessFeedback();
        return;
      }
    }

    if (activeTool === 'semillas') {
      const holeIndex = agujeros.findIndex((agujero) => {
        if (agujero.planted || agujero.planting) return false;
        const dx = agujero.x - normalizedX;
        const dy = agujero.y - normalizedY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 6;
      });

      if (holeIndex === -1) return;

      setAgujeros((prev) =>
        prev.map((agujero, index) =>
          index === holeIndex ? { ...agujero, planting: true } : agujero,
        ),
      );
      showSuccessFeedback();

      window.setTimeout(() => {
        setAgujeros((prev) => {
          const next = prev.map((agujero, index) =>
            index === holeIndex ? { ...agujero, planting: false, planted: true } : agujero,
          );
          const allPlantedNow = next.filter((a) => a.planted).length === MAX_AGUJEROS;
          if (allPlantedNow) setSemillasCompleted(true);
          return next;
        });
      }, ANIMATION_DURATION_MS);

      return;
    }

    if (activeTool === 'regadera') {
      const holeIndexClicked = agujeros.findIndex((agujero) => {
        if (!agujero.covered || agujero.grown) return false;
        const dx = agujero.x - normalizedX;
        const dy = agujero.y - normalizedY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 6;
      });

      if (holeIndexClicked === -1) return;

      const holeId = agujeros[holeIndexClicked].id;

      setWateringId(holeId);
      showSuccessFeedback();

      window.setTimeout(() => {
        setAgujeros((prev) => {
          const next = prev.map((agujero) => (agujero.id === holeId ? { ...agujero, planted: false, covered: false, grown: true } : agujero));
          // eslint-disable-next-line no-console
          console.log('after watering, hole state:', next.find((a) => a.id === holeId));
          return next;
        });
        setWateringId(null);
      }, ANIMATION_DURATION_MS);
      setWateringPhaseStarted(true);

      return;
    }

    if (activeTool === 'abono') {
      const holeIndexClicked = agujeros.findIndex((agujero) => {
        const level = agujero.fertilizationLevel ?? 0;
        if (!agujero.grown || level >= 3) return false;
        const dx = agujero.x - normalizedX;
        const dy = agujero.y - normalizedY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < 6;
      });

      if (holeIndexClicked === -1) return;

      setAgujeros((prev) =>
        prev.map((agujero, index) =>
          index === holeIndexClicked
            ? {
                ...agujero,
                fertilizationLevel: Math.min((agujero.fertilizationLevel ?? 0) + 1, 3),
                harvestLevel: Math.min((agujero.fertilizationLevel ?? 0) + 1, 3) === 3 ? 0 : agujero.harvestLevel,
              }
            : agujero,
        ),
      );
      showSuccessFeedback();
      return;
    }

    const x = normalizedX;
    const tierraCenterY = ((tierraRect.top + tierraRect.height * 0.5 - sceneRect.top) / sceneRect.height) * 100;
    const y = Math.min(Math.max(tierraCenterY, 0), 100);

    if (agujeros.length >= MAX_AGUJEROS) return;

    const tooCloseToOtherHole = agujeros.some((agujero) => {
      const dx = agujero.x - x;
      const dy = agujero.y - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < MIN_AGUJERO_DISTANCE_PERCENT;
    });

    if (tooCloseToOtherHole) return;

    setAgujeros((prev) => [...prev, { id: Date.now() + Math.random(), x, y, planted: false, planting: false, covered: false }]);
    showSuccessFeedback();
  };

  return (
    <div
      className={`min-h-screen w-full relative ${cursorToolImage ? 'cursor-none' : 'cursor-default'} ${draggingCorn ? 'select-none' : ''}`}
      onMouseDown={handleSceneMouseDown}
      onMouseMove={handleSceneMouseMove}
      onMouseUp={handleSceneMouseUp}
      onClick={handleSceneClick}
      style={{
        backgroundImage: `url(${fondoCultivoImg})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        userSelect: draggingCorn ? 'none' : 'auto',
      }}
    >
      {agujeros.map((agujero) => (
        <div
          key={agujero.id}
          className={`absolute z-10 pointer-events-none ${agujero.grown ? 'w-28 h-28 md:w-32 md:h-32' : 'w-16 h-16 md:w-20 md:h-20'}`}
          style={{
            left: `${agujero.x}%`,
            top: `${agujero.y}%`,
            transform: agujero.grown ? 'translate(-50%, -100%)' : 'translate(-50%, -50%)',
          }}
        >
          {agujero.grown ? (
            <img
              src={
                agujero.fertilizationLevel === 3
                  ? (agujero.harvestLevel ?? 0) >= 3
                    ? maizMenosTresImg
                    : (agujero.harvestLevel ?? 0) === 2
                      ? maizMenosDosImg
                      : (agujero.harvestLevel ?? 0) === 1
                        ? maizMenosUnoImg
                        : planta3Img
                  : agujero.fertilizationLevel === 2
                    ? planta2Img
                    : planta1Img
              }
              alt={agujero.fertilizationLevel === 3 ? 'Planta 3' : agujero.fertilizationLevel === 2 ? 'Planta 2' : 'Planta 1'}
              data-harvest-plant-id={agujero.id}
              className={`w-full h-full object-contain ${harvestPhaseActive && activeTool === 'mano' && (agujero.fertilizationLevel ?? 0) === 3 ? 'pointer-events-auto' : 'pointer-events-none'}`}
              draggable={false}
            />
          ) : (
            <img
              src={agujero.covered ? agujeroTapadoImg : agujero.planted ? agujeroConSemillasImg : agujeroImg}
              alt={agujero.covered ? 'Agujero tapado' : agujero.planted ? 'Agujero con semillas' : 'Agujero'}
              className="w-full h-full object-contain"
              draggable={false}
            />
          )}

          {agujero.planting && (
            <img
              src={soltarSemillasGif}
              alt="Soltar semillas"
              className="absolute left-1/2 top-[20%] w-32 h-32 md:w-44 md:h-44 object-contain pointer-events-none"
              style={{ transform: 'translate(-50%, -50%)' }}
              draggable={false}
            />
          )}
          {wateringId === agujero.id && (
            <img
              src={regaderaAguaGif}
              alt="Regando"
              className="absolute left-1/2 top-1/3 w-56 h-56 md:w-64 md:h-64 object-contain pointer-events-none"
              style={{ transform: 'translate(-50%, -50%)' }}
              draggable={false}
            />
          )}
        </div>
      ))}

      {cursorToolImage && (
        <img
          src={cursorToolImage}
          alt=""
          aria-hidden="true"
          className="fixed z-[55] w-28 h-28 pointer-events-none select-none"
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
            transform: 'translate(-20%, -20%)',
          }}
          draggable={false}
        />
      )}

      {harvestPhaseActive && (
        <>
          <img
            ref={sacoRef}
            src={sacoMaizImg}
            alt="Saco de maiz"
            className="absolute left-4 bottom-24 z-50 w-20 h-20 md:w-24 md:h-24"
            draggable={false}
          />
          <div
            className="absolute left-4 bottom-[7.25rem] md:bottom-[8.5rem] z-[55] px-2 py-1 rounded-md text-xs md:text-sm font-extrabold"
            style={{
              background: 'rgba(255,255,255,0.95)',
              color: 'hsl(42,75%,30%)',
              border: '2px solid hsl(42,85%,45%)',
              fontFamily: "'Comic Sans MS', cursive",
            }}
          >
            {harvestCount}/24
          </div>
        </>
      )}

      {harvestPhaseActive && draggingCorn && (
        <img
          src={maizImg}
          alt="Maiz"
          className="fixed z-[80] w-10 h-10 md:w-12 md:h-12 pointer-events-none"
          style={{ left: draggingCorn.x, top: draggingCorn.y, transform: 'translate(-50%, -50%)' }}
          draggable={false}
        />
      )}

      <div data-ui-overlay="true" className="absolute top-56 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-2xl">
        <div
          className="rounded-2xl border-4 px-4 py-3 md:px-5 md:py-4 shadow-xl"
          style={{
            background: 'rgba(255,255,255,0.72)',
            borderColor: 'hsl(100, 55%, 40%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          <p className="text-sm md:text-lg font-extrabold text-center" style={{ color: 'hsl(100, 55%, 24%)' }}>
            {guiaTextoFinal}
          </p>
        </div>
      </div>

      {actionFeedback && (
        <div data-ui-overlay="true" className="absolute top-14 md:top-12 left-1/2 -translate-x-1/2 z-40 px-4">
          <div
            className="rounded-xl border-2 px-4 py-2 shadow-lg"
            style={{
              background: actionFeedback.type === 'success' ? 'rgba(226, 255, 212, 0.95)' : 'rgba(255, 228, 228, 0.95)',
              borderColor: actionFeedback.type === 'success' ? 'hsl(120, 45%, 45%)' : 'hsl(0, 70%, 50%)',
              color: actionFeedback.type === 'success' ? 'hsl(120, 40%, 24%)' : 'hsl(0, 65%, 35%)',
              fontFamily: "'Comic Sans MS', cursive",
            }}
          >
            <p className="text-sm md:text-base font-extrabold text-center">{actionFeedback.text}</p>
          </div>
        </div>
      )}

      <div data-ui-overlay="true" className="absolute top-4 left-20 z-20 flex items-center gap-3">
        <div
          className="px-4 py-2 rounded-lg font-extrabold text-sm md:text-base"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(100, 55%, 24%)',
            border: '2px solid hsl(100, 55%, 40%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          Sembrando
        </div>

        <div
          className="px-4 py-2 rounded-lg font-extrabold text-sm md:text-base"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(42,75%,30%)',
            border: '2px solid hsl(42,85%,45%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          {progresoSembrando}/6
        </div>

        <div
          className="px-4 py-2 rounded-lg font-extrabold text-sm md:text-base"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(42,75%,30%)',
            border: '2px solid hsl(42,85%,45%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          Estrellas: {estrellas}
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigate('/game/cultivo/intro')}
        className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ background: 'hsl(var(--game-success))', color: 'white' }}
        aria-label="Volver al intro de cultivo"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div data-ui-overlay="true" className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-3">
        {toolButtons.map((tool) => (
          <button
            key={tool.key}
            type="button"
            aria-label={tool.label}
            onClick={() => {
              if (activeTool === tool.key) {
                setActiveTool(null);
                return;
              }

              setActiveTool(tool.key);
            }}
            className="w-16 h-16 md:w-20 md:h-20 overflow-hidden transition-transform duration-200 ease-out hover:scale-110"
          >
            <img
              src={tool.image}
              alt={tool.label}
              className="w-full h-full object-contain"
              draggable={false}
            />
          </button>
        ))}
      </div>

      <div ref={tierraZoneRef} className="absolute left-1/2 -translate-x-1/2 bottom-20 z-10 w-[82%] max-w-6xl h-32 md:h-44">
        <div className="h-full flex items-end justify-center gap-3 md:gap-6">
          {basuraEnTierra.map((basuraImg, index) => (
            removedBasura.has(index) ? null : (
            <img
              key={`basura-${index + 1}`}
              src={basuraImg}
              alt={`Basura ${index + 1}`}
              onClick={() => {
                if (!tareaCompletada && activeTool && activeTool !== 'rastrillo') {
                  setPenaltyPoints((prev) => prev + WRONG_TOOL_PENALTY);
                  showIncorrectToolFeedback();
                  return;
                }
                if (activeTool !== 'rastrillo') return;
                if (removedBasura.has(index)) return;
                showSuccessFeedback();
                setRemovedBasura((prev) => {
                  if (prev.has(index)) return prev;
                  const next = new Set(prev);
                  next.add(index);
                  return next;
                });
              }}
              className={`w-auto object-contain transition-transform duration-200 ease-out hover:scale-110 ${index >= 2 ? 'h-32 md:h-52' : 'h-24 md:h-36'}`}
              draggable={false}
            />
            )
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowPremiosModal(true)}
        className="absolute bottom-4 left-4 z-50 px-5 py-3 rounded-xl font-extrabold text-white bg-amber-500 hover:bg-amber-600 border-2 border-amber-700 shadow-lg transition-transform hover:scale-105"
        style={{ fontFamily: "'Comic Sans MS', cursive" }}
      >
        Premios
      </button>

      {showPremiosModal && (
        <div data-ui-overlay="true" className="absolute inset-0 z-[60] flex items-center justify-center bg-black/55 px-4">
          <div
            className="w-full max-w-4xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl"
            style={{ fontFamily: "'Comic Sans MS', cursive" }}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-amber-800">
                Premios de Siembra
              </h2>
              <button
                type="button"
                onClick={() => setShowPremiosModal(false)}
                className="px-4 py-2 rounded-lg font-bold text-white bg-red-500 hover:bg-red-600 transition"
              >
                Cerrar
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`rounded-2xl border-2 border-amber-600 bg-white/80 p-4 text-center shadow-md ${earnedSiembraRewardTier === 2 ? 'opacity-50' : ''}`}>
                <img
                  src={premioSiembra1Img}
                  alt="Premio siembra 1"
                  className="mx-auto h-64 w-auto max-w-full object-contain"
                  draggable={false}
                />
                <p className="mt-3 text-lg font-extrabold text-amber-800">Premio Siembra 1</p>
                <p className="text-sm font-bold text-amber-700">
                  {earnedSiembraRewardTier === 1 ? 'Obtenido' : earnedSiembraRewardTier === 2 ? 'No obtenido' : 'Pendiente'}
                </p>
              </div>

              <div className={`rounded-2xl border-2 border-amber-600 bg-white/80 p-4 text-center shadow-md ${earnedSiembraRewardTier === 1 ? 'opacity-50' : ''}`}>
                <img
                  src={premioSiembra2Img}
                  alt="Premio siembra 2"
                  className="mx-auto h-64 w-auto max-w-full object-contain"
                  draggable={false}
                />
                <p className="mt-3 text-lg font-extrabold text-amber-800">Premio Siembra 2</p>
                <p className="text-sm font-bold text-amber-700">
                  {earnedSiembraRewardTier === 2 ? 'Obtenido' : earnedSiembraRewardTier === 1 ? 'No obtenido' : 'Pendiente'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showHarvestRewardModal && (
        <div data-ui-overlay="true" className="absolute inset-0 z-[70] flex items-center justify-center bg-black/55 px-4">
          <div
            className="w-full max-w-2xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl text-center"
            style={{ fontFamily: "'Comic Sans MS', cursive" }}
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-amber-800">Tarea Completada</h2>
            <p className="mt-2 text-base md:text-lg font-bold text-amber-700">
              {earnedSiembraRewardTier === 2
                ? 'Completaste todas las tareas sin errores felicidades'
                : 'Completaste todas las tareas felicidades. si quieres el premio siembra 2 completa todo las tareas sin errores'}
            </p>
            <img
              src={earnedSiembraRewardTier === 2 ? premioSiembra2Img : premioSiembra1Img}
              alt={earnedSiembraRewardTier === 2 ? 'Premio siembra 2' : 'Premio siembra 1'}
              className="mx-auto mt-5 h-64 w-auto max-w-full object-contain"
              draggable={false}
            />
            <p className="mt-3 text-lg font-extrabold text-amber-800">
              {earnedSiembraRewardTier === 2 ? 'Ganaste Premio Siembra 2' : 'Ganaste Premio Siembra 1'}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowHarvestRewardModal(false);
                  navigate('/map');
                }}
                className="px-5 py-2 rounded-lg font-bold text-white bg-green-600 hover:bg-green-700 transition"
              >
                Volver al mapa
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowHarvestRewardModal(false);
                  navigate('/prizes');
                }}
                className="px-5 py-2 rounded-lg font-bold text-white bg-amber-600 hover:bg-amber-700 transition"
              >
                Ver premios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CultivationGame;
