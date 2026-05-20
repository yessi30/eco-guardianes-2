import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { ArrowLeft } from 'lucide-react';

import gameBg from '@/assets/game-bg-river.png';
import binOrganico from '@/assets/bin-organico.png';
import binPlastico from '@/assets/bin-plastico.png';
import binVidrio from '@/assets/bin-vidrio.png';
import binPapel from '@/assets/bin-papel.png';
import binMetal from '@/assets/bin-metal.png';
import capybaraImg from '@/assets/capybara.png';
import riverMusic from '@/assets/musica rio.mp4';
import winSound from '@/assets/ganaste.mp4';

type BinType = 'organico' | 'plastico' | 'vidrio' | 'papel' | 'metal';

interface WasteItem {
  id: number;
  name: string;
  emoji: string;
  image: string;
  bin: BinType;
}

interface WasteSeed {
  name: string;
  emoji: string;
  image: string;
}

const wasteImages = {
  organicBanana: new URL('../assets/banana (organico).png', import.meta.url).href,
  organicApple: new URL('../assets/manzana (organico).png', import.meta.url).href,
  plasticBottle: new URL('../assets/botella aplastada(plastico).png', import.meta.url).href,
  plasticBag: new URL('../assets/bolsa (plastico).png', import.meta.url).href,
  glassBottle: new URL('../assets/botella rota (vidrio).png', import.meta.url).href,
  glassSheet: new URL('../assets/lamina vidrio (vidrio).png', import.meta.url).href,
  paperNewspaper: new URL('../assets/periodico (papel).png', import.meta.url).href,
  paperBox: new URL('../assets/caja (papel).png', import.meta.url).href,
  metalCan: new URL('../assets/lata (metal).png', import.meta.url).href,
  metalTunaCan: new URL('../assets/lata atun(metal).png', import.meta.url).href,
};

interface FloatingItem extends WasteItem {
  x: number;
  y: number;
  speed: number;
  isDragging: boolean;
  removed: boolean;
  spawnDelay: number;
  spawned: boolean;
  originalX: number;
}

const wasteByType: Record<BinType, WasteSeed[]> = {
  organico: [
    { name: 'Cáscara de banana', emoji: '🍌', image: wasteImages.organicBanana },
    { name: 'Manzana mordida', emoji: '🍎', image: wasteImages.organicApple },
  ],
  plastico: [
    { name: 'Botella plástica', emoji: '🧴', image: wasteImages.plasticBottle },
    { name: 'Bolsa plástica', emoji: '🛍️', image: wasteImages.plasticBag },
  ],
  vidrio: [
    { name: 'Botella de vidrio', emoji: '🍾', image: wasteImages.glassBottle },
    { name: 'Frasco', emoji: '🫙', image: wasteImages.glassSheet },
  ],
  papel: [
    { name: 'Periódico', emoji: '📰', image: wasteImages.paperNewspaper },
    { name: 'Caja de cartón', emoji: '📦', image: wasteImages.paperBox },
  ],
  metal: [
    { name: 'Lata de refresco', emoji: '🥫', image: wasteImages.metalCan },
    { name: 'Tornillo', emoji: '🔩', image: wasteImages.metalTunaCan },
  ],
};

const binImages: Record<BinType, string> = {
  organico: binOrganico,
  plastico: binPlastico,
  vidrio: binVidrio,
  papel: binPapel,
  metal: binMetal,
};

const LEVEL_TARGETS = [10, 20, 30] as const;
const SPAWN_STEP_MS = 1200;
const ESCAPE_PENALTY_POINTS = 30;
const MAX_ACTIVE_FLOATERS = 8;
const ITEM_MIN_X_GAP = 6;
const ITEM_PUSH_Y = 1.4;
const LEVEL_PRIZE_IMAGES = [
  new URL('../assets/premio guardianes de rio 1.png', import.meta.url).href,
  new URL('../assets/premio guardianes de rio 2.png', import.meta.url).href,
  new URL('../assets/premio guardianes de rio 3.png', import.meta.url).href,
] as const;

