import tutorialMaceta1Img from '@/assets/tutorial maceta 1.png';
import tutorialMaceta2Img from '@/assets/tutorial maceta 2.png';
import tutorialMaceta3Img from '@/assets/tutorial maceta 3.png';
import tutorialMaceta4Img from '@/assets/tutorial maceta 4.png';
import tutorialMaceta5Img from '@/assets/tutorial maceta 5.png';
import tutorialMacetaGato1Img from '@/assets/tutorial maceta de gato 1.png';
import tutorialMacetaGato2Img from '@/assets/tutorial maceta de gato 2.png';
import tutorialMacetaGato3Img from '@/assets/tutorial maceta de gato 3.png';
import tutorialMacetaGato4Img from '@/assets/tutorial maceta de gato 4.png';
import tutorialMacetaGato5Img from '@/assets/tutorial maceta de gato 5.png';
import tutorialPortaColores1Img from '@/assets/Tutorial porta colores 1.png';
import tutorialPortaColores2Img from '@/assets/Tutorial porta colores 2.png';
import tutorialPortaColores3Img from '@/assets/Tutorial porta colores 3.png';
import tutorialPortaColores4Img from '@/assets/Tutorial porta colores 4.png';
import tutorialPortaColores5Img from '@/assets/Tutorial porta colores 5.png';
const TUTORIAL_MACETA1_STEPS = [
  tutorialMaceta1Img,
  tutorialMaceta2Img,
  tutorialMaceta3Img,
  tutorialMaceta4Img,
  tutorialMaceta5Img,
];

const TUTORIAL_MACETA2_STEPS = [
  tutorialMacetaGato1Img,
  tutorialMacetaGato2Img,
  tutorialMacetaGato3Img,
  tutorialMacetaGato4Img,
  tutorialMacetaGato5Img,
];

const TUTORIAL_PORTA_COLORES_STEPS = [
  tutorialPortaColores1Img,
  tutorialPortaColores2Img,
  tutorialPortaColores3Img,
  tutorialPortaColores4Img,
  tutorialPortaColores5Img,
];

type TutorialMode = 'normal' | 'color' | 'maceta1' | 'maceta2' | 'portaColores';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import utilesImg from '@/assets/utiles 2.png';
import basuraReciclajeImg from '@/assets/basura reciclaje 2.png';
import React, { useState, useEffect, useRef } from 'react';
import musicaManualidades from '@/assets/musica manualidades.mp4';
import ventanaReciclableImg from '@/assets/ventana basura reciclable.png';
import reciclajeBotellaImg from '@/assets/reciclaje botella.png';
import reciclajeCdImg from '@/assets/reciclaje cd.png';
import cartonBoton3Img from '@/assets/carton boton 3.png';
import cartonBoton4Img from '@/assets/carton boton 4.png';
import tijeraImg from '@/assets/tijera.png';
import pincelImg from '@/assets/pincel.png';
import pincelAmarilloImg from '@/assets/pincel amarillo.png';
import pincelAzulImg from '@/assets/pincel azul.png';
import pincelVerdeClaroImg from '@/assets/pincel verde claro.png';
import pincelVerdeOscuroImg from '@/assets/pincel verde oscuro.png';
import pincelNaranjaImg from '@/assets/pincel naranja.png';
import pincelRojoImg from '@/assets/pincel rojo.png';
import pincelMoradoImg from '@/assets/pincel morado.png';
import pincelNegroImg from '@/assets/pincel negro.png';
import pinturasAlFrioImg from '@/assets/pinturas al frio.png';
import pegaImg from '@/assets/pega.png';
import mesaImg from '@/assets/mesa.png';
import mariposaImg from '@/assets/mariposa de color.png';
import mariposa2Img from '@/assets/mariposa 2.png';
import portaColoresImg from '@/assets/porta colores.png';
import macetaImg from '@/assets/maceta 1.png';
import maceta2Img from '@/assets/maceta 2.png';
import maceta1Img from '@/assets/maceta 1.png';
import ventanaIdeasImg from '@/assets/ventana ideas.png';
import utilesEscolaresImg from '@/assets/Utiles Escolares.png';
import ventanaUtilesEscolaresImg from '@/assets/ventana Utiles Escolares.png';
import tutorialMariposaParte1Img from '@/assets/tutorial mariposa 2 parte 1.png';
import tutorialMariposaParte2Img from '@/assets/tutorial mariposa 2 parte 2.png';
import tutorialMariposaParte3Img from '@/assets/tutorial mariposa 2 parte 3.png';
import tutorialMariposaParte4Img from '@/assets/tutorial mariposa 2 parte 4.png';
import tutorialMariposaParte5Img from '@/assets/tutorial mariposa 2 parte 5.png';
import tutorialMariposaColorParte1Img from '@/assets/tutorial mariposa de color 1.png';
import tutorialMariposaColorParte2Img from '@/assets/tutorial mariposa de color 2.png';
import tutorialMariposaColorParte3Img from '@/assets/tutorial mariposa de color 3.png';
import tutorialMariposaColorParte4Img from '@/assets/tutorial mariposa de color 4.png';
import tutorialMariposaColorParte5Img from '@/assets/tutorial mariposa de color 5.png';
import tijeraPicandoGif from '@/assets/tijera picando.gif';
import pintarMariposaGif from '@/assets/pintar mariposa.gif';
import rollosCortadosImg from '@/assets/rollos cortados.png';
import pegaSobreRollosGif from '@/assets/pega sobre rollos.gif';
import rompecabezaImg from '@/assets/rompecabeza.png';
import mariposaCasiListaImg from '@/assets/mariposa casi lista.png';
import premioManualidades1Img from '@/assets/premio manualidades 1.png';
import mariposaAmarilloImg from '@/assets/mariposa amarillo.png';
import mariposaAzulImg from '@/assets/mariposa azul.png';
import mariposaNaranjaImg from '@/assets/mariposa naranja.png';
import mariposaMoradoImg from '@/assets/mariposa morado.png';
import mariposaVerdeOscuroImg from '@/assets/mariposa verde oscuro.png';
import mariposaVerdeClaroImg from '@/assets/mariposa verde claro.png';
import mariposaNegroImg from '@/assets/mariposa negro.png';
import mariposaRojaImg from '@/assets/mariposa roja.png';

const manualidadesBg = new URL('../assets/fondo manualidades 2.png', import.meta.url).href;

