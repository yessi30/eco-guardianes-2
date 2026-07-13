import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Pause, Play } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import fondoEmpatiaAnimalImg from '@/assets/fondo empatia animal.png';
import capibara1Img from '@/assets/capibara 1.png';
import capibara2Img from '@/assets/capibara 2.png';
import capibara3Img from '@/assets/capibara 3.png';
import capibara4Img from '@/assets/capibara 4.png';
import gato1Img from '@/assets/gato 1.png';
import gato2Img from '@/assets/gato 2.png';
import gato3Img from '@/assets/gato 3.png';
import gato4Img from '@/assets/gato 4.png';
import conejo1Img from '@/assets/conejo 1.png';
import conejo2Img from '@/assets/conejo 2.png';
import conejo3Img from '@/assets/conejo 3.png';
import conejo4Img from '@/assets/conejo 4.png';
import perro1Img from '@/assets/perro 1.png';
import perro2Img from '@/assets/perro 2.png';
import perro3Img from '@/assets/perro 3.png';
import perro4Img from '@/assets/perro 4.png';
import vidasCompletasImg from '@/assets/vidas completas.png';
import vidasCompletasMenosUnoImg from '@/assets/vidas completas menos uno.png';
import vidasCompletasMenosDosImg from '@/assets/vidas completas menos dos.png';
import vidasCompletasMenosTresImg from '@/assets/vidas completas menos tres.png';
import protaImg from '@/assets/prota.png';
import protaDerechaImg from '@/assets/prota derecha.png';
import malo1Img from '@/assets/malo 1.png';
import malo2Img from '@/assets/malo 2.png';
import malo3Img from '@/assets/malo 3.png';
import malo4Img from '@/assets/malo 4.png';
import malo5Img from '@/assets/malo 5.png';
import malo6Img from '@/assets/malo 6.png';
import malo7Img from '@/assets/malo 7.png';
import malo8Img from '@/assets/malo 8.png';
import malo9Img from '@/assets/malo 9.png';
import malo10Img from '@/assets/malo 10.png';
import malo11Img from '@/assets/malo 11.png';
import malo12Img from '@/assets/malo 12.png';
import malo2DerechaImg from '@/assets/malo 2 derecha.png';
import malo1DerechaImg from '@/assets/malo 1 derecha.png';
import malo3DerechaImg from '@/assets/malo 3 derecha.png';
import malo4DerechaImg from '@/assets/malo 4 derecha.png';
import malo5DerechaImg from '@/assets/malo 5 derecha.png';
import malo6DerechaImg from '@/assets/malo 6 derecha.png';
import malo7DerechaImg from '@/assets/malo 7 derecha.png';
import malo8DerechaImg from '@/assets/malo 8 derecha.png';
import malo9DerechaImg from '@/assets/malo 9 derecha.png';
import malo10DerechaImg from '@/assets/malo 10 derecha.png';
import malo11DerechaImg from '@/assets/malo 11 derecha.png';
import malo12DerechaImg from '@/assets/malo 12 derecha.png';
import premioEmpatia1Img from '@/assets/premio empantia animal 1.png';
import premioEmpatia2Img from '@/assets/premio empantia animal 2.png';
import premioEmpatia3Img from '@/assets/premio empantia animal 3.png';
import musicaAnimalesAudio from '@/assets/musica animales.mp3';
import ganasteAudio from '@/assets/ganaste.mp4';

type AnimalId = 'conejo' | 'capibara' | 'gato' | 'perro';
type AnimalStage = 1 | 2 | 3 | 4;
type EnemyVariant = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type EnemySide = 'left' | 'right';
type EnemyVisual = {
  variant: EnemyVariant;
  target: AnimalId;
  attackId: string;
  targetX: number;
  targetY: number;
  travelMs: number;
  facingRight: boolean;
  retreating: boolean;
  x: number;
  y: number;
  moving: boolean;
  visible: boolean;
};

type DialogueChoice = 'good' | 'mid' | 'bad';

type DialogueOption = {
  id: 'A' | 'B' | 'C';
  text: string;
  result: DialogueChoice;
};

type DialogueScenario = {
  prompt: string;
  options: DialogueOption[];
};

type DialogueState = {
  open: boolean;
  side: EnemySide | null;
  attackId: string;
};

type SideTimers = {
  moveStart?: number;
  damage?: number;
  relaunch?: number;
  hide?: number;
};

type LevelCompleteState = {
  levelNumber: number;
  isFinal: boolean;
};