interface LevelCompleteState {
  levelNumber: number;
  prizeImage: string;
  isFinal: boolean;
}

// River curve - starts lower matching the background illustration
function riverY(x: number): number {
  const t = x / 100;
  // Starts at ~32% (lower) and ends at ~58%
  const base = 32 + t * 26;
  const sCurve = Math.sin(t * Math.PI * 1.3) * 5;
  const wobble = Math.sin(t * Math.PI * 2.8) * 2;
  return base + sCurve + wobble;
}

function riverHalfWidth(x: number): number {
  const t = x / 100;
  return 4 + Math.sin(t * Math.PI) * 5;
}

function buildAllItems(itemsToClean: number): FloatingItem[] {
  const items: FloatingItem[] = [];
  const wastePool: Array<{ bin: BinType; waste: WasteSeed }> = [];
  const types: BinType[] = ['organico', 'plastico', 'vidrio', 'papel', 'metal'];

  for (const type of types) {
    for (const w of wasteByType[type]) {
      wastePool.push({ bin: type, waste: w });
    }
  }

  for (let id = 0; id < itemsToClean; id++) {
    const seed = wastePool[Math.floor(Math.random() * wastePool.length)];
    const startX = -10 + Math.random() * 6;
    const yOffset = (Math.random() - 0.5) * 2.5;

    items.push({
      id,
      name: seed.waste.name,
      emoji: seed.waste.emoji,
      image: seed.waste.image,
      bin: seed.bin,
      x: startX,
      y: riverY(0) + yOffset,
      speed: 0.45 + Math.random() * 0.35,
      isDragging: false,
      removed: false,
      spawnDelay: (id + 1) * SPAWN_STEP_MS + Math.random() * 700,
      spawned: false,
      originalX: startX,
    });
  }

  // Shuffle spawn order
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmpDelay = items[i].spawnDelay;
    items[i].spawnDelay = items[j].spawnDelay;
    items[j].spawnDelay = tmpDelay;
  }

  return items;
}