// Área útil de la mesa en porcentajes de pantalla
const MESA_AREA = {
  left: 34,
  top: 40,
  width: 34,
  height: 28,
} as const;

type MaterialKey = 'botella' | 'cd' | 'carton3' | 'carton4' | 'tijera' | 'pincel' | 'pinturas' | 'pega';

const getMesaPercentPosition = (x: number, y: number) => ({
  x: MESA_AREA.left + MESA_AREA.width * x,
  y: MESA_AREA.top + MESA_AREA.height * y,
});

const DEFAULT_MATERIAL_POSITIONS: Record<MaterialKey, { x: number; y: number }> = {
  botella: getMesaPercentPosition(0.03, 0.98),
  cd: getMesaPercentPosition(0.34, 0.92),
  carton3: getMesaPercentPosition(0.67, 0.98),
  carton4: getMesaPercentPosition(0.97, 0.95),
  tijera: getMesaPercentPosition(0.12, 0.82),
  pincel: getMesaPercentPosition(0.35, 0.8),
  pinturas: getMesaPercentPosition(0.62, 0.84),
  pega: getMesaPercentPosition(0.86, 0.82),
};

const TUTORIAL_MARIPOSA_STEPS = [
  tutorialMariposaParte1Img,
  tutorialMariposaParte2Img,
  tutorialMariposaParte3Img,
  tutorialMariposaParte4Img,
  tutorialMariposaParte5Img,
];

const TUTORIAL_MARIPOSA_COLOR_STEPS = [
  tutorialMariposaColorParte1Img,
  tutorialMariposaColorParte2Img,
  tutorialMariposaColorParte3Img,
  tutorialMariposaColorParte4Img,
  tutorialMariposaColorParte5Img,
];

const TIJERA_PICANDO_DURATION_MS = 3200;
const PINTAR_MARIPOSA_DURATION_MS = 2600;

const ROMPECABEZAS_PIECE_COUNT = 4;

type PincelColorKey = 'default' | 'amarillo' | 'azul' | 'verdeClaro' | 'verdeOscuro' | 'naranja' | 'rojo' | 'morado' | 'negro';

const PINCEL_COLOR_IMAGE: Record<Exclude<PincelColorKey, 'default'>, string> = {
  amarillo: pincelAmarilloImg,
  azul: pincelAzulImg,
  verdeClaro: pincelVerdeClaroImg,
  verdeOscuro: pincelVerdeOscuroImg,
  naranja: pincelNaranjaImg,
  rojo: pincelRojoImg,
  morado: pincelMoradoImg,
  negro: pincelNegroImg,
};

const PINCEL_COLOR_OPTIONS: Array<{ key: Exclude<PincelColorKey, 'default' | 'azul'>; label: string; swatch: string }> = [
  { key: 'amarillo', label: 'Amarillo', swatch: '#facc15' },
  { key: 'naranja', label: 'Naranja', swatch: '#f97316' },
  { key: 'rojo', label: 'Rojo', swatch: '#dc2626' },
  { key: 'verdeClaro', label: 'Verde claro', swatch: '#84cc16' },
  { key: 'verdeOscuro', label: 'Verde oscuro', swatch: '#166534' },
  { key: 'negro', label: 'Negro', swatch: '#111827' },
  { key: 'morado', label: 'Morado', swatch: '#7e22ce' },
];

const MARIPOSA_FINAL_BY_PINCEL: Record<Exclude<PincelColorKey, 'default'>, string> = {
  amarillo: mariposaAmarilloImg,
  azul: mariposaAzulImg,
  verdeClaro: mariposaVerdeClaroImg,
  verdeOscuro: mariposaVerdeOscuroImg,
  naranja: mariposaNaranjaImg,
  rojo: mariposaRojaImg,
  morado: mariposaMoradoImg,
  negro: mariposaNegroImg,
};

const shuffleArray = <T,>(array: T[]) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

type MariposaTutorialMode = 'normal' | 'color';