const LEFT_TARGETS: AnimalId[] = ['conejo', 'gato'];
const RIGHT_TARGETS: AnimalId[] = ['capibara', 'perro'];
const START_X: Record<EnemySide, number> = { left: -20, right: 120 };
const TARGET_POSITIONS: Record<AnimalId, { x: number; y: number }> = {
  conejo: { x: 44, y: 74 },
  capibara: { x: 56, y: 74 },
  gato: { x: 44, y: 88 },
  perro: { x: 56, y: 88 },
};
const TARGET_Y_OFFSET: Record<AnimalId, number> = {
  conejo: 0,
  capibara: 0,
  gato: -3,
  perro: -3,
};
const LEFT_MALO_IMAGES: Record<EnemyVariant, string> = {
  1: malo1Img,
  2: malo2Img,
  3: malo3Img,
  4: malo4Img,
  5: malo5Img,
  6: malo6Img,
  7: malo7Img,
  8: malo8Img,
  9: malo9Img,
  10: malo10Img,
  11: malo11Img,
  12: malo12Img,
};
const RIGHT_MALO_IMAGES: Record<EnemyVariant, string> = {
  1: malo1DerechaImg,
  2: malo2DerechaImg,
  3: malo3DerechaImg,
  4: malo4DerechaImg,
  5: malo5DerechaImg,
  6: malo6DerechaImg,
  7: malo7DerechaImg,
  8: malo8DerechaImg,
  9: malo9DerechaImg,
  10: malo10DerechaImg,
  11: malo11DerechaImg,
  12: malo12DerechaImg,
};
const ALL_KID_IDS: EnemyVariant[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const LEVEL_TARGETS = [5, 8, 12] as const;
const LEVEL_PRIZES = [premioEmpatia1Img, premioEmpatia2Img, premioEmpatia3Img] as const;
const TRAVEL_MS = 14000;
const SLOW_TRAVEL_MS = 21000;
const FAST_TRAVEL_MS = 5500;
const EXIT_TRAVEL_MS = 1400;
const DIALOGUE_SLOW_MS = 28000;

const clamp = (value: number, min: number, max: number) => {
  return Math.min(max, Math.max(min, value));
};

const randomFrom = <T,>(items: T[]): T => {
  return items[Math.floor(Math.random() * items.length)];
};

const shuffle = <T,>(items: T[]): T[] => {
  const cloned = [...items];
  for (let i = cloned.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = cloned[i];
    cloned[i] = cloned[j];
    cloned[j] = tmp;
  }
  return cloned;
};

const pickLevelKidIds = (levelIndex: number): EnemyVariant[] => {
  return shuffle(ALL_KID_IDS).slice(0, LEVEL_TARGETS[levelIndex]);
};

const nextStage = (current: AnimalStage): AnimalStage => {
  if (current === 1) return 2;
  if (current === 2) return 3;
  if (current === 3) return 4;
  return 4;
};

const INITIAL_ANIMAL_STAGES: Record<AnimalId, AnimalStage> = {
  conejo: 1,
  capibara: 1,
  gato: 1,
  perro: 1,
};

const createInitialEnemy = (side: EnemySide): EnemyVisual => {
  if (side === 'left') {
    return {
      variant: 1,
      target: 'conejo',
      attackId: '',
      targetX: TARGET_POSITIONS.conejo.x,
      targetY: TARGET_POSITIONS.conejo.y,
      travelMs: TRAVEL_MS,
      facingRight: false,
      retreating: false,
      x: START_X.left,
      y: TARGET_POSITIONS.conejo.y,
      moving: false,
      visible: false,
    };
  }

  return {
    variant: 2,
    target: 'capibara',
    attackId: '',
    targetX: TARGET_POSITIONS.capibara.x,
    targetY: TARGET_POSITIONS.capibara.y,
    travelMs: TRAVEL_MS,
    facingRight: true,
    retreating: false,
    x: START_X.right,
    y: TARGET_POSITIONS.capibara.y,
    moving: false,
    visible: false,
  };
};

const DIALOGUE_BY_ANIMAL: Record<AnimalId, DialogueScenario[]> = {
  gato: [
    {
      prompt: 'Mira ese gato callejero sobre la banca del parque. Le voy a tirar esta rama encima para que se caiga.',
      options: [
        { id: 'A', result: 'good', text: 'No lo molestes, esta disfrutando del sol. Mejor dejalo tranquilo y vamos a sentarnos en otra parte.' },
        { id: 'B', result: 'mid', text: 'Simplemente acercate caminando lento y veras como se va por si solo sin necesidad de usar la rama.' },
        { id: 'C', result: 'bad', text: 'Lanzasela, a ver si asi aprende a no estar donde no debe.' },
      ],
    },
    {
      prompt: 'Este gato me esta siguiendo por el sendero, me molesta. Voy a darle una patada para que se pierda en los arbustos.',
      options: [
        { id: 'A', result: 'good', text: 'Tal vez te sigue porque tiene hambre o busca compania. No le hagas dano, mejor sigue caminando tranquilo.' },
        { id: 'B', result: 'mid', text: 'No le prestes atencion, ignoralo y sigue tu camino, pronto se aburrira y se ira.' },
        { id: 'C', result: 'bad', text: 'Hazlo, una buena patada lo hara correr lejos y no volvera a molestarte.' },
      ],
    },
    {
      prompt: 'El gato esta tomando agua en la orilla del rio, voy a intentar empujarlo al agua para ver si sabe nadar.',
      options: [
        { id: 'A', result: 'good', text: 'No hagas eso. Puede resbalar y lastimarse. Dejalo que termine de beber en paz.' },
        { id: 'B', result: 'mid', text: 'Solo pasa de largo sin hacer ruido para no asustarlo, no vale la pena intervenir.' },
        { id: 'C', result: 'bad', text: 'Empujalo, sera divertido ver como salta al agua.' },
      ],
    },
    {
      prompt: 'Ese gato esta durmiendo en medio del camino de la plaza. Le voy a dar un pisoton para que se quite rapido.',
      options: [
        { id: 'A', result: 'good', text: 'Pobrecito, esta descansando. Solo camina alrededor de el y no lo despiertes.' },
        { id: 'B', result: 'mid', text: 'No lo pises, simplemente haz un poco de ruido con tus pies al caminar para que despierte y se retire.' },
        { id: 'C', result: 'bad', text: 'Pisalo fuerte, asi aprendera a no dormirse donde la gente camina.' },
      ],
    },
    {
      prompt: 'El gato esta acechando algo en los arbustos, voy a darle un golpe con este palo para que deje de molestar.',
      options: [
        { id: 'A', result: 'good', text: 'Es parte de la naturaleza. Mejor no intervengas y observa desde lejos lo que hace el animal.' },
        { id: 'B', result: 'mid', text: 'Suelta el palo, no es correcto golpear a los animales. Mejor alejate y deja que siga con lo suyo.' },
        { id: 'C', result: 'bad', text: 'Golpealo con todas tus fuerzas, asi dejara de cazar lo que sea que este buscando.' },
      ],
    },
  ],
  perro: [
    {
      prompt: 'Ese perro callejero se puso en mi camino y no se mueve. Le voy a dar una patada para que se quite ya.',
      options: [
        { id: 'A', result: 'mid', text: 'No le pegues, simplemente rodealo con cuidado y sigue caminando por otro lado.' },
        { id: 'B', result: 'bad', text: 'Si, dale una patada fuerte, que sienta quien manda en este camino.' },
        { id: 'C', result: 'good', text: 'Seguro esta cansado o perdido. Vamos a darle un poco de nuestra agua y esperemos a que se levante por si solo.' },
      ],
    },
    {
      prompt: 'El perro se acerco a nuestra comida, que molesto. Le voy a tirar esta piedra para que se largue.',
      options: [
        { id: 'A', result: 'bad', text: 'Lanzale la piedra directo al cuerpo, asi aprendera a no pedir comida.' },
        { id: 'B', result: 'good', text: 'No lo lastimes, solo tiene hambre. Vamos a dejarle un trozo de pan un poco mas lejos para que se vaya alla.' },
        { id: 'C', result: 'mid', text: 'No le tires nada, solo gritale un fuera con fuerza para que se asuste y se aleje.' },
      ],
    },
    {
      prompt: 'Ese perro esta ladrando mucho al aire, me pone nervioso. Voy a darle un golpe con este palo para que se calle.',
      options: [
        { id: 'A', result: 'good', text: 'Dejalo, probablemente esta avisando de algo o jugando. Es mejor alejarse y dejarlo tranquilo.' },
        { id: 'B', result: 'mid', text: 'No le pegues, solo ignora sus ladridos y sigue caminando como si no estuviera ahi.' },
        { id: 'C', result: 'bad', text: 'Usa el palo y golpealo hasta que deje de hacer ruido.' },
      ],
    },
    {
      prompt: 'Mira ese perro, esta escarbando en la tierra. Voy a darle un pisoton para que deje de ensuciar todo.',
      options: [
        { id: 'A', result: 'bad', text: 'Pisalo ahora mismo, a ver si asi deja de estar molestando en el jardin.' },
        { id: 'B', result: 'good', text: 'Es solo un comportamiento natural, la tierra se recuperara. Vamos a ver que esta haciendo desde lejos para no interrumpirlo.' },
        { id: 'C', result: 'mid', text: 'Solo haz un ruido fuerte con las manos para que se asuste y se retire del lugar.' },
      ],
    },
    {
      prompt: 'Este perro me esta mirando fijo, seguro quiere atacarme. Le voy a dar un golpe para defenderme primero.',
      options: [
        { id: 'A', result: 'mid', text: 'No lo ataques tu, solo retrocede lentamente sin darle la espalda y mantente a una distancia segura.' },
        { id: 'B', result: 'bad', text: 'Adelantate y dale un golpe fuerte antes de que el intente hacerte algo a ti.' },
        { id: 'C', result: 'good', text: 'No parece agresivo, solo tiene curiosidad. Si te quedas quieto y no muestras miedo, pronto perdera el interes.' },
      ],
    },
  ],
  capibara: [
    {
      prompt: 'Mira ese animal gordo y lento. Voy a tirarle piedras para que corra y se vea menos ridiculo.',
      options: [
        { id: 'A', result: 'good', text: 'Es un animal pacifico que ayuda a mantener el equilibrio del humedal. Dejalo en paz, su lentitud es parte de su naturaleza.' },
        { id: 'B', result: 'bad', text: 'Si, lanzale piedras, sera divertido verlo intentar correr con ese cuerpo pesado.' },
        { id: 'C', result: 'mid', text: 'No le tires nada, solo ignoralo y sigamos caminando por el sendero.' },
      ],
    },
    {
      prompt: 'Esta capibara esta ocupando todo el espacio para sentarse. Voy a darle un empujon fuerte para que se quite.',
      options: [
        { id: 'A', result: 'mid', text: 'Haz un poco de ruido aplaudiendo para que se despierte y se mueva sola, no es necesario tocarla.' },
        { id: 'B', result: 'good', text: 'Son animales muy tranquilos, simplemente busquemos otro lugar donde sentarnos para no molestarla.' },
        { id: 'C', result: 'bad', text: 'Empujala fuerte, se merece una leccion por ser tan floja.' },
      ],
    },
    {
      prompt: 'Que capibara tan fastidiosa. No deja de masticar pasto, le voy a dar un palo para que se largue.',
      options: [
        { id: 'A', result: 'bad', text: 'Dale con el palo lo mas fuerte que puedas en el lomo, a ver si asi se va de una vez.' },
        { id: 'B', result: 'mid', text: 'No le pegues, solo trata de asustarla haciendo sonidos fuertes con tu boca para que se mueva.' },
        { id: 'C', result: 'good', text: 'Esta comiendo, es lo unico que hace. No la molestes, es parte de la fauna de este lugar.' },
      ],
    },
    {
      prompt: 'Esa capibara esta ensuciando el agua de la charca. Voy a darle un pisoton para que se salga de ahi.',
      options: [
        { id: 'A', result: 'good', text: 'El agua es su hogar natural, ellos mantienen el ecosistema limpio de otra forma. Dejala tranquila.' },
        { id: 'B', result: 'bad', text: 'Pisala, que sienta el dolor para que no vuelva a meterse al agua nunca mas.' },
        { id: 'C', result: 'mid', text: 'Mejor alejate de la orilla para no inquietarla y que se sienta segura.' },
      ],
    },
    {
      prompt: 'La capibara esta bloqueando el paso, la voy a patear para que se quite del camino.',
      options: [
        { id: 'A', result: 'bad', text: 'Dale una patada bien fuerte, que sepa que no puede estorbar el paso.' },
        { id: 'B', result: 'mid', text: 'Solo espera un momento a que se mueva por su cuenta, no es necesario ser agresivo.' },
        { id: 'C', result: 'good', text: 'Es un ser vivo muy noble, espera pacientemente, pronto seguira su camino y podremos pasar nosotros.' },
      ],
    },
  ],
  conejo: [
    {
      prompt: 'Mira ese conejo comiendose las flores. Le voy a tirar una piedra grande para que deje de destrozar el campo.',
      options: [
        { id: 'A', result: 'bad', text: 'Lanzasela con fuerza, asi aprendera que no debe comerse las flores.' },
        { id: 'B', result: 'good', text: 'Es parte de la naturaleza que se alimente asi. Mejor observemos desde lejos sin interrumpir su comida.' },
        { id: 'C', result: 'mid', text: 'No le tires nada, solo camina haciendo ruido para que se asuste y se aleje por si solo.' },
      ],
    },
    {
      prompt: 'Ese conejo esta saliendo de su agujero, le voy a dar un pisoton para que no vuelva a entrar.',
      options: [
        { id: 'A', result: 'mid', text: 'No hagas nada, solo quedate quieto y veras como se mete rapido en cuanto note que estamos aqui.' },
        { id: 'B', result: 'bad', text: 'Si, intenta pisarlo para que aprenda que no es bienvenido en este lugar.' },
        { id: 'C', result: 'good', text: 'Esa es su casa, es donde se siente seguro. Debemos respetarlo y alejarnos para no estresarlo.' },
      ],
    },
    {
      prompt: 'El conejo esta ahi parado mirandome. Le voy a dar un golpe con este palo para que deje de observarme.',
      options: [
        { id: 'A', result: 'good', text: 'No le hagas nada, solo tiene curiosidad. Si no te mueves agresivamente, el se ira pronto.' },
        { id: 'B', result: 'bad', text: 'Golpealo fuerte para que sienta miedo y deje de mirarte.' },
        { id: 'C', result: 'mid', text: 'Solo ignoralo, no vale la pena gastar energia en un animal tan pequeno.' },
      ],
    },
    {
      prompt: 'Que conejo tan molesto moviendo la nariz. Le voy a dar una patada para que se quite de mi vista.',
      options: [
        { id: 'A', result: 'bad', text: 'Dale la patada, seguro asi dejara de estar ahi molestando.' },
        { id: 'B', result: 'mid', text: 'Solo alejate y sigue tu camino, no tiene caso interactuar con el si te desagrada.' },
        { id: 'C', result: 'good', text: 'Es un animal inofensivo, su forma de actuar es natural. Seamos amables y dejemoslo disfrutar del aire libre.' },
      ],
    },
    {
      prompt: 'El conejo esta saltando por todos lados, voy a intentar atraparlo y golpearlo para que se quede quieto.',
      options: [
        { id: 'A', result: 'good', text: 'Dejarlo saltar es lo mejor que puedes hacer, es su forma de ejercitarse y ser feliz.' },
        { id: 'B', result: 'mid', text: 'No te molestes en perseguirlo, solo dejalo que se canse solo y se esconda en la maleza.' },
        { id: 'C', result: 'bad', text: 'Atapalo y dale un buen golpe, para que aprenda a no estar saltando frente a nosotros.' },
      ],
    },
  ],
};

const UI_FONT = "'Comic Sans MS', cursive";

const EmpathyGame = () => {
  const navigate = useNavigate();
  const { addScore, completeLevel, addAchievement } = useGame();
  const [runId, setRunId] = useState(0);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [selectedKids, setSelectedKids] = useState<EnemyVariant[]>(() => pickLevelKidIds(0));
  const animalRefs = useRef<Record<AnimalId, HTMLImageElement | null>>({
    conejo: null,
    capibara: null,
    gato: null,
    perro: null,
  });
  const [animalStages, setAnimalStages] = useState<Record<AnimalId, AnimalStage>>(INITIAL_ANIMAL_STAGES);
  const [leftEnemy, setLeftEnemy] = useState<EnemyVisual>(createInitialEnemy('left'));
  const [rightEnemy, setRightEnemy] = useState<EnemyVisual>(createInitialEnemy('right'));
  const [goodKidsCount, setGoodKidsCount] = useState(0);
  const [starPoints, setStarPoints] = useState(0);
  const [kidConvinceCounts, setKidConvinceCounts] = useState<Record<number, number>>({});
  const [goodKidIds, setGoodKidIds] = useState<EnemyVariant[]>([]);
  const [dialogue, setDialogue] = useState<DialogueState>({ open: false, side: null, attackId: '' });
  const [activeScenario, setActiveScenario] = useState<DialogueScenario | null>(null);
  const [showPrizePreview, setShowPrizePreview] = useState(false);
  const [levelComplete, setLevelComplete] = useState<LevelCompleteState | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [assistProta, setAssistProta] = useState({ visible: false, x: 50, y: 44, facingRight: false });
  const leftEnemyRef = useRef(leftEnemy);
  const rightEnemyRef = useRef(rightEnemy);
  const animalStagesRef = useRef(animalStages);
  const leftEnemyElRef = useRef<HTMLImageElement | null>(null);
  const rightEnemyElRef = useRef<HTMLImageElement | null>(null);
  const attackCounterRef = useRef(0);
  const launchEnemyRef = useRef<(side: EnemySide) => void>(() => {});
  const sideTimersRef = useRef<Record<EnemySide, SideTimers>>({ left: {}, right: {} });
  const slowedByDialogRef = useRef<Record<EnemySide, number | null>>({ left: null, right: null });
  const timeoutsRef = useRef<number[]>([]);
  const feedbackTimeoutRef = useRef<number | null>(null);
  const wasPausedRef = useRef(false);
  const selectedKidsRef = useRef(selectedKids);
  const kidConvinceCountsRef = useRef<Record<number, number>>({});
  const goodKidIdsRef = useRef<EnemyVariant[]>([]);
  const levelCompleteRef = useRef<LevelCompleteState | null>(null);
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const winAudioRef = useRef<HTMLAudioElement | null>(null);
  const musicStartedRef = useRef(false);

  const animalImages: Record<AnimalId, Record<AnimalStage, string>> = {
    conejo: {
      1: conejo1Img,
      2: conejo2Img,
      3: conejo3Img,
      4: conejo4Img,
    },
    capibara: {
      1: capibara1Img,
      2: capibara2Img,
      3: capibara3Img,
      4: capibara4Img,
    },
    gato: {
      1: gato1Img,
      2: gato2Img,
      3: gato3Img,
      4: gato4Img,
    },
    perro: {
      1: perro1Img,
      2: perro2Img,
      3: perro3Img,
      4: perro4Img,
    },
  };

  const livesImageByStage: Record<AnimalStage, string> = {
    1: vidasCompletasImg,
    2: vidasCompletasMenosUnoImg,
    3: vidasCompletasMenosDosImg,
    4: vidasCompletasMenosTresImg,
  };

  const allAnimalsDown = Object.values(animalStages).every((stage) => stage === 4);
  const currentTarget = LEVEL_TARGETS[currentLevelIndex];
  const isLastLevel = currentLevelIndex === LEVEL_TARGETS.length - 1;

  useEffect(() => {
    leftEnemyRef.current = leftEnemy;
  }, [leftEnemy]);

  useEffect(() => {
    rightEnemyRef.current = rightEnemy;
  }, [rightEnemy]);

  useEffect(() => {
    animalStagesRef.current = animalStages;
  }, [animalStages]);

  useEffect(() => {
    selectedKidsRef.current = selectedKids;
  }, [selectedKids]);

  useEffect(() => {
    kidConvinceCountsRef.current = kidConvinceCounts;
  }, [kidConvinceCounts]);

  useEffect(() => {
    goodKidIdsRef.current = goodKidIds;
  }, [goodKidIds]);

  useEffect(() => {
    levelCompleteRef.current = levelComplete;
  }, [levelComplete]);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current !== null) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const bgAudio = new Audio(musicaAnimalesAudio);
    bgAudio.loop = true;
    bgAudio.volume = 0.35;
    bgAudioRef.current = bgAudio;

    const winAudio = new Audio(ganasteAudio);
    winAudio.volume = 0.7;
    winAudioRef.current = winAudio;

    const startBackgroundMusic = () => {
      const audio = bgAudioRef.current;
      if (!audio || musicStartedRef.current) return;
      musicStartedRef.current = true;
      audio.play().catch(() => {
        musicStartedRef.current = false;
      });
    };

    bgAudio.play()
      .then(() => {
        musicStartedRef.current = true;
      })
      .catch(() => {
        musicStartedRef.current = false;
      });

    window.addEventListener('pointerdown', startBackgroundMusic, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startBackgroundMusic);
      bgAudio.pause();
      bgAudio.currentTime = 0;
      winAudio.pause();
      winAudio.currentTime = 0;
      bgAudioRef.current = null;
      winAudioRef.current = null;
      musicStartedRef.current = false;
    };
  }, []);

  const showActionFeedback = (text: string) => {
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }

    setActionFeedback(text);
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setActionFeedback(null);
      feedbackTimeoutRef.current = null;
    }, 1200);
  };

  const clearSideTimers = (side: EnemySide) => {
    const timers = sideTimersRef.current[side];
    if (timers.moveStart) window.clearTimeout(timers.moveStart);
    if (timers.damage) window.clearTimeout(timers.damage);
    if (timers.relaunch) window.clearTimeout(timers.relaunch);
    if (timers.hide) window.clearTimeout(timers.hide);
    sideTimersRef.current[side] = {};
  };

  const getEnemyBySide = (side: EnemySide) => {
    return side === 'left' ? leftEnemyRef.current : rightEnemyRef.current;
  };

  const updateEnemyBySide = (side: EnemySide, updater: (prev: EnemyVisual) => EnemyVisual) => {
    if (side === 'left') {
      setLeftEnemy((prev) => updater(prev));
    } else {
      setRightEnemy((prev) => updater(prev));
    }
  };

  const getCurrentEnemyPosition = (side: EnemySide, fallback: EnemyVisual) => {
    const el = side === 'left' ? leftEnemyElRef.current : rightEnemyElRef.current;
    if (!el) {
      return { x: fallback.x, y: fallback.y };
    }
    const rect = el.getBoundingClientRect();
    return {
      x: (rect.left + rect.width / 2) / window.innerWidth * 100,
      y: (rect.top + rect.height / 2) / window.innerHeight * 100,
    };
  };

  const retimeActiveEnemy = (side: EnemySide, attackId: string, nextTravelMs: number) => {
    const enemy = getEnemyBySide(side);
    if (!enemy.visible || enemy.attackId !== attackId) return;

    clearSideTimers(side);
    const currentPos = getCurrentEnemyPosition(side, enemy);
    updateEnemyBySide(side, (prev) => {
      if (prev.attackId !== attackId) return prev;
      return {
        ...prev,
        x: currentPos.x,
        y: currentPos.y,
        moving: false,
        travelMs: nextTravelMs,
      };
    });

    const moveStart = window.setTimeout(() => {
      updateEnemyBySide(side, (prev) => {
        if (prev.attackId !== attackId) return prev;
        return {
          ...prev,
          moving: true,
          x: prev.targetX,
          y: prev.targetY,
        };
      });
    }, 30);

    const damage = window.setTimeout(() => {
      const latest = getEnemyBySide(side);
      if (!latest.visible || latest.attackId !== attackId) return;

      setAnimalStages((prev) => ({
        ...prev,
        [latest.target]: nextStage(prev[latest.target]),
      }));

      updateEnemyBySide(side, (prev) => {
        if (prev.attackId !== attackId) return prev;
        return {
          ...prev,
          visible: false,
          moving: false,
          x: START_X[side],
          y: prev.targetY,
        };
      });
    }, nextTravelMs + 120);

    const relaunch = window.setTimeout(() => {
      launchEnemyRef.current(side);
    }, nextTravelMs + 220);

    sideTimersRef.current[side] = { moveStart, damage, relaunch };
  };

  const makeEnemyRetreat = (side: EnemySide, attackId: string) => {
    const enemy = getEnemyBySide(side);
    if (!enemy.visible || enemy.attackId !== attackId) return;

    clearSideTimers(side);
    const currentPos = getCurrentEnemyPosition(side, enemy);
    const exitX = side === 'left' ? -25 : 125;

    updateEnemyBySide(side, (prev) => {
      if (prev.attackId !== attackId) return prev;
      return {
        ...prev,
        x: currentPos.x,
        y: currentPos.y,
        moving: false,
        facingRight: !prev.facingRight,
        retreating: true,
        travelMs: EXIT_TRAVEL_MS,
      };
    });

    const moveStart = window.setTimeout(() => {
      updateEnemyBySide(side, (prev) => {
        if (prev.attackId !== attackId) return prev;
        return {
          ...prev,
          moving: true,
          x: exitX,
          y: currentPos.y,
        };
      });
    }, 30);

    const hide = window.setTimeout(() => {
      updateEnemyBySide(side, (prev) => {
        if (prev.attackId !== attackId) return prev;
        return {
          ...prev,
          visible: false,
          moving: false,
          retreating: false,
          x: START_X[side],
        };
      });
      launchEnemyRef.current(side);
    }, EXIT_TRAVEL_MS + 120);

    sideTimersRef.current[side] = { moveStart, hide };
  };

  const freezeEnemyAtCurrentPosition = (side: EnemySide) => {
    const enemy = getEnemyBySide(side);
    if (!enemy.visible) return;

    const currentPos = getCurrentEnemyPosition(side, enemy);
    updateEnemyBySide(side, (prev) => {
      if (!prev.visible) return prev;
      return {
        ...prev,
        x: currentPos.x,
        y: currentPos.y,
        moving: false,
      };
    });
  };

  const pauseActiveEnemy = (side: EnemySide, attackId: string) => {
    const enemy = getEnemyBySide(side);
    if (!enemy.visible || enemy.attackId !== attackId) return;

    clearSideTimers(side);
    const currentPos = getCurrentEnemyPosition(side, enemy);
    updateEnemyBySide(side, (prev) => {
      if (prev.attackId !== attackId) return prev;
      return {
        ...prev,
        x: currentPos.x,
        y: currentPos.y,
        moving: false,
      };
    });
  };

  useEffect(() => {
    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(fn, delayMs);
      timeoutsRef.current.push(id);
      return id;
    };

    const damageAnimal = (animalId: AnimalId) => {
      setAnimalStages((prev) => ({
        ...prev,
        [animalId]: nextStage(prev[animalId]),
      }));
    };

    const pickVariant = (otherVariant: EnemyVariant): EnemyVariant => {
      const pool = selectedKidsRef.current.filter((kidId) => !goodKidIdsRef.current.includes(kidId));
      let variant = randomFrom(pool);
      if (pool.length > 1 && variant === otherVariant) {
        variant = randomFrom(pool.filter((v) => v !== otherVariant));
      }
      return variant;
    };

    const launchEnemy = (side: EnemySide) => {
      if (levelCompleteRef.current) return;
      clearSideTimers(side);
      const routeTargets = side === 'left' ? LEFT_TARGETS : RIGHT_TARGETS;
      const availableTargets = routeTargets.filter((animalId) => animalStagesRef.current[animalId] < 4);

      if (availableTargets.length === 0) {
        const relaunch = schedule(() => {
          launchEnemy(side);
        }, 1200);
        sideTimersRef.current[side] = { relaunch };
        return;
      }

      const target = randomFrom(availableTargets);
      const attackId = `${side}-${attackCounterRef.current++}`;
      const otherVariant = side === 'left' ? rightEnemyRef.current.variant : leftEnemyRef.current.variant;
      const availableKidPool = selectedKidsRef.current.filter((kidId) => !goodKidIdsRef.current.includes(kidId));
      if (availableKidPool.length === 0) {
        const relaunch = schedule(() => {
          launchEnemy(side);
        }, 1200);
        sideTimersRef.current[side] = { relaunch };
        return;
      }
      const variant = pickVariant(otherVariant);
      const startX = START_X[side];
      const fallbackTargetPos = TARGET_POSITIONS[target];
      const targetEl = animalRefs.current[target];
      const targetPos = targetEl
        ? {
            x: (targetEl.getBoundingClientRect().left + targetEl.getBoundingClientRect().width / 2) / window.innerWidth * 100,
            y: (targetEl.getBoundingClientRect().top + targetEl.getBoundingClientRect().height / 2) / window.innerHeight * 100,
          }
        : fallbackTargetPos;
      const adjustedTargetPos = {
        x: targetPos.x,
        y: targetPos.y + TARGET_Y_OFFSET[target],
      };
      const startY = adjustedTargetPos.y;

      if (side === 'left') {
        setLeftEnemy({
          variant,
          target,
          attackId,
          targetX: adjustedTargetPos.x,
          targetY: adjustedTargetPos.y,
          travelMs: TRAVEL_MS,
          facingRight: false,
          retreating: false,
          x: startX,
          y: startY,
          moving: false,
          visible: true,
        });
      } else {
        setRightEnemy({
          variant,
          target,
          attackId,
          targetX: adjustedTargetPos.x,
          targetY: adjustedTargetPos.y,
          travelMs: TRAVEL_MS,
          facingRight: true,
          retreating: false,
          x: startX,
          y: startY,
          moving: false,
          visible: true,
        });
      }

      const moveStart = schedule(() => {
        if (side === 'left') {
          setLeftEnemy((prev) => {
            if (prev.attackId !== attackId) return prev;
            return { ...prev, moving: true, x: adjustedTargetPos.x, y: adjustedTargetPos.y };
          });
        } else {
          setRightEnemy((prev) => {
            if (prev.attackId !== attackId) return prev;
            return { ...prev, moving: true, x: adjustedTargetPos.x, y: adjustedTargetPos.y };
          });
        }
      }, 50);

      const damage = schedule(() => {
        damageAnimal(target);

        if (side === 'left') {
          setLeftEnemy((prev) => {
            if (prev.attackId !== attackId) return prev;
            return {
              ...prev,
              visible: false,
              moving: false,
              retreating: false,
              x: startX,
              y: startY,
            };
          });
        } else {
          setRightEnemy((prev) => {
            if (prev.attackId !== attackId) return prev;
            return {
              ...prev,
              visible: false,
              moving: false,
              retreating: false,
              x: startX,
              y: startY,
            };
          });
        }
      }, TRAVEL_MS + 120);

      const relaunch = schedule(() => {
        launchEnemy(side);
      }, TRAVEL_MS + 220);

      sideTimersRef.current[side] = { moveStart, damage, relaunch };
    };

    launchEnemyRef.current = launchEnemy;

    schedule(() => launchEnemy('left'), 1200);
    schedule(() => launchEnemy('right'), 5200);

    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      clearSideTimers('left');
      clearSideTimers('right');
      timeoutsRef.current = [];
    };
  }, [runId]);

  const showProtaByAnimal = (target: AnimalId, side: EnemySide) => {
    const targetEl = animalRefs.current[target];
    if (!targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const centerX = (rect.left + rect.width / 2) / window.innerWidth * 100;
    const centerY = (rect.top + rect.height / 2) / window.innerHeight * 100;
    const isLeftAnimal = target === 'conejo' || target === 'gato';

    setAssistProta({
      visible: true,
      x: clamp(centerX + (isLeftAnimal ? -8 : 8), 8, 92),
      y: clamp(centerY + 2, 8, 92),
      facingRight: side === 'left',
    });
  };

  const handleEnemyClick = (side: EnemySide) => {
    if (isPaused) return;
    const enemy = getEnemyBySide(side);
    if (!enemy.visible) return;

    showProtaByAnimal(enemy.target, side);
    setActiveScenario(randomFrom(DIALOGUE_BY_ANIMAL[enemy.target]));
    setDialogue({
      open: true,
      side,
      attackId: enemy.attackId,
    });
  };

  const handleDialogueChoice = (choice: DialogueChoice) => {
    const { side, attackId } = dialogue;
    setDialogue({ open: false, side: null, attackId: '' });
    setActiveScenario(null);
    setAssistProta((prev) => ({ ...prev, visible: false }));
    if (!side || !attackId) return;

    const pointsDelta = choice === 'good' ? 20 : (choice === 'mid' ? 10 : -10);
    setStarPoints((prev) => prev + pointsDelta);
    addScore(pointsDelta, 'Juego empatia animal', pointsDelta >= 0 ? 'Respuesta correcta o parcial' : 'Respuesta incorrecta');

    if (choice === 'good') {
      showActionFeedback('exelente 20 puntos');
    } else if (choice === 'mid') {
      showActionFeedback('lo haces bien 10 puntos');
    } else {
      showActionFeedback('mala eleccion -10 puntos');
    }

    const otherSide: EnemySide = side === 'left' ? 'right' : 'left';
    const otherEnemy = getEnemyBySide(otherSide);
    if (otherEnemy.visible) {
      // Al cerrar el dialogo, el otro enemigo siempre vuelve a velocidad base.
      // Esto evita acelerones bruscos heredados de interacciones anteriores.
      retimeActiveEnemy(otherSide, otherEnemy.attackId, TRAVEL_MS);
    }
    slowedByDialogRef.current[otherSide] = null;

    if (choice === 'good') {
      const clickedEnemy = getEnemyBySide(side);
      const clickedVariant = clickedEnemy.attackId === attackId ? clickedEnemy.variant : null;

      if (clickedVariant !== null) {
        const currentCount = kidConvinceCountsRef.current[clickedVariant] ?? 0;
        const nextCount = Math.min(2, currentCount + 1);
        const nextCounts = {
          ...kidConvinceCountsRef.current,
          [clickedVariant]: nextCount,
        };
        kidConvinceCountsRef.current = nextCounts;
        setKidConvinceCounts(nextCounts);

        if (!goodKidIdsRef.current.includes(clickedVariant)) {
          if (nextCount >= 2) {
            const nextGoodIds = [...goodKidIdsRef.current, clickedVariant];
            goodKidIdsRef.current = nextGoodIds;
            setGoodKidIds(nextGoodIds);
            setGoodKidsCount(nextGoodIds.length);
          }
        }
      }

      makeEnemyRetreat(side, attackId);
      return;
    }

    if (choice === 'mid') {
      retimeActiveEnemy(side, attackId, SLOW_TRAVEL_MS);
      return;
    }

    retimeActiveEnemy(side, attackId, FAST_TRAVEL_MS);
  };

  const togglePause = () => {
    if (allAnimalsDown || levelComplete) return;

    if (!isPaused) {
      setIsPaused(true);
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
      clearSideTimers('left');
      clearSideTimers('right');
      freezeEnemyAtCurrentPosition('left');
      freezeEnemyAtCurrentPosition('right');
      return;
    }

    setIsPaused(false);
  };

  const resumeAfterPause = () => {
    if (dialogue.open || levelComplete || allAnimalsDown) return;

    const left = getEnemyBySide('left');
    const right = getEnemyBySide('right');

    if (left.visible) {
      retimeActiveEnemy('left', left.attackId, left.travelMs);
    } else {
      const relaunch = window.setTimeout(() => {
        launchEnemyRef.current('left');
      }, 320);
      sideTimersRef.current.left = { ...sideTimersRef.current.left, relaunch };
    }

    if (right.visible) {
      retimeActiveEnemy('right', right.attackId, right.travelMs);
    } else {
      const relaunch = window.setTimeout(() => {
        launchEnemyRef.current('right');
      }, 640);
      sideTimersRef.current.right = { ...sideTimersRef.current.right, relaunch };
    }
  };

  useEffect(() => {
    if (!dialogue.open || !dialogue.side || !dialogue.attackId) return;
    if (isPaused) return;

    pauseActiveEnemy(dialogue.side, dialogue.attackId);

    const otherSide: EnemySide = dialogue.side === 'left' ? 'right' : 'left';
    const otherEnemy = getEnemyBySide(otherSide);
    if (otherEnemy.visible) {
      slowedByDialogRef.current[otherSide] = otherEnemy.travelMs;
      retimeActiveEnemy(otherSide, otherEnemy.attackId, DIALOGUE_SLOW_MS);
    }
  }, [dialogue.open, dialogue.side, dialogue.attackId, isPaused]);

  useEffect(() => {
    if (!dialogue.open) {
      setAssistProta((prev) => ({ ...prev, visible: false }));
    }
  }, [dialogue.open]);

  useEffect(() => {
    if (!allAnimalsDown) return;

    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    clearSideTimers('left');
    clearSideTimers('right');
    slowedByDialogRef.current = { left: null, right: null };

    setDialogue({ open: false, side: null, attackId: '' });
    setActiveScenario(null);
    setAssistProta((prev) => ({ ...prev, visible: false }));
    setIsPaused(false);
    setLeftEnemy((prev) => ({ ...prev, visible: false, moving: false }));
    setRightEnemy((prev) => ({ ...prev, visible: false, moving: false }));
  }, [allAnimalsDown]);

  useEffect(() => {
    if (levelComplete || allAnimalsDown || goodKidsCount < currentTarget) return;

    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    clearSideTimers('left');
    clearSideTimers('right');
    slowedByDialogRef.current = { left: null, right: null };

    setDialogue({ open: false, side: null, attackId: '' });
    setActiveScenario(null);
    setAssistProta((prev) => ({ ...prev, visible: false }));
    setIsPaused(false);
    setLeftEnemy((prev) => ({ ...prev, visible: false, moving: false }));
    setRightEnemy((prev) => ({ ...prev, visible: false, moving: false }));

    if (currentLevelIndex === 0) {
      addAchievement('empatia_prize_1');
    }
    if (currentLevelIndex === 1) {
      addAchievement('empatia_prize_2');
    }
    if (currentLevelIndex === 2) {
      addAchievement('empatia_prize_3');
      addAchievement('perfect_empathy');
      completeLevel('empatia');
    }

    setLevelComplete({ levelNumber: currentLevelIndex + 1, isFinal: isLastLevel });
  }, [goodKidsCount, currentTarget, allAnimalsDown, levelComplete, currentLevelIndex, isLastLevel, addAchievement, completeLevel]);

  useEffect(() => {
    if (!levelComplete) return;

    const winAudio = winAudioRef.current;
    if (!winAudio) return;

    winAudio.pause();
    winAudio.currentTime = 0;
    void winAudio.play().catch(() => {});
  }, [levelComplete]);

  useEffect(() => {
    if (isPaused) {
      wasPausedRef.current = true;
      return;
    }

    if (!wasPausedRef.current) return;
    wasPausedRef.current = false;
    resumeAfterPause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  const handleRetry = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    clearSideTimers('left');
    clearSideTimers('right');
    slowedByDialogRef.current = { left: null, right: null };
    attackCounterRef.current = 0;

    setDialogue({ open: false, side: null, attackId: '' });
    setActiveScenario(null);
    setLevelComplete(null);
    setIsPaused(false);
    setAssistProta((prev) => ({ ...prev, visible: false }));
    setCurrentLevelIndex(0);
    const levelOneKids = pickLevelKidIds(0);
    setSelectedKids(levelOneKids);
    selectedKidsRef.current = levelOneKids;
    setKidConvinceCounts({});
    kidConvinceCountsRef.current = {};
    setGoodKidIds([]);
    goodKidIdsRef.current = [];
    setStarPoints(0);
    setAnimalStages(INITIAL_ANIMAL_STAGES);
    animalStagesRef.current = INITIAL_ANIMAL_STAGES;
    setGoodKidsCount(0);
    setLeftEnemy(createInitialEnemy('left'));
    setRightEnemy(createInitialEnemy('right'));
    setRunId((prev) => prev + 1);
  };

  const handleContinueLevel = () => {
    if (!levelComplete) return;
    if (levelComplete.isFinal) {
      setLevelComplete(null);
      navigate('/map');
      return;
    }

    const nextLevel = currentLevelIndex + 1;
    const nextKids = pickLevelKidIds(nextLevel);
    setLevelComplete(null);
    setDialogue({ open: false, side: null, attackId: '' });
    setActiveScenario(null);
    setAssistProta((prev) => ({ ...prev, visible: false }));
    setIsPaused(false);
    setCurrentLevelIndex(nextLevel);
    setSelectedKids(nextKids);
    selectedKidsRef.current = nextKids;
    setKidConvinceCounts({});
    kidConvinceCountsRef.current = {};
    setGoodKidIds([]);
    goodKidIdsRef.current = [];
    setAnimalStages(INITIAL_ANIMAL_STAGES);
    animalStagesRef.current = INITIAL_ANIMAL_STAGES;
    setGoodKidsCount(0);
    setLeftEnemy(createInitialEnemy('left'));
    setRightEnemy(createInitialEnemy('right'));
    setRunId((prev) => prev + 1);
  };

  return (
    <div
      className="h-screen w-full relative overflow-hidden"
      style={{
        backgroundImage: `url(${fondoEmpatiaAnimalImg})`,
        backgroundPosition: 'center',
        backgroundSize: '125% 125%',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 flex-wrap pr-20">
        <button
          type="button"
          onClick={() => navigate('/game/empatia/intro')}
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: 'hsl(var(--game-success))', color: 'white' }}
          aria-label="Volver al intro de empatia"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          className="h-12 rounded-lg px-4 text-sm md:text-base font-extrabold"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(100, 55%, 24%)',
            border: '2px solid hsl(100, 55%, 40%)',
            fontFamily: UI_FONT,
          }}
          aria-label="Ninos buenos"
        >
          Ninos buenos {goodKidsCount}/{currentTarget}
        </button>

        <button
          type="button"
          className="h-12 rounded-lg px-4 text-sm md:text-base font-extrabold"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(42,75%,30%)',
            border: '2px solid hsl(42,85%,45%)',
            fontFamily: UI_FONT,
          }}
          aria-label="Nivel actual"
        >
          Nivel {currentLevelIndex + 1}/3
        </button>
        <button
          type="button"
          className="h-12 rounded-lg px-4 text-sm md:text-base font-extrabold text-white bg-amber-500 hover:bg-amber-600 border-2 border-amber-700 shadow-lg transition-transform hover:scale-105"
          style={{ fontFamily: UI_FONT }}
          onClick={() => setShowPrizePreview(true)}
          aria-label="Premios por nivel"
        >
          Premios
        </button>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="h-12 rounded-lg px-4 text-sm md:text-base font-extrabold"
            style={{
              background: 'rgba(255,255,255,0.95)',
              color: 'hsl(42,75%,30%)',
              border: '2px solid hsl(42,85%,45%)',
              fontFamily: UI_FONT,
            }}
            aria-label="Contador de estrellas"
          >
            Estrellas {starPoints}
          </button>

          <button
            type="button"
            onClick={togglePause}
            className="h-12 w-12 rounded-lg flex items-center justify-center font-extrabold text-white bg-amber-500 hover:bg-amber-600 border-2 border-amber-700 shadow-lg transition-transform hover:scale-105"
            style={{ fontFamily: UI_FONT }}
            aria-label={isPaused ? 'Reanudar juego' : 'Pausar juego'}
          >
            {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div data-ui-overlay="true" className="absolute top-24 left-1/2 -translate-x-1/2 z-30 px-4 w-full max-w-3xl">
        <div
          className="rounded-2xl border-4 px-4 py-3 md:px-5 md:py-4 shadow-xl"
          style={{
            background: 'rgba(255,255,255,0.72)',
            borderColor: 'hsl(100, 55%, 40%)',
            fontFamily: UI_FONT,
          }}
        >
          <p className="text-sm md:text-lg font-extrabold text-center" style={{ color: 'hsl(100, 55%, 24%)' }}>
            Convence al personaje dos veces eligiendo la respuesta correcta para ganar
          </p>
        </div>
      </div>

      {actionFeedback && (
        <div data-ui-overlay="true" className="absolute top-40 md:top-44 left-1/2 -translate-x-1/2 z-35 px-4">
          <div
            className="rounded-xl border-2 px-4 py-2 shadow-lg"
            style={{
              background: 'rgba(226, 255, 212, 0.95)',
              borderColor: 'hsl(120, 45%, 45%)',
              color: 'hsl(120, 40%, 24%)',
              fontFamily: UI_FONT,
            }}
          >
            <p className="text-sm md:text-base font-extrabold text-center">{actionFeedback}</p>
          </div>
        </div>
      )}

      <div className="absolute inset-0 z-[25] pointer-events-none">
        {leftEnemy.visible && (
          <img
            ref={(el) => {
              leftEnemyElRef.current = el;
            }}
            src={LEFT_MALO_IMAGES[leftEnemy.variant]}
            alt={`Malo izquierda ${leftEnemy.variant}`}
            className="absolute w-44 h-44 md:w-60 md:h-60 object-contain pointer-events-auto cursor-pointer"
            style={{
              left: `${leftEnemy.x}%`,
              top: `${leftEnemy.y}%`,
              transform: `translate(-50%, -50%) scaleX(${leftEnemy.retreating ? -1 : 1})`,
              transition: leftEnemy.moving ? `left ${leftEnemy.travelMs}ms linear, top ${leftEnemy.travelMs}ms linear` : 'none',
            }}
            onClick={() => handleEnemyClick('left')}
            draggable={false}
          />
        )}

        {rightEnemy.visible && (
          <img
            ref={(el) => {
              rightEnemyElRef.current = el;
            }}
            src={LEFT_MALO_IMAGES[rightEnemy.variant]}
            alt={`Malo derecha ${rightEnemy.variant}`}
            className="absolute w-44 h-44 md:w-60 md:h-60 object-contain pointer-events-auto cursor-pointer"
            style={{
              left: `${rightEnemy.x}%`,
              top: `${rightEnemy.y}%`,
              transform: `translate(-50%, -50%) scaleX(${rightEnemy.retreating ? 1 : -1})`,
              transition: rightEnemy.moving ? `left ${rightEnemy.travelMs}ms linear, top ${rightEnemy.travelMs}ms linear` : 'none',
            }}
            onClick={() => handleEnemyClick('right')}
            draggable={false}
          />
        )}

        {assistProta.visible && (
          <img
            src={assistProta.facingRight ? protaDerechaImg : protaImg}
            alt="Prota asistiendo"
            className="absolute w-40 h-40 md:w-56 md:h-56 object-contain pointer-events-none"
            style={{
              left: `${assistProta.x}%`,
              top: `${assistProta.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            draggable={false}
          />
        )}
      </div>

      {dialogue.open && (
        <div className="absolute inset-0 z-[40] bg-black/45 flex items-center justify-center px-4">
          <div
            className="w-full max-w-3xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl"
            style={{ fontFamily: UI_FONT }}
          >
            <div className="rounded-2xl border-2 border-amber-500 bg-white/80 px-4 py-3 shadow-sm">
              <p className="text-base md:text-lg font-extrabold text-amber-900">
                Niño malo: {activeScenario?.prompt}
              </p>
            </div>

            <p className="mt-4 text-sm md:text-base font-bold text-amber-800">Elige la mejor respuesta:</p>

            <div className="mt-3 grid gap-3">
              {activeScenario?.options.map((option) => (
                <button
                  key={`${option.id}-${option.text}`}
                  type="button"
                  className="w-full rounded-xl px-4 py-3 text-sm md:text-base text-left font-bold text-white border-2 border-amber-900/60 shadow-md transition-transform hover:scale-[1.01]"
                  style={{
                    background: 'hsl(37, 92%, 47%)',
                    fontFamily: UI_FONT,
                  }}
                  onClick={() => handleDialogueChoice(option.result)}
                >
                  Opcion {option.id}: {option.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {allAnimalsDown && (
        <div className="absolute inset-0 z-[60] bg-black/55 flex items-center justify-center px-4">
          <div
            className="w-full max-w-2xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl text-center"
            style={{ fontFamily: UI_FONT }}
          >
            <h2 className="text-3xl font-extrabold text-amber-800">Perdiste</h2>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-green-600 hover:bg-green-700 transition"
                onClick={handleRetry}
              >
                Volver a intentar
              </button>
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-amber-600 hover:bg-amber-700 transition"
                onClick={() => navigate('/map')}
              >
                Volver al mapa principal
              </button>
            </div>
          </div>
        </div>
      )}

      {levelComplete && (
        <div className="absolute inset-0 z-[55] bg-black/45 flex items-center justify-center px-4">
          <div
            className="w-full max-w-2xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl text-center"
            style={{ fontFamily: UI_FONT }}
          >
            <h2 className="text-3xl font-extrabold text-amber-800">Nivel {levelComplete.levelNumber} completado</h2>
            <p className="mt-2 text-base md:text-lg font-bold text-amber-700">Ganaste el premio del nivel {levelComplete.levelNumber}.</p>
            <img
              src={LEVEL_PRIZES[currentLevelIndex]}
              alt={`Premio nivel ${levelComplete.levelNumber}`}
              className="mx-auto mt-4 w-56 h-56 md:w-72 md:h-72 object-contain"
              draggable={false}
            />
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-green-600 hover:bg-green-700 transition"
                onClick={handleContinueLevel}
              >
                {levelComplete.isFinal ? 'Volver al mapa principal' : 'Ir al siguiente nivel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showPrizePreview && (
        <div className="absolute inset-0 z-[50] bg-black/45 flex items-center justify-center px-4">
          <div
            className="w-full max-w-4xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl text-center"
            style={{ fontFamily: UI_FONT }}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl md:text-3xl font-extrabold text-amber-800">Premios por nivel</h3>
              <button
                type="button"
                onClick={() => setShowPrizePreview(false)}
                className="px-4 py-2 rounded-lg font-bold text-white bg-red-500 hover:bg-red-600 transition"
              >
                Cerrar
              </button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {LEVEL_PRIZES.map((prize, idx) => (
                <div key={prize} className="rounded-2xl border-2 border-amber-600 bg-white/80 p-4 text-center shadow-md">
                  <img src={prize} alt={`Premio nivel ${idx + 1}`} className="w-24 h-24 md:w-32 md:h-32 mx-auto object-contain" draggable={false} />
                  <p className="mt-3 text-base font-extrabold text-amber-800">Nivel {idx + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isPaused && (
        <div className="absolute inset-0 z-[65] bg-black/55 flex items-center justify-center px-4">
          <div
            className="w-full max-w-2xl rounded-3xl border-4 border-amber-700 bg-[rgba(255,248,220,0.98)] p-6 shadow-2xl text-center"
            style={{ fontFamily: UI_FONT }}
          >
            <h2 className="text-3xl font-extrabold text-amber-800">Juego en pausa</h2>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-green-600 hover:bg-green-700 transition"
                onClick={() => setIsPaused(false)}
              >
                Continuar
              </button>
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-amber-600 hover:bg-amber-700 transition"
                onClick={handleRetry}
              >
                Volver a intentar
              </button>
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2 text-base font-bold text-white bg-slate-700 hover:bg-slate-800 transition"
                onClick={() => navigate('/map')}
              >
                Volver al mapa principal
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-0 z-10 flex items-end justify-center px-4 pb-0 md:pb-2">
        <div className="relative grid grid-cols-2 gap-4 md:gap-8">
          <div className="relative z-10 flex flex-col items-center gap-1">
            <img
              ref={(el) => {
                animalRefs.current.conejo = el;
              }}
              src={animalImages.conejo[animalStages.conejo]}
              alt={`Conejo ${animalStages.conejo}`}
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
              draggable={false}
            />
            <img
              src={livesImageByStage[animalStages.conejo]}
              alt="Vidas completas conejo"
              className="w-14 h-auto md:w-20 object-contain"
              draggable={false}
            />
          </div>
          <div className="relative z-10 flex flex-col items-center gap-1">
            <img
              ref={(el) => {
                animalRefs.current.capibara = el;
              }}
              src={animalImages.capibara[animalStages.capibara]}
              alt={`Capibara ${animalStages.capibara}`}
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
              draggable={false}
            />
            <img
              src={livesImageByStage[animalStages.capibara]}
              alt="Vidas completas capibara"
              className="w-14 h-auto md:w-20 object-contain"
              draggable={false}
            />
          </div>
          <div className="relative z-30 flex flex-col items-center gap-1">
            <img
              ref={(el) => {
                animalRefs.current.gato = el;
              }}
              src={animalImages.gato[animalStages.gato]}
              alt={`Gato ${animalStages.gato}`}
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
              draggable={false}
            />
            <img
              src={livesImageByStage[animalStages.gato]}
              alt="Vidas completas gato"
              className="w-14 h-auto md:w-20 object-contain"
              draggable={false}
            />
          </div>
          <div className="relative z-30 flex flex-col items-center gap-1">
            <img
              ref={(el) => {
                animalRefs.current.perro = el;
              }}
              src={animalImages.perro[animalStages.perro]}
              alt={`Perro ${animalStages.perro}`}
              className="w-20 h-20 md:w-28 md:h-28 object-contain"
              draggable={false}
            />
            <img
              src={livesImageByStage[animalStages.perro]}
              alt="Vidas completas perro"
              className="w-14 h-auto md:w-20 object-contain"
              draggable={false}
            />
          </div>

          {!assistProta.visible && (
            <img
              src={protaImg}
              alt="Prota"
              className="absolute left-1/2 top-[44%] w-44 h-44 md:w-60 md:h-60 -translate-x-1/2 -translate-y-1/2 object-contain pointer-events-none z-20"
              draggable={false}
            />
          )}
        </div>
      </div>

    </div>
  );
};

export default EmpathyGame;