const RecyclingGame = () => {
  const navigate = useNavigate();
  const { addScore, completeLevel, addAchievement } = useGame();
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [items, setItems] = useState<FloatingItem[]>(() => buildAllItems(LEVEL_TARGETS[0]));
  const [score, setScore] = useState(0);
  const [trashCounter, setTrashCounter] = useState(0);
  const [cleaned, setCleaned] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [levelComplete, setLevelComplete] = useState<LevelCompleteState | null>(null);
  const [showPrizePreview, setShowPrizePreview] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef(Date.now());
  const animRef = useRef<number>(0);
  const lastFrameTimeRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicStartedRef = useRef(false);
  const pauseStartedAtRef = useRef<number | null>(null);
  const wasMusicPlayingBeforePauseRef = useRef(false);
  const dragRef = useRef<{ id: number; offsetX: number; offsetY: number } | null>(null);
  const dragFrameRef = useRef<number | null>(null);
  const pendingDragPosRef = useRef<{ x: number; y: number } | null>(null);
  const binRefs = useRef<Record<BinType, HTMLDivElement | null>>({
    organico: null, plastico: null, vidrio: null, papel: null, metal: null,
  });
  const currentTarget = LEVEL_TARGETS[currentLevelIndex];
  const isLastLevel = currentLevelIndex === LEVEL_TARGETS.length - 1;
  const levelBadgeText = currentLevelIndex === 0
    ? 'Nivel 1'
    : currentLevelIndex === 1
      ? 'Nivel 2'
      : 'Nivel 3';

  useEffect(() => {
    // Keep counter aligned with removed items in case events happen out of order.
    const removedCount = items.filter(item => item.removed).length;
    if (removedCount !== cleaned) {
      setCleaned(removedCount);
    }
  }, [items, cleaned]);

  const startBackgroundMusic = useCallback(() => {
    if (musicStartedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;
    musicStartedRef.current = true;
    audio.play().catch(() => {
      musicStartedRef.current = false;
    });
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (isPaused) {
      pauseStartedAtRef.current = Date.now();
      wasMusicPlayingBeforePauseRef.current = Boolean(audio && !audio.paused);
      audio?.pause();
      dragRef.current = null;
      return;
    }

    if (pauseStartedAtRef.current !== null) {
      const pausedMs = Date.now() - pauseStartedAtRef.current;
      startTimeRef.current += pausedMs;
      pauseStartedAtRef.current = null;
    }

    if (wasMusicPlayingBeforePauseRef.current) {
      audio?.play().catch(() => {});
    }
    wasMusicPlayingBeforePauseRef.current = false;
  }, [isPaused]);

  useEffect(() => {
    const audio = new Audio(riverMusic);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    audio.play()
      .then(() => {
        musicStartedRef.current = true;
      })
      .catch(() => {
        musicStartedRef.current = false;
      });

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
      musicStartedRef.current = false;
    };
  }, []);

  // Check level completion / game completion
  useEffect(() => {
    if (cleaned < currentTarget || gameOver || levelComplete) return;

    const levelNumber = currentLevelIndex + 1;
    const levelResult: LevelCompleteState = {
      levelNumber,
      prizeImage: LEVEL_PRIZE_IMAGES[currentLevelIndex],
      isFinal: isLastLevel,
    };

    audioRef.current?.pause();
    musicStartedRef.current = false;

    const winAudio = new Audio(winSound);
    winAudio.volume = 0.6;
    winAudio.play().catch(() => {
      // Ignorar bloqueo de reproduccion del navegador
    });

    addAchievement(`rio_prize_${levelNumber}`);

    if (!isLastLevel) {
      setLevelComplete(levelResult);
      return;
    }

    addScore(score);
    completeLevel('reciclaje');
    addAchievement('perfect_recycler');
    setLevelComplete(levelResult);
  }, [cleaned, currentTarget, gameOver, isLastLevel, currentLevelIndex, addScore, score, completeLevel, addAchievement, levelComplete]);

  const goToNextLevel = useCallback(() => {
    if (!levelComplete || levelComplete.isFinal) return;
    const nextLevelIndex = currentLevelIndex + 1;
    setCurrentLevelIndex(nextLevelIndex);
    setTrashCounter(0);
    setCleaned(0);
    setFeedback(null);
    setLevelComplete(null);
    dragRef.current = null;
    startTimeRef.current = Date.now();
    setItems(buildAllItems(LEVEL_TARGETS[nextLevelIndex]));

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play()
        .then(() => {
          musicStartedRef.current = true;
        })
        .catch(() => {
          musicStartedRef.current = false;
        });
    }
  }, [currentLevelIndex, levelComplete]);

  const goToMap = useCallback(() => {
    if (levelComplete && !levelComplete.isFinal) {
      addScore(score);
    }
    navigate('/map');
  }, [levelComplete, addScore, score, navigate]);

  const flushDragPosition = useCallback(() => {
    dragFrameRef.current = null;
    if (!dragRef.current || !pendingDragPosRef.current) return;

    const { x, y } = pendingDragPosRef.current;
    const id = dragRef.current.id;
    pendingDragPosRef.current = null;

    setItems(prev => prev.map(i => (i.id === id ? { ...i, x, y } : i)));
  }, []);

  // Animation loop
  useEffect(() => {
    if (gameOver || levelComplete || showPrizePreview || isPaused) return;
    const animate = (timestamp: number) => {
      // 30 FPS para reducir carga cuando hay muchas basuras visibles
      if (timestamp - lastFrameTimeRef.current < 33) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }
      lastFrameTimeRef.current = timestamp;

      const elapsed = Date.now() - startTimeRef.current;
      setItems(prev => {
        let escapedCount = 0;
        let activeCount = prev.filter(item => item.spawned && !item.removed).length;
        let nextItems = prev.map(item => {
          if (item.removed || item.isDragging) return item;
          if (!item.spawned && elapsed >= item.spawnDelay && activeCount < MAX_ACTIVE_FLOATERS) {
            activeCount += 1;
            return { ...item, spawned: true, x: -10 };
          }
          if (!item.spawned) return item;
          const newX = item.x + item.speed * 0.15;
          if (newX > 110) {
            escapedCount += 1;
            const yOffset = (Math.random() - 0.5) * 3.5;
            activeCount = Math.max(0, activeCount - 1);
            return {
              ...item,
              spawned: false,
              x: -10,
              y: riverY(0) + yOffset,
              originalX: -10,
              spawnDelay: elapsed + SPAWN_STEP_MS + Math.random() * 900,
            };
          }
          const targetY = riverY(Math.max(0, Math.min(100, newX)));
          const halfW = riverHalfWidth(newX);
          const currentOffset = item.y - riverY(Math.max(0, Math.min(100, item.x)));
          const clampedOffset = Math.max(-halfW, Math.min(halfW, currentOffset));
          const newY = targetY + clampedOffset;
          return { ...item, x: newX, y: newY, originalX: newX };
        });

        // Evita que objetos flotantes se superpongan y dificulte agarrarlos.
        const activeIndexes = nextItems
          .map((item, index) => ({ item, index }))
          .filter(({ item }) => item.spawned && !item.removed && !item.isDragging)
          .sort((a, b) => a.item.x - b.item.x);

        for (let i = 1; i < activeIndexes.length; i++) {
          const prevIdx = activeIndexes[i - 1].index;
          const currIdx = activeIndexes[i].index;
          const prevItem = nextItems[prevIdx];
          const currItem = nextItems[currIdx];
          const gapX = currItem.x - prevItem.x;

          if (gapX < ITEM_MIN_X_GAP) {
            const adjustedX = Math.min(110, prevItem.x + ITEM_MIN_X_GAP);
            const riverCenterY = riverY(Math.max(0, Math.min(100, adjustedX)));
            const halfW = Math.max(0.8, riverHalfWidth(adjustedX) - 0.5);
            const currentOffset = currItem.y - riverCenterY;
            const pushDir = i % 2 === 0 ? 1 : -1;
            const adjustedOffset = Math.max(-halfW, Math.min(halfW, currentOffset + pushDir * ITEM_PUSH_Y));

            nextItems[currIdx] = {
              ...currItem,
              x: adjustedX,
              y: riverCenterY + adjustedOffset,
            };
          }
        }

        if (escapedCount > 0) {
          setScore(prevScore => Math.max(0, prevScore - escapedCount * ESCAPE_PENALTY_POINTS));
        }

        return nextItems;
      });
      animRef.current = requestAnimationFrame(animate);
    };
    lastFrameTimeRef.current = 0;
    animRef.current = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animRef.current);
      if (dragFrameRef.current) {
        cancelAnimationFrame(dragFrameRef.current);
        dragFrameRef.current = null;
      }
      pendingDragPosRef.current = null;
    };
  }, [gameOver, levelComplete, showPrizePreview, isPaused]);

  const checkDrop = useCallback((itemId: number, clientX: number, clientY: number) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    let droppedOnBin: BinType | null = null;
    for (const [type, el] of Object.entries(binRefs.current)) {
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        droppedOnBin = type as BinType;
        break;
      }
    }

    if (droppedOnBin) {
      const isCorrect = item.bin === droppedOnBin;
      if (isCorrect) {
        setTrashCounter(prev => prev + 1);
        setCleaned(prev => prev + 1);
        setScore(prev => prev + 100);
        setFeedback('correct');
        setItems(prev => prev.map(i => i.id === itemId ? { ...i, removed: true, isDragging: false } : i));
      } else {
        setFeedback('wrong');
        setScore(s => Math.max(0, s - 50));
        const returnX = item.originalX;
        const returnY = riverY(Math.max(0, Math.min(100, returnX))) + (Math.random() - 0.5) * 3.5;
        setItems(prev => prev.map(i => i.id === itemId ? { ...i, isDragging: false, x: returnX, y: returnY } : i));
      }
      setTimeout(() => setFeedback(null), 900);
    } else {
      const returnX = item.originalX;
      const returnY = riverY(Math.max(0, Math.min(100, returnX))) + (Math.random() - 0.5) * 3.5;
      setItems(prev => prev.map(i => i.id === itemId ? { ...i, isDragging: false, x: returnX, y: returnY } : i));
    }
  }, [items]);

  // Mouse handlers
  const handleMouseDown = (e: React.MouseEvent, itemId: number) => {
    if (levelComplete || showPrizePreview || isPaused) return;
    startBackgroundMusic();
    e.preventDefault();
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    const itemPxX = (item.x / 100) * rect.width;
    const itemPxY = (item.y / 100) * rect.height;
    dragRef.current = { id: itemId, offsetX: e.clientX - rect.left - itemPxX, offsetY: e.clientY - rect.top - itemPxY };
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, isDragging: true } : i));
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const newX = ((e.clientX - rect.left - dragRef.current.offsetX) / rect.width) * 100;
    const newY = ((e.clientY - rect.top - dragRef.current.offsetY) / rect.height) * 100;
    pendingDragPosRef.current = { x: newX, y: newY };

    if (!dragFrameRef.current) {
      dragFrameRef.current = requestAnimationFrame(flushDragPosition);
    }
  }, [flushDragPosition]);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (dragFrameRef.current) {
      cancelAnimationFrame(dragFrameRef.current);
      dragFrameRef.current = null;
    }
    flushDragPosition();
    if (!dragRef.current) return;
    checkDrop(dragRef.current.id, e.clientX, e.clientY);
    dragRef.current = null;
  }, [checkDrop, flushDragPosition]);

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent, itemId: number) => {
    if (levelComplete || showPrizePreview || isPaused) return;
    startBackgroundMusic();
    const touch = e.touches[0];
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    const itemPxX = (item.x / 100) * rect.width;
    const itemPxY = (item.y / 100) * rect.height;
    dragRef.current = { id: itemId, offsetX: touch.clientX - rect.left - itemPxX, offsetY: touch.clientY - rect.top - itemPxY };
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, isDragging: true } : i));
  };

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!dragRef.current || !containerRef.current) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const newX = ((touch.clientX - rect.left - dragRef.current.offsetX) / rect.width) * 100;
    const newY = ((touch.clientY - rect.top - dragRef.current.offsetY) / rect.height) * 100;
    pendingDragPosRef.current = { x: newX, y: newY };

    if (!dragFrameRef.current) {
      dragFrameRef.current = requestAnimationFrame(flushDragPosition);
    }
  }, [flushDragPosition]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (dragFrameRef.current) {
      cancelAnimationFrame(dragFrameRef.current);
      dragFrameRef.current = null;
    }
    flushDragPosition();
    if (!dragRef.current) return;
    const touch = e.changedTouches[0];
    checkDrop(dragRef.current.id, touch.clientX, touch.clientY);
    dragRef.current = null;
  }, [checkDrop, flushDragPosition]);

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: `url(${gameBg}) center/cover` }}>
        <div className="bg-white/95 rounded-3xl p-8 text-center max-w-sm mx-4" style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}>
          <h2 className="text-3xl font-extrabold mb-2" style={{ color: 'hsl(215,70%,45%)' }}>
            🎉 ¡Río Limpio!
          </h2>
          <div className="text-6xl my-4">🏆</div>
          <p className="text-xl font-bold mb-2">Basura en contenedores: {trashCounter}</p>
          <p className="text-2xl font-extrabold mb-6">
            Puntuación: <span style={{ color: score >= 0 ? 'hsl(145,60%,35%)' : 'hsl(0,70%,50%)' }}>{score}</span>
          </p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/map')} className="game-button-secondary">MAPA</button>
            <button onClick={() => navigate('/prizes')} className="game-button">PREMIOS</button>
          </div>
        </div>
      </div>
    );
  }

  const bins: { type: BinType; label: string }[] = [
    { type: 'organico', label: 'Organico' },
    { type: 'plastico', label: 'plastico' },
    { type: 'vidrio', label: 'Vidrio' },
    { type: 'papel', label: 'Papel' },
    { type: 'metal', label: 'Metal' },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden select-none"
      style={{ background: `url(${gameBg}) center/cover`, touchAction: 'none' }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top HUD */}
      <div className="absolute top-2 left-2 right-2 z-20 flex items-start justify-between">
        {/* Left side: Back button + counters */}
        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
          <button onClick={() => navigate('/game/reciclaje/intro')} className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg shrink-0"
            style={{ background: 'linear-gradient(180deg, hsl(30,90%,55%), hsl(30,80%,40%))', color: 'white', border: '3px solid hsl(30,70%,30%)' }}>
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="rounded-lg px-3 md:px-4 py-2 md:py-3 shadow-lg" style={{ background: 'hsl(160, 70%, 72%)' }}>
            <div className="flex items-center gap-2">
              <span className="text-base md:text-lg font-extrabold" style={{ color: 'hsl(0,0%,10%)', fontFamily: "'Comic Sans MS', cursive" }}>
                Basura
              </span>
              <span className="text-lg md:text-xl" aria-hidden="true">🗑️</span>
              <span className="text-lg md:text-xl font-extrabold" style={{ color: 'hsl(0,0%,10%)', fontFamily: "'Comic Sans MS', cursive" }}>
                {trashCounter}
              </span>
            </div>
          </div>

          <div className="rounded-lg px-3 md:px-4 py-2 md:py-3 shadow-lg" style={{ background: 'hsl(48, 100%, 70%)' }}>
            <div className="flex items-center gap-2">
              <span className="text-base md:text-lg font-extrabold" style={{ color: 'hsl(0,0%,10%)', fontFamily: "'Comic Sans MS', cursive" }}>
                Puntos
              </span>
              <span className="text-lg md:text-xl" aria-hidden="true">⭐</span>
              <span className="text-lg md:text-xl font-extrabold" style={{ color: 'hsl(0,0%,10%)', fontFamily: "'Comic Sans MS', cursive" }}>
                {score}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={togglePause}
          className="px-4 py-2 rounded-lg font-extrabold shadow-lg shrink-0"
          style={{ background: 'hsl(210, 80%, 60%)', color: 'white', border: '3px solid hsl(210, 65%, 40%)', fontFamily: "'Comic Sans MS', cursive" }}
        >
          {isPaused ? 'Reanudar' : 'Pausa'}
        </button>
      </div>

      {/* Feedback with capybara */}
      {feedback && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
          <div className="flex items-center gap-3">
            <img src={capybaraImg} alt="capybara" className="w-16 h-16 object-contain" />
            <div className={`px-5 py-2 rounded-xl text-white font-extrabold text-lg ${feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.25)', border: '2px solid rgba(255,255,255,0.45)', fontFamily: "'Comic Sans MS', cursive" }}>
              {feedback === 'correct' ? (
                <>
                  ¡Lo haces bien! Contenedor correcto.
                  <br />
                  +100 puntos.
                </>
              ) : (
                <>
                  Contenedor incorrecto.
                  <br />
                  -50 puntos.
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {isPaused && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/35 pointer-events-none">
          <div className="px-6 py-4 rounded-2xl text-2xl md:text-3xl font-extrabold text-white" style={{ background: 'rgba(0,0,0,0.55)', fontFamily: "'Comic Sans MS', cursive" }}>
            Juego en pausa
          </div>
        </div>
      )}

      {levelComplete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white/95 rounded-3xl p-6 md:p-8 text-center max-w-md w-full" style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.35)' }}>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: 'hsl(215,70%,40%)' }}>
              🎉 ¡Ganaste el Nivel {levelComplete.levelNumber}!
            </h2>
            <p className="text-sm md:text-base font-semibold mb-4" style={{ color: 'hsl(0,0%,25%)' }}>
              Premio desbloqueado
            </p>
            <img
              src={levelComplete.prizeImage}
              alt={`Premio nivel ${levelComplete.levelNumber}`}
              className="mx-auto w-full max-w-[220px] h-auto object-contain mb-6"
              draggable={false}
            />
            <div className="flex justify-center gap-3">
              {!levelComplete.isFinal ? (
                <button onClick={goToNextLevel} className="game-button">
                  SIGUIENTE NIVEL
                </button>
              ) : (
                <button onClick={() => navigate('/prizes')} className="game-button">
                  VER PREMIOS
                </button>
              )}
              <button onClick={goToMap} className="game-button-secondary">
                MAPA PRINCIPAL
              </button>
            </div>
          </div>
        </div>
      )}

      {showPrizePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white/95 rounded-3xl p-6 md:p-8 text-center max-w-2xl w-full" style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.35)' }}>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: 'hsl(215,70%,40%)' }}>
              Premios de Guardianes del Río
            </h2>
            <p className="text-sm md:text-base font-semibold mb-5" style={{ color: 'hsl(0,0%,30%)' }}>
              Completa niveles para desbloquear estos premios
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {LEVEL_PRIZE_IMAGES.map((prize, index) => (
                <div key={prize} className="p-1">
                  <img
                    src={prize}
                    alt={`Premio nivel ${index + 1}`}
                    className="w-full h-auto object-contain"
                    draggable={false}
                  />
                  <p className="mt-2 text-sm font-bold" style={{ color: 'hsl(0,0%,25%)' }}>
                    Nivel {index + 1}
                  </p>
                </div>
              ))}
            </div>
            <button onClick={() => setShowPrizePreview(false)} className="game-button-secondary">
              CERRAR
            </button>
          </div>
        </div>
      )}

      {/* Floating waste items */}
      {items.filter(i => i.spawned && !i.removed).map(item => (
        <div
          key={item.id}
          className={`absolute cursor-grab active:cursor-grabbing ${item.isDragging ? 'z-40' : 'z-10'}`}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            transform: `translate(-50%, -50%) ${item.isDragging ? 'scale(1.3)' : 'scale(1)'}`,
            transition: item.isDragging ? 'none' : 'transform 0.15s ease-out',
          }}
          onMouseDown={(e) => handleMouseDown(e, item.id)}
          onTouchStart={(e) => handleTouchStart(e, item.id)}
        >
          <div className="relative w-32 h-32 md:w-36 md:h-36 overflow-visible">
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={item.image}
                alt={item.name}
                className="max-w-full max-h-full object-contain"
                style={{
                  transform: 'scale(1.15)',
                  filter: item.isDragging ? 'drop-shadow(0 8px 20px rgba(0,0,0,0.35))' : 'none'
                }}
                draggable={false}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Level badge - bottom left */}
      <button
        onClick={() => setShowPrizePreview(true)}
        className="absolute bottom-4 left-4 z-20 px-4 py-2 rounded-xl font-extrabold text-lg transition-transform hover:scale-105"
        style={{ background: 'hsl(48,95%,55%)', color: 'hsl(0,0%,10%)', border: '3px solid hsl(30,70%,35%)', fontFamily: "'Comic Sans MS', cursive", boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
        {levelBadgeText}
      </button>

      {/* Bins at bottom - large, matching reference */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-20 flex justify-center items-end gap-1 md:gap-3 pb-1">
        {bins.map(bin => (
          <div
            key={bin.type}
            ref={el => { binRefs.current[bin.type] = el; }}
            className="flex flex-col items-center transition-transform hover:scale-105"
          >
            <img
              src={binImages[bin.type]}
              alt={bin.label}
              className="object-contain"
              style={{ width: '185px', height: '235px', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.4))' }}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecyclingGame;