const ManualidadesGame = () => {
  const navigate = useNavigate();
  const [showReciclajeModal, setShowReciclajeModal] = useState(false);
  const [showTutorialModal, setShowTutorialModal] = useState(false);
  const [showBotellaMesa, setShowBotellaMesa] = useState(false);
  const [showUtilesModal, setShowUtilesModal] = useState(false);
  const [showCdMesa, setShowCdMesa] = useState(false);
  const [showCarton3Mesa, setShowCarton3Mesa] = useState(false);
  const [showCarton4Mesa, setShowCarton4Mesa] = useState(false);
  const [showTijeraMesa, setShowTijeraMesa] = useState(false);
  const [showPincelMesa, setShowPincelMesa] = useState(false);
  const [showPinturasMesa, setShowPinturasMesa] = useState(false);
  const [showPegaMesa, setShowPegaMesa] = useState(false);
  const [showPincelColorModal, setShowPincelColorModal] = useState(false);
  const [selectedPincelColor, setSelectedPincelColor] = useState<PincelColorKey>('default');
  const [pincelPinturaOverlapLocked, setPincelPinturaOverlapLocked] = useState(false);
  const [pincelMariposaOverlapLocked, setPincelMariposaOverlapLocked] = useState(false);
  const [showFinalizarPinturaModal, setShowFinalizarPinturaModal] = useState(false);
  const [showPremioManualidades1Modal, setShowPremioManualidades1Modal] = useState(false);
  const [mariposa2Terminada, setMariposa2Terminada] = useState(false);
  const [showMariposaTutorialModal, setShowMariposaTutorialModal] = useState(false);
  const [mariposaTutorialStep, setMariposaTutorialStep] = useState(0);
  const [mariposaTutorialMode, setMariposaTutorialMode] = useState<TutorialMode>('normal');
  const [materialPositions, setMaterialPositions] = useState<Record<MaterialKey, { x: number; y: number }>>(DEFAULT_MATERIAL_POSITIONS);
  const [showMariposa2Ruta, setShowMariposa2Ruta] = useState(false);
  const [showTijeraPicandoAnim, setShowTijeraPicandoAnim] = useState(false);
  const [mariposa2CorteCompleto, setMariposa2CorteCompleto] = useState(false);
  const [mariposa2CasiLista, setMariposa2CasiLista] = useState(false);
  const [mariposa2Finalizada, setMariposa2Finalizada] = useState(false);
  const [mariposa2FinalColor, setMariposa2FinalColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [showPintaMariposaMsg, setShowPintaMariposaMsg] = useState(false);
  const [tijeraPicandoPos, setTijeraPicandoPos] = useState({ x: 0, y: 0 });
  const [showPegaSobreRollosAnim, setShowPegaSobreRollosAnim] = useState(false);
  const [pegaSobreRollosPos, setPegaSobreRollosPos] = useState({ x: 0, y: 0 });
  const [showPintarMariposaAnim, setShowPintarMariposaAnim] = useState(false);
  const [pintarMariposaPos, setPintarMariposaPos] = useState({ x: 0, y: 0 });
  const [showRompecabezasModal, setShowRompecabezasModal] = useState(false);
  const [pegaSobreRollosAnimPlayed, setPegaSobreRollosAnimPlayed] = useState(false);
  const [rompecabezasPool, setRompecabezasPool] = useState<number[]>([]);
  const [rompecabezasBoard, setRompecabezasBoard] = useState<Array<number | null>>([null, null, null, null]);
  const [selectedPuzzlePiece, setSelectedPuzzlePiece] = useState<number | null>(null);
  const [rompecabezasCompletado, setRompecabezasCompletado] = useState(false);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const reciclajeDropRef = useRef<HTMLButtonElement | null>(null);
  const utilesDropRef = useRef<HTMLButtonElement | null>(null);
  const utilesDropMobileRef = useRef<HTMLButtonElement | null>(null);
  const dragMaterialRef = useRef<{ key: MaterialKey; offsetX: number; offsetY: number } | null>(null);

  // Reproducir música al montar el componente
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  useEffect(() => {
    if (!showTijeraPicandoAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowTijeraPicandoAnim(false);
      setMariposa2CorteCompleto(true);
    }, TIJERA_PICANDO_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showTijeraPicandoAnim]);

  useEffect(() => {
    if (!showPegaSobreRollosAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPegaSobreRollosAnim(false);
      setShowRompecabezasModal(true);
    }, 2200);
    return () => window.clearTimeout(timeoutId);
  }, [showPegaSobreRollosAnim]);

  useEffect(() => {
    if (!showPintarMariposaAnim || !mariposa2CasiLista || selectedPincelColor === 'default') return;
    const timeoutId = window.setTimeout(() => {
      setShowPintarMariposaAnim(false);
      setMariposa2Finalizada(true);
      setMariposa2FinalColor(selectedPincelColor as Exclude<PincelColorKey, 'default'>);
      setShowFullScreenMariposa(true);
      
      // Show the full-screen mariposa for 5 seconds before the confirmation modal
      setTimeout(() => {
        setShowFullScreenMariposa(false);
        setShowFinalizarPinturaModal(true);
      }, 5000);
    }, PINTAR_MARIPOSA_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPintarMariposaAnim, mariposa2CasiLista, selectedPincelColor]);

  // Detección de pincel sobre pinturas para escoger color
  useEffect(() => {
    if (!showMariposa2Ruta || mariposa2Terminada || !showPincelMesa || !showPinturasMesa) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.pinturas.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.pinturas.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelPinturaOverlapLocked) setPincelPinturaOverlapLocked(false);
      return;
    }

    if (showPincelColorModal || pincelPinturaOverlapLocked) return;

    setPincelPinturaOverlapLocked(true);
    setShowPincelColorModal(true);
  }, [
    showMariposa2Ruta,
    mariposa2Terminada,
    showPincelMesa,
    showPinturasMesa,
    showPincelColorModal,
    pincelPinturaOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.pinturas.x,
    materialPositions.pinturas.y,
  ]);

  // Detección de tijera sobre cartón 4
  useEffect(() => {
    if (!showMariposa2Ruta || mariposa2CorteCompleto || showTijeraPicandoAnim || !showTijeraMesa || !showCarton4Mesa) return;
    const dx = Math.abs(materialPositions.tijera.x - materialPositions.carton4.x);
    const dy = Math.abs(materialPositions.tijera.y - materialPositions.carton4.y);
    const areOverlapping = dx <= 6 && dy <= 6;
    if (!areOverlapping) return;
    setTijeraPicandoPos({
      x: (materialPositions.tijera.x + materialPositions.carton4.x) / 2,
      y: (materialPositions.tijera.y + materialPositions.carton4.y) / 2,
    });
    setShowTijeraPicandoAnim(true);
  }, [
    showMariposa2Ruta,
    mariposa2CorteCompleto,
    showTijeraPicandoAnim,
    showTijeraMesa,
    showCarton4Mesa,
    materialPositions.tijera.x,
    materialPositions.tijera.y,
    materialPositions.carton4.x,
    materialPositions.carton4.y,
  ]);

  // Detección de pega sobre rollos cortados (solo una vez por ruta)
  useEffect(() => {
    if (!showMariposa2Ruta || !mariposa2CorteCompleto || showPegaSobreRollosAnim || pegaSobreRollosAnimPlayed || !showPegaMesa) return;
    const dx = Math.abs(materialPositions.pega.x - materialPositions.carton4.x);
    const dy = Math.abs(materialPositions.pega.y - materialPositions.carton4.y);
    const areOverlapping = dx <= 7 && dy <= 7;
    if (!areOverlapping) return;
    setPegaSobreRollosPos({
      x: (materialPositions.pega.x + materialPositions.carton4.x) / 2,
      y: (materialPositions.pega.y + materialPositions.carton4.y) / 2,
    });
    setShowPegaSobreRollosAnim(true);
    setPegaSobreRollosAnimPlayed(true);
  }, [showMariposa2Ruta, mariposa2CorteCompleto, showPegaMesa, showPegaSobreRollosAnim, pegaSobreRollosAnimPlayed, materialPositions.pega.x, materialPositions.pega.y, materialPositions.carton4.x, materialPositions.carton4.y]);

  // Detección de pincel con pintura sobre mariposa casi lista
  useEffect(() => {
    if (!showMariposa2Ruta || mariposa2Terminada || !mariposa2CasiLista || showPintarMariposaAnim || selectedPincelColor === 'default' || !showPincelMesa || !showCarton4Mesa) return;
    const dx = Math.abs(materialPositions.pincel.x - materialPositions.carton4.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.carton4.y);
    const areOverlapping = dx <= 6 && dy <= 6;
    if (!areOverlapping) {
      if (pincelMariposaOverlapLocked) setPincelMariposaOverlapLocked(false);
      return;
    }
    if (pincelMariposaOverlapLocked) return;
    setPintarMariposaPos({
      x: (materialPositions.pincel.x + materialPositions.carton4.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.carton4.y) / 2,
    });
    setPincelMariposaOverlapLocked(true);
    setShowPintarMariposaAnim(true);
  }, [showMariposa2Ruta, mariposa2Terminada, mariposa2CasiLista, showPintarMariposaAnim, selectedPincelColor, showPincelMesa, showCarton4Mesa, pincelMariposaOverlapLocked, materialPositions.pincel.x, materialPositions.pincel.y, materialPositions.carton4.x, materialPositions.carton4.y]);
  // Resetear flag cuando se sale de la ruta o se cierra el rompecabezas
  useEffect(() => {
    if (!showMariposa2Ruta) setPegaSobreRollosAnimPlayed(false);
  }, [showMariposa2Ruta]);

  useEffect(() => {
    if (!showRompecabezasModal) return;
    setRompecabezasPool(shuffleArray([0, 1, 2, 3]));
    setRompecabezasBoard([null, null, null, null]);
    setSelectedPuzzlePiece(null);
    setRompecabezasCompletado(false);
  }, [showRompecabezasModal]);

  useEffect(() => {
    if (!showRompecabezasModal) return;
    const completo =
      rompecabezasBoard.length === ROMPECABEZAS_PIECE_COUNT &&
      rompecabezasBoard.every((piece, index) => piece === index);
    setRompecabezasCompletado(completo);
  }, [showRompecabezasModal, rompecabezasBoard]);

  useEffect(() => {
    if (!showRompecabezasModal || !rompecabezasCompletado) return;
    const timeoutId = window.setTimeout(() => {
      setShowRompecabezasModal(false);
      setMariposa2CasiLista(true);
      setShowPintaMariposaMsg(true);
    }, 1400);
    return () => window.clearTimeout(timeoutId);
  }, [showRompecabezasModal, rompecabezasCompletado]);

  const placePuzzlePiece = (slotIndex: number) => {
    if (selectedPuzzlePiece === null) return;
    if (rompecabezasBoard[slotIndex] !== null) return;

    setRompecabezasBoard(prev => {
      const next = [...prev];
      next[slotIndex] = selectedPuzzlePiece;
      return next;
    });
    setRompecabezasPool(prev => prev.filter(piece => piece !== selectedPuzzlePiece));
    setSelectedPuzzlePiece(null);
  };

  const removePuzzlePiece = (slotIndex: number) => {
    const piece = rompecabezasBoard[slotIndex];
    if (piece === null || rompecabezasCompletado) return;

    setRompecabezasBoard(prev => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
    setRompecabezasPool(prev => [...prev, piece]);
  };

  const getPuzzlePieceStyle = (pieceIndex: number) => {
    const pieceSize = 110;
    const x = (pieceIndex % 2) * pieceSize;
    const y = Math.floor(pieceIndex / 2) * pieceSize;
    return {
      backgroundImage: `url(${rompecabezaImg})`,
      backgroundSize: `${pieceSize * 2}px ${pieceSize * 2}px`,
      backgroundPosition: `-${x}px -${y}px`,
    };
  };

  const resetMaterialPosition = (key: MaterialKey) => {
    setMaterialPositions(prev => ({ ...prev, [key]: { ...DEFAULT_MATERIAL_POSITIONS[key] } }));
  };

  const hideMaterial = (key: MaterialKey) => {
    if (key === 'botella') setShowBotellaMesa(false);
    if (key === 'cd') setShowCdMesa(false);
    if (key === 'carton3') setShowCarton3Mesa(false);
    if (key === 'carton4') setShowCarton4Mesa(false);
    if (key === 'tijera') setShowTijeraMesa(false);
    if (key === 'pincel') setShowPincelMesa(false);
    if (key === 'pinturas') setShowPinturasMesa(false);
    if (key === 'pega') setShowPegaMesa(false);
  };

  const resetMesaYVolverInicioManualidades = () => {
    setShowReciclajeModal(false);
    setShowTutorialModal(false);
    setShowUtilesModal(false);
    setShowMariposaTutorialModal(false);
    setMariposaTutorialStep(0);
    setMariposaTutorialMode('normal');

    setShowBotellaMesa(false);
    setShowCdMesa(false);
    setShowCarton3Mesa(false);
    setShowCarton4Mesa(false);
    setShowTijeraMesa(false);
    setShowPincelMesa(false);
    setShowPinturasMesa(false);
    setShowPegaMesa(false);
    setMaterialPositions(DEFAULT_MATERIAL_POSITIONS);

    setShowMariposa2Ruta(false);
    setShowTijeraPicandoAnim(false);
    setShowPegaSobreRollosAnim(false);
    setShowPintarMariposaAnim(false);

    setMariposa2CorteCompleto(false);
    setMariposa2CasiLista(false);
    setMariposa2Finalizada(false);
    setMariposa2FinalColor(null);
    setMariposa2Terminada(false);

    setShowRompecabezasModal(false);
    setPegaSobreRollosAnimPlayed(false);
    setRompecabezasPool([]);
    setRompecabezasBoard([null, null, null, null]);
    setSelectedPuzzlePiece(null);
    setRompecabezasCompletado(false);

    setShowPincelColorModal(false);
    setSelectedPincelColor('default');
    setPincelPinturaOverlapLocked(false);
    setPincelMariposaOverlapLocked(false);

    setShowFinalizarPinturaModal(false);
    setShowPremioManualidades1Modal(false);
    setShowPintaMariposaMsg(false);

    navigate('/game/manualidades/play');
  };

  const isUtilesMaterial = (key: MaterialKey) => key === 'tijera' || key === 'pincel' || key === 'pinturas' || key === 'pega';

  const openMariposaTutorial = (mode: TutorialMode) => {
    setMariposaTutorialMode(mode);
    setMariposaTutorialStep(0);
    setShowTutorialModal(false);
    setShowUtilesModal(false);
    setShowReciclajeModal(false);
    setShowMariposaTutorialModal(true);
  };

  const getVisibleRect = (desktopRef: React.RefObject<HTMLButtonElement | null>, mobileRef?: React.RefObject<HTMLButtonElement | null>) => {
    const desktopRect = desktopRef.current?.getBoundingClientRect();
    if (desktopRect && desktopRect.width > 0 && desktopRect.height > 0) return desktopRect;
    const mobileRect = mobileRef?.current?.getBoundingClientRect();
    if (mobileRect && mobileRect.width > 0 && mobileRect.height > 0) return mobileRect;
    return null;
  };

  const handleMaterialPointerDown = (key: MaterialKey) => (event: React.PointerEvent<HTMLImageElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sceneRect = scene.getBoundingClientRect();
    const currentPos = materialPositions[key];
    const centerX = (currentPos.x / 100) * sceneRect.width;
    const centerY = (currentPos.y / 100) * sceneRect.height;

    dragMaterialRef.current = {
      key,
      offsetX: event.clientX - sceneRect.left - centerX,
      offsetY: event.clientY - sceneRect.top - centerY,
    };

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!dragMaterialRef.current) return;

      const localCenterX = moveEvent.clientX - sceneRect.left - dragMaterialRef.current.offsetX;
      const localCenterY = moveEvent.clientY - sceneRect.top - dragMaterialRef.current.offsetY;

      const x = Math.min(Math.max((localCenterX / sceneRect.width) * 100, 0), 100);
      const y = Math.min(Math.max((localCenterY / sceneRect.height) * 100, 0), 100);

      setMaterialPositions(prev => ({ ...prev, [key]: { x, y } }));
    };

    const handlePointerUp = (upEvent: PointerEvent) => {
      const dropRect = isUtilesMaterial(key)
        ? getVisibleRect(utilesDropRef, utilesDropMobileRef)
        : getVisibleRect(reciclajeDropRef);
      if (dropRect) {
        const insideDrop =
          upEvent.clientX >= dropRect.left &&
          upEvent.clientX <= dropRect.right &&
          upEvent.clientY >= dropRect.top &&
          upEvent.clientY <= dropRect.bottom;

        if (insideDrop) {
          hideMaterial(key);
          resetMaterialPosition(key);
        }
      }

      dragMaterialRef.current = null;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const [showFullScreenMariposa, setShowFullScreenMariposa] = useState(false);

  return (
    <div
      ref={sceneRef}
      className="min-h-screen w-full bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${manualidadesBg})` }}
    >
      <audio ref={audioRef} src={musicaManualidades} loop autoPlay style={{ display: 'none' }} />
      {/* Botón para volver al intro con estilo consistente */}
      <button
        onClick={resetMesaYVolverInicioManualidades}
        className="absolute top-4 left-4 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg shrink-0"
        style={{
          background: 'linear-gradient(180deg, hsl(30,90%,55%), hsl(30,80%,40%))',
          color: 'white',
          border: '3px solid hsl(30,70%,30%)'
        }}
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Botones de útiles y basura reciclable */}
      {/* Desktop: botones a los bordes, sin contenedor extra */}
      <button
        ref={reciclajeDropRef}
        className="hidden md:flex focus:outline-none absolute left-0 top-[60%] -translate-y-1/2 -translate-x-0 z-10"
        style={{ background: 'none', border: 'none', padding: 0, margin: 0, left: 0 }}
        onClick={() => setShowReciclajeModal(true)}
      >
        <img
          src={basuraReciclajeImg}
          alt="Basura reciclaje"
          className="max-w-xl w-[350px] h-auto transition-transform hover:scale-105 active:scale-95"
          style={{ border: 'none', boxShadow: 'none', padding: 0, background: 'none', margin: 0, display: 'block' }}
        />
      </button>
      <button
        className="hidden md:flex focus:outline-none absolute right-0 top-[60%] -translate-y-1/2 z-10"
        style={{ background: 'none', border: 'none', padding: 0, margin: 0 }}
        onClick={() => setShowUtilesModal(true)}
        ref={utilesDropRef}
      >
        <img
          src={utilesImg}
          alt="Útiles"
          className="max-w-xl w-[350px] h-auto transition-transform hover:scale-105 active:scale-95"
          style={{ border: 'none', boxShadow: 'none', padding: 0, background: 'none', margin: 0, display: 'block' }}
        />
      </button>
      <div className="block md:hidden">
        {/* Mobile: botones centrados como antes */}
        <div className="flex flex-col items-center justify-center gap-8 h-full w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <button
            className="focus:outline-none"
            style={{ background: 'none', border: 'none', padding: 0 }}
            onClick={() => setShowReciclajeModal(true)}
          >
            <img
              src={basuraReciclajeImg}
              alt="Basura reciclaje"
              className="max-w-xs w-[420px] h-auto transition-transform hover:scale-105 active:scale-95"
              style={{ border: 'none', boxShadow: 'none', padding: 0, background: 'none' }}
            />
          </button>
          <button
            className="focus:outline-none"
            style={{ background: 'none', border: 'none', padding: 0 }}
            onClick={() => setShowUtilesModal(true)}
            ref={utilesDropMobileRef}
          >
            <img
              src={utilesImg}
              alt="Útiles"
              className="max-w-xs w-[820px] h-auto transition-transform hover:scale-105 active:scale-95"
              style={{ border: 'none', boxShadow: 'none', padding: 0, background: 'none' }}
            />
          </button>
        </div>
      </div>

      {/* Decoración superior junto a la pizarra */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-start justify-center gap-6 w-full pt-8">
        <div className="flex flex-col items-center justify-center gap-3 md:gap-4">
          <div className="pointer-events-auto flex items-start justify-center gap-8 md:gap-10">
            <button
              className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => openMariposaTutorial('normal')}
              disabled={showMariposa2Ruta}
            >
              <img src={mariposa2Img} alt="Mariposa" className="w-24 md:w-28 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
            <button
              className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => openMariposaTutorial('color')}
              disabled={showMariposa2Ruta}
            >
              <img src={mariposaImg} alt="Mariposa de color" className="w-24 md:w-28 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
            <button
              className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => openMariposaTutorial('portaColores')}
              disabled={showMariposa2Ruta}
            >
              <img src={portaColoresImg} alt="Porta colores" className="w-32 md:w-36 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
          </div>
          <div className="pointer-events-auto flex items-start justify-center gap-8 md:gap-10 translate-x-20 md:translate-x-24">
            <button
              className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => openMariposaTutorial('maceta1')}
              disabled={showMariposa2Ruta}
            >
              <img src={maceta1Img} alt="Maceta" className="w-28 md:w-32 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
            <button
              className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => openMariposaTutorial('maceta2')}
              disabled={showMariposa2Ruta}
            >
              <img src={maceta2Img} alt="Maceta 2" className="w-28 md:w-32 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
          </div>
        </div>
        <button
          onClick={() => setShowTutorialModal(true)}
          className="pointer-events-auto px-5 py-2 rounded-xl font-extrabold text-sm md:text-base transition-transform hover:scale-105"
          style={{ background: 'hsl(48,95%,55%)', color: 'hsl(0,0%,10%)', border: '3px solid hsl(30,70%,35%)', fontFamily: "'Comic Sans MS', cursive", boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}
        >
          Tutorial
        </button>
      </div>

      {/* Modal de tutorial */}
      {showTutorialModal && !showMariposaTutorialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="relative flex flex-col items-center justify-center" style={{ width: 1200, height: 1200, transform: 'translateY(4%)' }}>
            <img
              src={ventanaIdeasImg}
              alt="Ventana ideas"
              className="absolute inset-0 w-full h-full object-contain z-0 select-none pointer-events-none"
              style={{ transform: 'scale(0.78)' }}
              draggable={false}
            />
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-40">
              <div className="flex flex-col items-center gap-6 mt-44">
                <div className="flex items-center justify-center gap-12">
                    <button
                      className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105"
                      onClick={() => openMariposaTutorial('color')}
                    >
                      <img src={mariposaImg} alt="Mariposa de color" className="w-48 h-48 object-contain" draggable={false} />
                    </button>
                    <button
                      className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105"
                      onClick={() => openMariposaTutorial('normal')}
                    >
                      <img src={mariposa2Img} alt="Mariposa 2" className="w-48 h-48 object-contain" draggable={false} />
                    </button>
                  </div>
                <div className="flex items-center justify-center gap-10">
                    <button
                      className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105"
                      onClick={() => openMariposaTutorial('maceta1')}
                    >
                      <img src={macetaImg} alt="Maceta" className="w-48 h-48 object-contain" draggable={false} />
                    </button>
                  <button
                    className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105"
                    onClick={() => openMariposaTutorial('maceta2')}
                  >
                    <img src={maceta2Img} alt="Maceta 2" className="w-48 h-48 object-contain" draggable={false} />
                  </button>
                  <button
                    className="bg-transparent p-0 m-0 border-none transition-transform hover:scale-105"
                    onClick={() => openMariposaTutorial('portaColores')}
                  >
                    <img src={portaColoresImg} alt="Porta colores" className="w-48 h-48 object-contain" draggable={false} />
                  </button>
                </div>
              </div>
              <button
                onClick={() => setShowTutorialModal(false)}
                className="mb-48 px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ventana tutorial mariposa con pasos */}
      {showMariposaTutorialModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50">
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-10 py-16">
              <img
                src={
                  mariposaTutorialMode === 'maceta1'
                    ? TUTORIAL_MACETA1_STEPS[mariposaTutorialStep]
                    : mariposaTutorialMode === 'maceta2'
                    ? TUTORIAL_MACETA2_STEPS[mariposaTutorialStep]
                    : mariposaTutorialMode === 'portaColores'
                    ? TUTORIAL_PORTA_COLORES_STEPS[mariposaTutorialStep]
                    : mariposaTutorialMode === 'color'
                    ? TUTORIAL_MARIPOSA_COLOR_STEPS[mariposaTutorialStep]
                    : TUTORIAL_MARIPOSA_STEPS[mariposaTutorialStep]
                }
                alt={
                  mariposaTutorialMode === 'maceta1'
                    ? `Tutorial maceta 1 parte ${mariposaTutorialStep + 1}`
                    : mariposaTutorialMode === 'maceta2'
                    ? `Tutorial maceta de gato parte ${mariposaTutorialStep + 1}`
                    : mariposaTutorialMode === 'portaColores'
                    ? `Tutorial porta colores parte ${mariposaTutorialStep + 1}`
                    : mariposaTutorialMode === 'color'
                    ? `Tutorial mariposa de color parte ${mariposaTutorialStep + 1}`
                    : `Tutorial mariposa 2 parte ${mariposaTutorialStep + 1}`
                }
                className="w-[8000px] max-w-[95vw] h-[5000px] max-h-[80vh] object-contain select-none"
                draggable={false}
              />

              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={() => {
                    if (mariposaTutorialStep === 0) {
                      setShowMariposaTutorialModal(false);
                      setShowTutorialModal(true);
                      return;
                    }
                    setMariposaTutorialStep(prev => Math.max(prev - 1, 0));
                  }}
                  className="px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                  style={{ fontFamily: "'Comic Sans MS', cursive" }}
                >
                  Detras
                </button>
                {(mariposaTutorialMode === 'normal' && mariposaTutorialStep === TUTORIAL_MARIPOSA_STEPS.length - 1) ? (
                  <button
                    onClick={() => {
                      setShowMariposaTutorialModal(false);
                      setMariposa2CorteCompleto(false);
                      setMariposa2CasiLista(false);
                      setMariposa2Finalizada(false);
                      setMariposa2FinalColor(null);
                      setShowFinalizarPinturaModal(false);
                      setShowPremioManualidades1Modal(false);
                      setMariposa2Terminada(false);
                      setShowPintarMariposaAnim(false);
                      setShowTijeraPicandoAnim(false);
                      setSelectedPincelColor('default');
                      setShowPincelColorModal(false);
                      setPincelPinturaOverlapLocked(false);
                      setPincelMariposaOverlapLocked(false);
                      setShowMariposa2Ruta(true);
                    }}
                    className="px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800"
                    style={{ fontFamily: "'Comic Sans MS', cursive" }}
                  >
                    Comenzar
                  </button>
                ) : (
                  <button
                    onClick={() => setMariposaTutorialStep(prev => Math.min(prev + 1, TUTORIAL_MARIPOSA_STEPS.length - 1))}
                    disabled={mariposaTutorialStep === TUTORIAL_MARIPOSA_STEPS.length - 1}
                    className="px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed bg-green-600 text-white border-2 border-green-800"
                    style={{ fontFamily: "'Comic Sans MS', cursive" }}
                  >
                    Adelante
                  </button>
                )}
              </div>
          </div>
        </div>
      )}

      {/* Ruta Mariposa 2: mensaje superior */}
      {showMariposa2Ruta && (
        <div className="absolute top-0 left-0 w-full z-50">
          <div className="flex flex-col items-center gap-2">
            <div className="bg-yellow-200 text-brown-900 font-extrabold text-2xl md:text-3xl px-8 py-4 rounded-b-2xl shadow-lg border-b-4 border-yellow-400 mt-2" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Manualidad mariposa de rollos de papel
            </div>
            {mariposa2CorteCompleto && !showPintaMariposaMsg && (
              <div className="bg-white/95 text-amber-900 font-extrabold text-base md:text-xl px-6 py-3 rounded-xl shadow-lg border-2 border-amber-400" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                Ahora une las piezzas con la pega
              </div>
            )}
            {showPintaMariposaMsg && (
              <div className="bg-white/95 text-green-800 font-extrabold text-base md:text-xl px-6 py-3 rounded-xl shadow-lg border-2 border-green-400" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                Ahora pinta la mariposa
              </div>
            )}
          </div>
          <button
            onClick={() => {
              setShowPintaMariposaMsg(false);
              resetMesaYVolverInicioManualidades();
            }}
            className="absolute top-4 right-8 px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800 shadow-lg"
            style={{ fontFamily: "'Comic Sans MS', cursive" }}
          >
            Regresar
          </button>
        </div>
      )}
      {/* Mesa de trabajo como referencia visual */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
        <img
          src={mesaImg}
          alt="Mesa de trabajo"
          className="w-[88vw] max-w-[1600px] h-auto object-contain"
          style={{ transform: 'translateY(100%)' }}
          draggable={false}
        />
      </div>

      {/* Modal de material reciclable simple */}
      {showReciclajeModal && !showMariposaTutorialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="relative flex flex-col items-center justify-center" style={{ width: 1200, height: 1200 }}>
            <img
              src={ventanaReciclableImg}
              alt="Ventana reciclable"
              className="absolute inset-0 w-full h-full object-contain z-0 select-none pointer-events-none"
              style={{ borderRadius: '1.5rem' }}
              draggable={false}
            />
            <div className="relative z-10 w-full flex flex-col items-center">
              <div className="grid grid-cols-2 gap-x-12 gap-y-12 mb-6 mt-8">
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowBotellaMesa(true);
                    resetMaterialPosition('botella');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={reciclajeBotellaImg} alt="Reciclaje botella" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowCdMesa(true);
                    resetMaterialPosition('cd');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={reciclajeCdImg} alt="Reciclaje CD" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowCarton3Mesa(true);
                    resetMaterialPosition('carton3');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={cartonBoton3Img} alt="Cartón botón 3" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowCarton4Mesa(true);
                    resetMaterialPosition('carton4');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={cartonBoton4Img} alt="Cartón botón 4" className="w-44 h-44 object-contain" />
                </button>
              </div>
              <button
                onClick={() => setShowReciclajeModal(false)}
                className="-mt-16 px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Imagen sobre la mesa al presionar el botón 1 */}
      {showBotellaMesa && (
        <img
          src={reciclajeBotellaImg}
          alt="Reciclaje botella sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.botella.x}%`, top: `${materialPositions.botella.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('botella')}
          draggable={false}
        />
      )}
      {showCdMesa && (
        <img
          src={reciclajeCdImg}
          alt="Reciclaje CD sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.cd.x}%`, top: `${materialPositions.cd.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('cd')}
          draggable={false}
        />
      )}
      {showCarton3Mesa && (
        <img
          src={cartonBoton3Img}
          alt="Cartón botón 3 sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.carton3.x}%`, top: `${materialPositions.carton3.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('carton3')}
          draggable={false}
        />
      )}
      {showCarton4Mesa && (
        <img
          src={
            showMariposa2Ruta && mariposa2Finalizada && mariposa2FinalColor
              ? MARIPOSA_FINAL_BY_PINCEL[mariposa2FinalColor]
              : showMariposa2Ruta && mariposa2CasiLista
              ? mariposaCasiListaImg
              : showMariposa2Ruta && mariposa2CorteCompleto
              ? rollosCortadosImg
              : cartonBoton4Img
          }
          alt="Cartón botón 4 sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.carton4.x}%`, top: `${materialPositions.carton4.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('carton4')}
          draggable={false}
        />
      )}
      {showTijeraMesa && (
        <img
          src={tijeraImg}
          alt="Tijera sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.tijera.x}%`, top: `${materialPositions.tijera.y}%`, transform: 'translate(-50%, -50%)', width: 140, height: 'auto', maxHeight: 200 }}
          onPointerDown={handleMaterialPointerDown('tijera')}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && showTijeraPicandoAnim && (
        <img
          src={tijeraPicandoGif}
          alt="Tijera picando cartón"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${tijeraPicandoPos.x}%`,
            top: `${tijeraPicandoPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showPincelMesa && (
        <img
          src={selectedPincelColor === 'default' ? pincelImg : PINCEL_COLOR_IMAGE[selectedPincelColor]}
          alt="Pincel sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.pincel.x}%`, top: `${materialPositions.pincel.y}%`, transform: 'translate(-50%, -50%)', width: 140, height: 'auto', maxHeight: 200 }}
          onPointerDown={handleMaterialPointerDown('pincel')}
          draggable={false}
        />
      )}
      {showPincelColorModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 relative border-4 border-amber-300">
            <h3 className="text-center text-2xl font-extrabold text-amber-900 mb-4" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Elige un color para el pincel
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {PINCEL_COLOR_OPTIONS.map(option => (
                <button
                  key={option.key}
                  onClick={() => {
                    setSelectedPincelColor(option.key);
                    setShowPincelColorModal(false);
                  }}
                  className="rounded-xl border-2 border-amber-300 px-3 py-3 font-bold text-sm md:text-base text-amber-900 hover:scale-105 transition-transform bg-amber-50"
                >
                  <span className="inline-block w-4 h-4 rounded-full mr-2 align-middle" style={{ backgroundColor: option.swatch }} />
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {showPinturasMesa && (
        <img
          src={pinturasAlFrioImg}
          alt="Pinturas al frio sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.pinturas.x}%`, top: `${materialPositions.pinturas.y}%`, transform: 'translate(-50%, -50%)', width: 140, height: 'auto', maxHeight: 200 }}
          onPointerDown={handleMaterialPointerDown('pinturas')}
          draggable={false}
        />
      )}
      {showPegaMesa && (
        <img
          src={pegaImg}
          alt="Pega sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.pega.x}%`, top: `${materialPositions.pega.y}%`, transform: 'translate(-50%, -50%)', width: 140, height: 'auto', maxHeight: 200 }}
          onPointerDown={handleMaterialPointerDown('pega')}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && showPegaSobreRollosAnim && (
        <img
          src={pegaSobreRollosGif}
          alt="Pega sobre rollos cortados"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pegaSobreRollosPos.x}%`,
            top: `${pegaSobreRollosPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && showPintarMariposaAnim && (
        <img
          src={pintarMariposaGif}
          alt="Pintando mariposa"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pintarMariposaPos.x}%`,
            top: `${pintarMariposaPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {/* Modal rompecabezas rollos cortados */}
      {showRompecabezasModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center gap-5 relative w-full max-w-4xl">
            <div className="text-xl md:text-2xl font-extrabold text-amber-900 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¡Arma la mariposa con el rompecabezas!
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="bg-amber-50 rounded-xl border-2 border-amber-300 p-4">
                <div className="text-amber-900 font-bold mb-3 text-center">Piezas</div>
                <div className="grid grid-cols-2 gap-1 place-items-center min-h-[250px]">
                  {rompecabezasPool.map(piece => (
                    <button
                      key={`pool-${piece}`}
                      onClick={() => setSelectedPuzzlePiece(piece)}
                      className={`w-[110px] h-[110px] rounded-lg border-2 transition-transform hover:scale-105 ${selectedPuzzlePiece === piece ? 'border-blue-600 ring-2 ring-blue-300' : 'border-amber-300'}`}
                      style={getPuzzlePieceStyle(piece)}
                      aria-label={`Pieza ${piece + 1}`}
                    />
                  ))}
                  {rompecabezasPool.length === 0 && (
                    <div className="col-span-2 text-amber-700 text-center text-sm">No quedan piezas sueltas.</div>
                  )}
                </div>
              </div>

              <div className="bg-green-50 rounded-xl border-2 border-green-300 p-4">
                <div className="text-green-900 font-bold mb-3 text-center">Tablero</div>
                <div className="grid grid-cols-2 grid-rows-2 gap-0 w-[220px] h-[220px] mx-auto overflow-hidden">
                  {rompecabezasBoard.map((piece, slotIndex) => (
                    <button
                      key={`slot-${slotIndex}`}
                      onClick={() => (piece === null ? placePuzzlePiece(slotIndex) : removePuzzlePiece(slotIndex))}
                      className={`w-full h-full m-0 p-0 ${piece === null ? 'border border-dashed border-green-400 bg-white/70 rounded-sm' : 'border-0 rounded-none'}`}
                      style={piece === null ? undefined : getPuzzlePieceStyle(piece)}
                      aria-label={`Espacio ${slotIndex + 1}`}
                    >
                      {piece === null && <span className="text-green-700 text-xs">Coloca aquí</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {rompecabezasCompletado ? (
              <div className="text-green-700 font-extrabold text-lg" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                ¡Exelente! Volviendo a la mesa...
              </div>
            ) : (
              <div className="text-amber-800 text-sm text-center">
                Selecciona una pieza y luego toca un espacio del tablero.
              </div>
            )}
          </div>
        </div>
      )}
      {/* Modal de útiles */}
      {showUtilesModal && !showMariposaTutorialModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="relative flex flex-col items-center justify-center" style={{ width: 1200, height: 1200 }}>
            <img src={ventanaUtilesEscolaresImg} alt="Ventana Útiles Escolares" className="absolute inset-0 w-full h-full object-contain z-0 select-none pointer-events-none" draggable={false} />
            <div className="relative z-10 grid grid-cols-2 gap-x-12 gap-y-12 mb-6">
              <button
                className="mt-14 bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowTijeraMesa(true);
                  resetMaterialPosition('tijera');
                  setShowUtilesModal(false);
                }}
              >
                <img src={tijeraImg} alt="Tijera" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="mt-14 bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPincelMesa(true);
                  resetMaterialPosition('pincel');
                  setShowUtilesModal(false);
                }}
              >
                <img src={pincelImg} alt="Pincel" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPinturasMesa(true);
                  resetMaterialPosition('pinturas');
                  setShowUtilesModal(false);
                }}
              >
                <img src={pinturasAlFrioImg} alt="Pinturas al Frío" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPegaMesa(true);
                  resetMaterialPosition('pega');
                  setShowUtilesModal(false);
                }}
              >
                <img src={pegaImg} alt="Pega" className="w-44 h-44 object-contain" />
              </button>
            </div>
            <button
              onClick={() => setShowUtilesModal(false)}
              className="relative z-10 -mt-16 px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
              style={{ fontFamily: "'Comic Sans MS', cursive" }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
      {showFinalizarPinturaModal && (
        <div className="fixed inset-0 z-[112] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-4 border-amber-300">
            <h3 className="text-center text-2xl font-extrabold text-amber-900 mb-2" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¿Ya terminaste tu mariposa?
            </h3>
            <p className="text-center text-amber-800 mb-6">
              Si eliges "No", puedes seguir pintando y cambiando colores.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => {
                  setShowFinalizarPinturaModal(false);
                  setMariposa2Terminada(true);
                  setShowPremioManualidades1Modal(true);
                }}
              >
                Si
              </button>
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => {
                  setShowFinalizarPinturaModal(false);
                  setMariposa2Terminada(false);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showPremioManualidades1Modal && (
        <div className="fixed inset-0 z-[113] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-4 border-yellow-400 flex flex-col items-center gap-4">
            <div className="text-3xl font-extrabold text-green-700 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¡Felicitaciones!
            </div>
            <div className="text-amber-900 font-bold text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Ganaste el premio de Manualidades 1
            </div>
            <img
              src={premioManualidades1Img}
              alt="Premio manualidades 1"
              className="w-[280px] md:w-[360px] h-auto object-contain"
              draggable={false}
            />
            <button
              className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
              style={{ fontFamily: "'Comic Sans MS', cursive" }}
              onClick={resetMesaYVolverInicioManualidades}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManualidadesGame;
