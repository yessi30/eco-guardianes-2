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
import caraFelizAlegriaImg from '@/assets/cara feliz alegria.png';
import caraGatitoImg from '@/assets/cara gatito.png';
import caraGatitoPintadaGif from '@/assets/cara gatito pintada.gif';
import { ArrowLeft } from 'lucide-react';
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
import { useLocation, useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import utilesImg from '@/assets/utiles 2.png';
import basuraReciclajeImg from '@/assets/basura reciclaje 2.png';
import React, { useState, useEffect, useRef } from 'react';
import musicaManualidades from '@/assets/musica manualidades.mp4';
import ventanaReciclableImg from '@/assets/ventana basura reciclable.png';
import reciclajeBotellaImg from '@/assets/reciclaje botella.png';
import botellaCortadaImg from '@/assets/botella cortada.png';
import botellaGatoImg from '@/assets/botella gato.png';
import botellaConHuecosImg from '@/assets/botella con huecos.png';
import bottelaUnidaImg from '@/assets/bottela unida.png';
import plantaImg from '@/assets/planta.png';
import plantaConMacetaImg from '@/assets/planta con maceta.png';
import reciclajeCdImg from '@/assets/reciclaje cd.png';
import cdAzulImg from '@/assets/cd azul.png';
import cdRosaImg from '@/assets/cd rosa.png';
import cdAmarilloImg from '@/assets/cd amarillo.png';
import cdMoradoImg from '@/assets/cd morado.png';
import cdVerdeOscuroImg from '@/assets/cd verde oscuro.png';
import cdVerdeClaroImg from '@/assets/cd verde claro.png';
import cdNaranjaImg from '@/assets/cd naranja.png';
import cartonBoton3Img from '@/assets/carton boton 3.png';
import cartonBoton4Img from '@/assets/carton boton 4.png';
import unCartonImg from '@/assets/un carton.png';
import tijeraImg from '@/assets/tijera.png';
import pincelImg from '@/assets/pincel.png';
import pincelAmarilloImg from '@/assets/pincel amarillo.png';
import pincelAzulImg from '@/assets/pincel azul.png';
import pincelVerdeClaroImg from '@/assets/pincel verde claro.png';
import pincelVerdeOscuroImg from '@/assets/pincel verde oscuro.png';
import pincelNaranjaImg from '@/assets/pincel naranja.png';
import pincelRosaImg from '@/assets/pincel rosa.png';
import pincelMarronImg from '@/assets/pincel marron.png';
import pincelRojoImg from '@/assets/pincel rojo.png';
import pincelMoradoImg from '@/assets/pincel morado.png';
import pincelNegroImg from '@/assets/pincel negro.png';
import pincelBlancoImg from '@/assets/pincel blanco.png';
import pinturasAlFrioImg from '@/assets/pinturas al frio.png';
import pegaImg from '@/assets/pega.png';
import mesaImg from '@/assets/mesa.png';
import mariposaImg from '@/assets/mariposa de color.png';
import mariposa2Img from '@/assets/mariposa 2.png';
import portaColoresImg from '@/assets/porta colores.png';
import macetaImg from '@/assets/maceta 2.png';
import maceta1Img from '@/assets/maceta 1.png';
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
import cortandoBotellaGif from '@/assets/cortando botella.gif';
import tijeraCortaGatitoGif from '@/assets/tijera corta gatito.gif';
import pintarGatoGif from '@/assets/pintar gato.gif';
import tijeraHaceAgujerosGif from '@/assets/tijera hace agujeros.gif';
import pegarBotellaGif from '@/assets/pegar botella.gif';
import pintarMariposaGif from '@/assets/pintar mariposa.gif';
import rollosCortadosImg from '@/assets/rollos cortados.png';
import rolloPapelUnoSoloImg from '@/assets/rollo de papel uno solo.png';
import rolloPapelAmarilloImg from '@/assets/rollo de papel amarillo.png';
import rolloPapelAzulImg from '@/assets/rollo de papel azul.png';
import rolloPapelNaranjaImg from '@/assets/rollo de papel naranja.png';
import rolloPapelVerdeClaroImg from '@/assets/rollo de papel verde claro.png';
import rolloPapelVerdeOscuroImg from '@/assets/rollo de papel verde oscuro.png';
import rolloPapelMoradoImg from '@/assets/rollo de papel morado.png';
import rolloPapelAmarilloCortoImg from '@/assets/rollo de papel amarillo corto.png';
import rolloPapelAzulCortoImg from '@/assets/rollo de papel azul corto.png';
import rolloPapelNaranjaCortoImg from '@/assets/rollo de papel naranja corto.png';
import rolloPapelVerdeClaroCortoImg from '@/assets/rollo de papel verde claro corto.png';
import rolloPapelVerdeOscuroCortoImg from '@/assets/rollo de papel verde oscuro corto.png';
import rolloPapelMoradoCortoImg from '@/assets/rollo de papel morado corto.png';
import rolloPapelRosaCortoImg from '@/assets/rosa corto.png';
import rolloPapelMarronCortoImg from '@/assets/marron corto.png';
import rolloPapelUnoSoloCortoImg from '@/assets/rollo de papel uno solo corto.png';
import pincelPintaCdGif from '@/assets/pincel pinta cd.gif';
import pincelRolloPapelGif from '@/assets/pincel rollo de papel.gif';
import pincelPapelColoresGif from '@/assets/pincel papel de colores.gif';
import pincelPintaCaritaGif from '@/assets/pincel pinta carita.gif';
import pincelCaraAlegriaGif from '@/assets/pincel cara alegria.gif';
import pegaSobreRollosGif from '@/assets/pega sobre rollos.gif';
import pegaSobreMariposaColorGif from '@/assets/pega sobre mariposa de color.gif';
import rompecabezaImg from '@/assets/rompecabeza.png';
import mariposaCasiListaImg from '@/assets/mariposa casi lista.png';
import premioManualidades1Img from '@/assets/premio manualidades 1.png';
import premioManualidades2Img from '@/assets/premio manualidades 2.png';
import premioManualidades3Img from '@/assets/premio manualidades 3.png';
import mariposaAmarilloImg from '@/assets/mariposa amarillo.png';
import mariposaAzulImg from '@/assets/mariposa azul.png';
import mariposaNaranjaImg from '@/assets/mariposa naranja.png';
import mariposaMoradoImg from '@/assets/mariposa morado.png';
import mariposaVerdeOscuroImg from '@/assets/mariposa verde oscuro.png';
import mariposaVerdeClaroImg from '@/assets/mariposa verde claro.png';
import mariposaNegroImg from '@/assets/mariposa marron.png';
import mariposaRojaImg from '@/assets/mariposa roja.png';
import mariposaRosaImg from '@/assets/rosa.png';
import mariposaMarronImg from '@/assets/marron.png';
import cartonPintadoAmarilloImg from '@/assets/carton pintado amarillo.png';
import cartonPintadoNaranjaImg from '@/assets/carton pintado naranja.png';
import cartonPintadoAzulImg from '@/assets/carton pintado  azul.png';
import cartonPintadoVerdeClaroImg from '@/assets/carton pintado verde claro.png';
import cartonPintadoVerdeOscuroImg from '@/assets/carton pintado verde oscuro.png';
import cartonPintadoMoradoImg from '@/assets/carton pintado morado.png';
import cartonPintadoMarronImg from '@/assets/carton pintado marron.png';
import alasCortadasAmarilloImg from '@/assets/alas cortadas amarillo.png';
import alasCortadasNaranjaImg from '@/assets/alas cortadas naranja.png';
import alasCortadasAzulImg from '@/assets/alas cortadas azul.png';
import alasCortadasVerdeClaroImg from '@/assets/alas cortadas verde claro.png';
import alasCortadasVerdeOscuroImg from '@/assets/alas cortadas verde oscuro.png';
import alasCortadasMoradoImg from '@/assets/alas cortadas morado.png';
import alasCortadasMarronImg from '@/assets/alas cortadas marron.png';
import tijeraPapelColoresAnim from '@/assets/tijera papel de colores.mp4';

const manualidadesBg = new URL('../assets/fondo manualidades 2.png', import.meta.url).href;
const MANUALIDADES_COUNT_STORAGE_KEY_BASE = 'eco-guardians-manualidades-count';

const getStudentScopedStorageKey = (baseKey: string, playerName: string) => {
  const normalizedPlayerName = playerName.trim().toLowerCase() || 'anon';
  return `${baseKey}:${normalizedPlayerName}`;
};

const loadManualidadesCount = (storageKey: string) => {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return 0;
    const parsed = Number(raw);
    if (Number.isNaN(parsed)) return 0;
    return Math.min(5, Math.max(0, Math.floor(parsed)));
  } catch {
    return 0;
  }
};

const saveManualidadesCount = (storageKey: string, value: number) => {
  localStorage.setItem(storageKey, String(Math.min(5, Math.max(0, Math.floor(value)))));
};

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
  tijera: getMesaPercentPosition(0.22, 0.74),
  pincel: getMesaPercentPosition(0.35, 0.8),
  pinturas: getMesaPercentPosition(0.62, 0.84),
  pega: getMesaPercentPosition(0.86, 0.82),
};

const MESA_FREE_SLOTS = [
  getMesaPercentPosition(0.12, 0.72),
  getMesaPercentPosition(0.33, 0.72),
  getMesaPercentPosition(0.54, 0.72),
  getMesaPercentPosition(0.75, 0.72),
  getMesaPercentPosition(0.16, 0.9),
  getMesaPercentPosition(0.37, 0.9),
  getMesaPercentPosition(0.58, 0.9),
  getMesaPercentPosition(0.79, 0.9),
];
const MATERIAL_MIN_DISTANCE = 10;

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
const TIJERA_CORTANDO_BOTELLA_DURATION_MS = 2400;
const TIJERA_HACE_AGUJEROS_DURATION_MS = 2400;
const PEGAR_BOTELLA_DURATION_MS = 2200;
const PINTAR_MARIPOSA_DURATION_MS = 2600;
const PINCEL_ROLLO_PAPEL_DURATION_MS = 2000;
const PINCEL_PINTA_CARITA_DURATION_MS = 2000;
const PINCEL_PINTA_CD_DURATION_MS = 1800;
const TIJERA_PAPEL_COLORES_DURATION_MS = 2400;
const PEGA_MARIPOSA_COLOR_DURATION_MS = 2200;
const PINCEL_PINTA_GATO_DURATION_MS = 2200;
const MANUALIDAD_STEP_SCORE = 50;

const ROMPECABEZAS_PIECE_COUNT = 4;
const ROMPECABEZAS_MARIPOSA_COLOR_PIECE_COUNT = 6;
const ROMPECABEZAS_MARIPOSA_COLOR_COLS = 3;
const ROMPECABEZAS_ROWS = 2;

type PincelColorKey = 'default' | 'amarillo' | 'azul' | 'verdeClaro' | 'verdeOscuro' | 'naranja' | 'rosa' | 'marron' | 'rojo' | 'morado' | 'negro' | 'blanco';

const ALAS_PEGADAS_ASSETS = import.meta.glob('../assets/*.png', { eager: true, import: 'default' }) as Record<string, string>;

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

const getAlasPegadasImageByColors = (
  alasColor: Exclude<PincelColorKey, 'default'>,
  rolloColor: Exclude<PincelColorKey, 'default'>,
) => {
  const alasColorTokens: Record<Exclude<PincelColorKey, 'default'>, string[]> = {
    amarillo: ['amarillo'],
    azul: ['azul'],
    verdeClaro: ['verde claro'],
    verdeOscuro: ['verde oscuro'],
    naranja: ['naranja'],
    rosa: ['rosa'],
    marron: ['marron'],
    rojo: ['roja', 'rojo'],
    morado: ['morada', 'morado'],
    negro: ['negra', 'negro'],
    blanco: ['blanca', 'blanco'],
  };

  const rolloTokens: Record<Exclude<PincelColorKey, 'default'>, string[]> = {
    amarillo: 'amarillo',
    azul: 'azul',
    verdeClaro: 'verde claro',
    verdeOscuro: 'verde oscuro',
    naranja: 'naranja',
    rosa: 'rosa',
    marron: 'marron',
    rojo: 'rojo',
    morado: 'morado',
    negro: 'negro',
    blanco: 'blanco',
  } as unknown as Record<Exclude<PincelColorKey, 'default'>, string[]>;

  // Convertimos a arrays explícitos para una búsqueda más tolerante.
  const normalizedRolloTokens: Record<Exclude<PincelColorKey, 'default'>, string[]> = {
    amarillo: ['amarillo'],
    azul: ['azul'],
    verdeClaro: ['verde claro'],
    verdeOscuro: ['verde oscuro'],
    naranja: ['naranja'],
    rosa: ['rosa'],
    marron: ['marron'],
    rojo: ['rojo'],
    morado: ['morado'],
    negro: ['negro'],
    blanco: ['blanco'],
  };

  const targetAlasTokens = alasColorTokens[alasColor];
  const targetRolloTokens = normalizedRolloTokens[rolloColor];

  for (const [path, src] of Object.entries(ALAS_PEGADAS_ASSETS)) {
    const fileName = path.split('/').pop() ?? '';
    const normalizedName = normalizeText(fileName);
    if (!normalizedName.includes('alas pegadas')) continue;
    if (!normalizedName.includes('con rollo de papel')) continue;

    const [alasSection, rolloSectionRaw] = normalizedName.split('con rollo de papel');
    const alasSectionClean = normalizeText(alasSection.replace(/alas pegadas/g, ' ').replace(/pegadas/g, ' '));
    const rolloSection = normalizeText((rolloSectionRaw ?? '').replace('.png', ''));

    if (!targetAlasTokens.some(token => alasSectionClean.includes(token))) continue;
    if (!targetRolloTokens.some(token => rolloSection.includes(token))) continue;

    return src;
  }

  return null;
};

const PINCEL_COLOR_IMAGE: Record<Exclude<PincelColorKey, 'default'>, string> = {
  amarillo: pincelAmarilloImg,
  azul: pincelAzulImg,
  verdeClaro: pincelVerdeClaroImg,
  verdeOscuro: pincelVerdeOscuroImg,
  naranja: pincelNaranjaImg,
  rosa: pincelRosaImg,
  marron: pincelMarronImg,
  rojo: pincelRojoImg,
  morado: pincelMoradoImg,
  negro: pincelNegroImg,
  blanco: pincelBlancoImg,
};

const PINCEL_COLOR_OPTIONS_DEFAULT: Array<{ key: Exclude<PincelColorKey, 'default'>; label: string; swatch: string }> = [
  { key: 'amarillo', label: 'Amarillo', swatch: '#facc15' },
  { key: 'naranja', label: 'Naranja', swatch: '#f97316' },
  { key: 'verdeClaro', label: 'Verde claro', swatch: '#84cc16' },
  { key: 'verdeOscuro', label: 'Verde oscuro', swatch: '#166534' },
  { key: 'negro', label: 'Negro', swatch: '#111827' },
  { key: 'morado', label: 'Morado', swatch: '#7e22ce' },
];

const PINCEL_COLOR_OPTIONS_MARIPOSA_COLOR: Array<{ key: Exclude<PincelColorKey, 'default'>; label: string; swatch: string }> = [
  { key: 'amarillo', label: 'Amarillo', swatch: '#facc15' },
  { key: 'naranja', label: 'Naranja', swatch: '#f97316' },
  { key: 'azul', label: 'Azul', swatch: '#2563eb' },
  { key: 'verdeClaro', label: 'Verde claro', swatch: '#84cc16' },
  { key: 'verdeOscuro', label: 'Verde oscuro', swatch: '#166534' },
  { key: 'marron', label: 'Marrón', swatch: '#92400e' },
  { key: 'morado', label: 'Morado', swatch: '#7e22ce' },
];

const PINCEL_COLOR_OPTIONS_PORTA_COLORES: Array<{ key: Exclude<PincelColorKey, 'default'>; label: string; swatch: string }> = [
  { key: 'amarillo', label: 'Amarillo', swatch: '#facc15' },
  { key: 'azul', label: 'Azul', swatch: '#2563eb' },
  { key: 'morado', label: 'Morado', swatch: '#7e22ce' },
  { key: 'verdeOscuro', label: 'Verde oscuro', swatch: '#166534' },
  { key: 'verdeClaro', label: 'Verde claro', swatch: '#84cc16' },
  { key: 'naranja', label: 'Naranja', swatch: '#f97316' },
  { key: 'marron', label: 'Marrón', swatch: '#92400e' },
];

const PINCEL_COLOR_OPTIONS_MACETA2: Array<{ key: Exclude<PincelColorKey, 'default'>; label: string; swatch: string }> = [
  { key: 'azul', label: 'Azul', swatch: '#2563eb' },
  { key: 'naranja', label: 'Naranja', swatch: '#f97316' },
  { key: 'marron', label: 'Marrón', swatch: '#92400e' },
  { key: 'verdeClaro', label: 'Verde claro', swatch: '#84cc16' },
  { key: 'verdeOscuro', label: 'Verde oscuro', swatch: '#166534' },
  { key: 'amarillo', label: 'Amarillo', swatch: '#facc15' },
  { key: 'blanco', label: 'Blanco', swatch: '#f8fafc' },
];

const PINCEL_COLOR_OPTION_NEGRO: { key: Exclude<PincelColorKey, 'default'>; label: string; swatch: string } = {
  key: 'negro',
  label: 'Negro',
  swatch: '#111827',
};

const getCdImageByColor = (color: Exclude<PincelColorKey, 'default'>) => {
  switch (color) {
    case 'azul':
      return cdAzulImg;
    case 'rosa':
      return cdRosaImg;
    case 'amarillo':
      return cdAmarilloImg;
    case 'morado':
      return cdMoradoImg;
    case 'verdeOscuro':
      return cdVerdeOscuroImg;
    case 'verdeClaro':
      return cdVerdeClaroImg;
    case 'naranja':
      return cdNaranjaImg;
    default:
      return reciclajeCdImg;
  }
};

const getBotellaGatoImageByColor = (color: Exclude<PincelColorKey, 'default'> | null) => {
  switch (color) {
    case 'naranja':
      return new URL('../assets/botella gato naranja.png', import.meta.url).href;
    case 'verdeClaro':
      return new URL('../assets/botella gato verde claro.png', import.meta.url).href;
    case 'verdeOscuro':
      return new URL('../assets/botella gato verde oscuro.png', import.meta.url).href;
    case 'amarillo':
      return new URL('../assets/botella gato amarillo.png', import.meta.url).href;
    case 'blanco':
      return new URL('../assets/botella gato blanco.png', import.meta.url).href;
    case 'marron':
      return new URL('../assets/botella gato marron.png', import.meta.url).href;
    case 'azul':
      return new URL('../assets/botella gato azul.png', import.meta.url).href;
    default:
      return botellaGatoImg;
  }
};

const getRolloPapelImageByColor = (color: Exclude<PincelColorKey, 'default'>) => {
  switch (color) {
    case 'amarillo':
      return rolloPapelAmarilloImg;
    case 'naranja':
      return rolloPapelNaranjaImg;
    case 'azul':
      return rolloPapelAzulImg;
    case 'verdeClaro':
      return rolloPapelVerdeClaroImg;
    case 'verdeOscuro':
      return rolloPapelVerdeOscuroImg;
    case 'morado':
      return rolloPapelMoradoImg;
    case 'rosa':
      return mariposaRosaImg;
    case 'marron':
      return mariposaMarronImg;
    default:
      return rolloPapelUnoSoloImg;
  }
};

const getRolloPapelCortoImageByColor = (color: Exclude<PincelColorKey, 'default'>) => {
  switch (color) {
    case 'amarillo':
      return rolloPapelAmarilloCortoImg;
    case 'naranja':
      return rolloPapelNaranjaCortoImg;
    case 'azul':
      return rolloPapelAzulCortoImg;
    case 'verdeClaro':
      return rolloPapelVerdeClaroCortoImg;
    case 'verdeOscuro':
      return rolloPapelVerdeOscuroCortoImg;
    case 'morado':
      return rolloPapelMoradoCortoImg;
    case 'rosa':
      return rolloPapelRosaCortoImg;
    case 'marron':
      return rolloPapelMarronCortoImg;
    default:
      return rolloPapelUnoSoloCortoImg;
  }
};

const getRolloPapelImageByVariant = (
  shape: 'normal' | 'corto' | null,
  color: Exclude<PincelColorKey, 'default'> | null,
) => {
  if (!color) {
    return shape === 'corto' ? rolloPapelUnoSoloCortoImg : rolloPapelUnoSoloImg;
  }

  return shape === 'corto' ? getRolloPapelCortoImageByColor(color) : getRolloPapelImageByColor(color);
};

const FINAL_PORTA_ROLLO_OFFSETS = [
  { x: -24, y: -52 },
  { x: 24, y: -48 },
  { x: 0, y: -16 },
];

const getCartonPintadoImageByColor = (color: Exclude<PincelColorKey, 'default'>) => {
  switch (color) {
    case 'amarillo':
      return cartonPintadoAmarilloImg;
    case 'naranja':
      return cartonPintadoNaranjaImg;
    case 'azul':
      return cartonPintadoAzulImg;
    case 'verdeClaro':
      return cartonPintadoVerdeClaroImg;
    case 'verdeOscuro':
      return cartonPintadoVerdeOscuroImg;
    case 'morado':
      return cartonPintadoMoradoImg;
    case 'marron':
      return cartonPintadoMarronImg;
    default:
      return unCartonImg;
  }
};

const getAlasCortadasImageByColor = (color: Exclude<PincelColorKey, 'default'>) => {
  switch (color) {
    case 'amarillo':
      return alasCortadasAmarilloImg;
    case 'naranja':
      return alasCortadasNaranjaImg;
    case 'azul':
      return alasCortadasAzulImg;
    case 'verdeClaro':
      return alasCortadasVerdeClaroImg;
    case 'verdeOscuro':
      return alasCortadasVerdeOscuroImg;
    case 'morado':
      return alasCortadasMoradoImg;
    case 'marron':
      return alasCortadasMarronImg;
    default:
      return unCartonImg;
  }
};

const MARIPOSA_FINAL_BY_PINCEL: Record<Exclude<PincelColorKey, 'default'>, string> = {
  amarillo: mariposaAmarilloImg,
  azul: mariposaAzulImg,
  verdeClaro: mariposaVerdeClaroImg,
  verdeOscuro: mariposaVerdeOscuroImg,
  naranja: mariposaNaranjaImg,
  rosa: mariposaRosaImg,
  marron: mariposaMarronImg,
  rojo: mariposaRojaImg,
  morado: mariposaMoradoImg,
  negro: mariposaNegroImg,
  blanco: mariposaImg,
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
type ManualidadesPrizeTier = 1 | 2 | 3;

const ManualidadesGame = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, addScore, addAchievement, completeLevel } = useGame();
  const manualidadesCountStorageKey = getStudentScopedStorageKey(
    MANUALIDADES_COUNT_STORAGE_KEY_BASE,
    state.playerName,
  );
  const isMariposaDeColorRoute = location.pathname === '/game/manualidades/play/mariposadecolor';
  const isPortaColoresRoute = location.pathname === '/game/manualidades/play/portacolores';
  const isMaceta2Route = location.pathname === '/game/manualidades/play/maceta2';
  const isMaceta1Route =
    location.pathname === '/game/manualidades/play/maceta1' ||
    location.pathname === '/game/manualidades/play/maceta2';
  const [showReciclajeModal, setShowReciclajeModal] = useState(false);
  const [showBotellaMesa, setShowBotellaMesa] = useState(false);
  const [showUtilesModal, setShowUtilesModal] = useState(false);
  const [showCdMesa, setShowCdMesa] = useState(false);
  const [cdPintadoColor, setCdPintadoColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [showCarton3Mesa, setShowCarton3Mesa] = useState(false);
  const [showCarton4Mesa, setShowCarton4Mesa] = useState(false);
  const [rolloUnoSoloCount, setRolloUnoSoloCount] = useState(0);
  const [rolloUnoSoloStates, setRolloUnoSoloStates] = useState<Array<'normal' | 'corto' | null>>([]);
  const [rolloUnoSoloColors, setRolloUnoSoloColors] = useState<Array<Exclude<PincelColorKey, 'default'> | null>>([]);
  const [rolloUnoSoloPositions, setRolloUnoSoloPositions] = useState<Array<{ x: number; y: number }>>([]);
  const [rolloSeleccionadoParaCorte, setRolloSeleccionadoParaCorte] = useState<number | null>(null);
  const [rolloSeleccionadoParaPintar, setRolloSeleccionadoParaPintar] = useState<number | null>(null);
  const [showRolloCorteModal, setShowRolloCorteModal] = useState(false);
  const [showPortaColoresOrdenModal, setShowPortaColoresOrdenModal] = useState(false);
  const [portaColoresOrdenRollos, setPortaColoresOrdenRollos] = useState([0, 1, 2]);
  const [portaColoresPegaOverlapLocked, setPortaColoresPegaOverlapLocked] = useState(false);
  const [showPortaColoresComposicionFinal, setShowPortaColoresComposicionFinal] = useState(false);
  const [portaColoresComposicionPos, setPortaColoresComposicionPos] = useState({ x: 0, y: 0 });
  const [showTijeraMesa, setShowTijeraMesa] = useState(false);
  const [showPincelMesa, setShowPincelMesa] = useState(false);
  const [showPinturasMesa, setShowPinturasMesa] = useState(false);
  const [showPegaMesa, setShowPegaMesa] = useState(false);
  const [showPincelColorModal, setShowPincelColorModal] = useState(false);
  const [selectedPincelColor, setSelectedPincelColor] = useState<PincelColorKey>('default');
  const [pincelPinturaOverlapLocked, setPincelPinturaOverlapLocked] = useState(false);
  const [pincelCdOverlapLocked, setPincelCdOverlapLocked] = useState(false);
  const [pincelGatoOverlapLocked, setPincelGatoOverlapLocked] = useState(false);
  const [pincelGatoCaraOverlapLocked, setPincelGatoCaraOverlapLocked] = useState(false);
  const [pincelMariposaOverlapLocked, setPincelMariposaOverlapLocked] = useState(false);
  const [showFinalizarPinturaModal, setShowFinalizarPinturaModal] = useState(false);
  const [showPremiosManualidadesModal, setShowPremiosManualidadesModal] = useState(false);
  const [showPremioManualidadesModal, setShowPremioManualidadesModal] = useState(false);
  const [manualidadesPrizeTier, setManualidadesPrizeTier] = useState<ManualidadesPrizeTier | null>(null);
  const [mariposa2Terminada, setMariposa2Terminada] = useState(false);
  const [showMariposaTutorialModal, setShowMariposaTutorialModal] = useState(false);
  const [mariposaTutorialStep, setMariposaTutorialStep] = useState(0);
  const [mariposaTutorialMode, setMariposaTutorialMode] = useState<TutorialMode>('normal');
  const [materialPositions, setMaterialPositions] = useState<Record<MaterialKey, { x: number; y: number }>>(DEFAULT_MATERIAL_POSITIONS);
  const [showMariposa2Ruta, setShowMariposa2Ruta] = useState(false);
  const [showTijeraPicandoAnim, setShowTijeraPicandoAnim] = useState(false);
  const [showCortandoBotellaAnim, setShowCortandoBotellaAnim] = useState(false);
  const [cortandoBotellaPos, setCortandoBotellaPos] = useState({ x: 0, y: 0 });
  const [botellaCortada, setBotellaCortada] = useState(false);
  const [botellaConHuecos, setBotellaConHuecos] = useState(false);
  const [botellaUnida, setBotellaUnida] = useState(false);
  const [botellaGatoColor, setBotellaGatoColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [showPlantaMesa, setShowPlantaMesa] = useState(false);
  const [plantaPos, setPlantaPos] = useState({ x: 0, y: 0 });
  const [showPlantaConMacetaMesa, setShowPlantaConMacetaMesa] = useState(false);
  const [showCaraGatitoPintada, setShowCaraGatitoPintada] = useState(false);
  const [showCaraGatitoPintadaAnim, setShowCaraGatitoPintadaAnim] = useState(false);
  const [caraGatitoPintadaPos, setCaraGatitoPintadaPos] = useState({ x: 0, y: 0 });
  const [showPintarGatoAnim, setShowPintarGatoAnim] = useState(false);
  const [pintarGatoPos, setPintarGatoPos] = useState({ x: 0, y: 0 });
  const [showPegarBotellaAnim, setShowPegarBotellaAnim] = useState(false);
  const [pegarBotellaPos, setPegarBotellaPos] = useState({ x: 0, y: 0 });
  const [showTijeraHaceAgujerosAnim, setShowTijeraHaceAgujerosAnim] = useState(false);
  const [tijeraHaceAgujerosPos, setTijeraHaceAgujerosPos] = useState({ x: 0, y: 0 });
  const [tijeraBotellaOverlapLocked, setTijeraBotellaOverlapLocked] = useState(false);
  const [tijeraBotellaHuecosOverlapLocked, setTijeraBotellaHuecosOverlapLocked] = useState(false);
  const [pegaBotellaOverlapLocked, setPegaBotellaOverlapLocked] = useState(false);
  const [plantaMacetaOverlapLocked, setPlantaMacetaOverlapLocked] = useState(false);
  const [mariposa2CorteCompleto, setMariposa2CorteCompleto] = useState(false);
  const [mariposa2CasiLista, setMariposa2CasiLista] = useState(false);
  const [mariposa2Finalizada, setMariposa2Finalizada] = useState(false);
  const [mariposa2FinalColor, setMariposa2FinalColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [mariposa2FinalImage, setMariposa2FinalImage] = useState<string | null>(null);
  const [showPintaMariposaMsg, setShowPintaMariposaMsg] = useState(false);
  const [tijeraPicandoPos, setTijeraPicandoPos] = useState({ x: 0, y: 0 });
  const [showPegaSobreRollosAnim, setShowPegaSobreRollosAnim] = useState(false);
  const [pegaSobreRollosPos, setPegaSobreRollosPos] = useState({ x: 0, y: 0 });
  const [showPintarMariposaAnim, setShowPintarMariposaAnim] = useState(false);
  const [pintarMariposaPos, setPintarMariposaPos] = useState({ x: 0, y: 0 });
  const [showPincelRolloPapelAnim, setShowPincelRolloPapelAnim] = useState(false);
  const [pincelRolloPapelPos, setPincelRolloPapelPos] = useState({ x: 0, y: 0 });
  const [pincelRolloPapelOverlapLocked, setPincelRolloPapelOverlapLocked] = useState(false);
  const [showPincelPapelColoresAnim, setShowPincelPapelColoresAnim] = useState(false);
  const [pincelPapelColoresPos, setPincelPapelColoresPos] = useState({ x: 0, y: 0 });
  const [pincelCartonOverlapLocked, setPincelCartonOverlapLocked] = useState(false);
  const [carton3PintadoColor, setCarton3PintadoColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [showTijeraPapelColoresAnim, setShowTijeraPapelColoresAnim] = useState(false);
  const [tijeraPapelColoresPos, setTijeraPapelColoresPos] = useState({ x: 0, y: 0 });
  const [tijeraCartonOverlapLocked, setTijeraCartonOverlapLocked] = useState(false);
  const [carton3CortadoColor, setCarton3CortadoColor] = useState<Exclude<PincelColorKey, 'default'> | null>(null);
  const [showPegaSobreMariposaColorAnim, setShowPegaSobreMariposaColorAnim] = useState(false);
  const [pegaSobreMariposaColorPos, setPegaSobreMariposaColorPos] = useState({ x: 0, y: 0 });
  const [pegaMariposaColorOverlapLocked, setPegaMariposaColorOverlapLocked] = useState(false);
  const [pegaMariposaColorAnimPlayed, setPegaMariposaColorAnimPlayed] = useState(false);
  const [alasPegadasImage, setAlasPegadasImage] = useState<string | null>(null);
  const [showMariposaColorFinalMesa, setShowMariposaColorFinalMesa] = useState(false);
  const [mariposaColorFinalPos, setMariposaColorFinalPos] = useState({ x: DEFAULT_MATERIAL_POSITIONS.carton4.x, y: DEFAULT_MATERIAL_POSITIONS.carton4.y });
  const [showPincelPintaCaritaAnim, setShowPincelPintaCaritaAnim] = useState(false);
  const [pincelPintaCaritaPos, setPincelPintaCaritaPos] = useState({ x: 0, y: 0 });
  const [showPincelPintaCdAnim, setShowPincelPintaCdAnim] = useState(false);
  const [pincelPintaCdPos, setPincelPintaCdPos] = useState({ x: 0, y: 0 });
  const [showCaraPintada, setShowCaraPintada] = useState(false);
  const [showManualidadListaModal, setShowManualidadListaModal] = useState(false);
  const [manualidadListaCelebrada, setManualidadListaCelebrada] = useState(false);
  const [manualidadesCount, setManualidadesCount] = useState(() => loadManualidadesCount(manualidadesCountStorageKey));
  const [manualidadesStars, setManualidadesStars] = useState(0);
  const [manualidadContadaEnSesion, setManualidadContadaEnSesion] = useState(false);
  const [showRompecabezasModal, setShowRompecabezasModal] = useState(false);
  const [pegaSobreRollosAnimPlayed, setPegaSobreRollosAnimPlayed] = useState(false);
  const [rompecabezasPool, setRompecabezasPool] = useState<number[]>([]);
  const [rompecabezasBoard, setRompecabezasBoard] = useState<Array<number | null>>([null, null, null, null]);
  const [selectedPuzzlePiece, setSelectedPuzzlePiece] = useState<number | null>(null);
  const [rompecabezasCompletado, setRompecabezasCompletado] = useState(false);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const reciclajeDropRef = useRef<HTMLButtonElement | null>(null);
  const pincelPinturaModalTriggerRef = useRef(false);
  const lastPincelColorModalOpenAtRef = useRef(0);
  const completedManualidadStepsRef = useRef<Set<string>>(new Set());
  const utilesDropRef = useRef<HTMLButtonElement | null>(null);
  const utilesDropMobileRef = useRef<HTMLButtonElement | null>(null);
  const dragMaterialRef = useRef<{ key: MaterialKey; offsetX: number; offsetY: number } | null>(null);
  const isMariposaColorPuzzleReady = isMariposaDeColorRoute && Boolean(carton3CortadoColor) && Boolean(mariposa2FinalColor);
  const alasPegadasImageResolved = isMariposaColorPuzzleReady
    ? getAlasPegadasImageByColors(
        carton3CortadoColor as Exclude<PincelColorKey, 'default'>,
        mariposa2FinalColor as Exclude<PincelColorKey, 'default'>,
      )
    : null;
  const puzzlePieceCount = isMariposaColorPuzzleReady ? ROMPECABEZAS_MARIPOSA_COLOR_PIECE_COUNT : ROMPECABEZAS_PIECE_COUNT;
  const puzzleCols = isMariposaColorPuzzleReady ? ROMPECABEZAS_MARIPOSA_COLOR_COLS : 2;
  const puzzleRows = ROMPECABEZAS_ROWS;
  const puzzlePieceSize = isMariposaColorPuzzleReady ? 96 : 110;
  const puzzleImageSrc = isMariposaColorPuzzleReady ? (alasPegadasImageResolved ?? rompecabezaImg) : rompecabezaImg;
  const portaColoresCorteCompletado =
    isPortaColoresRoute &&
    rolloUnoSoloCount >= 3 &&
    rolloUnoSoloStates.length >= 3 &&
    rolloUnoSoloStates.slice(0, 3).every(state => state !== null);
  const portaColoresPinturaCompletada =
    portaColoresCorteCompletado &&
    rolloUnoSoloColors.length >= 3 &&
    rolloUnoSoloColors.slice(0, 3).every(color => color !== null) &&
    cdPintadoColor !== null;
  const pincelNegroBloqueaPinturas = isPortaColoresRoute && showPortaColoresComposicionFinal && selectedPincelColor === 'negro';

  const getPortaRolloBasePosition = (index: number) => ({
    x: materialPositions.carton4.x - 8 + index * 8,
    y: materialPositions.carton4.y + (index % 2 === 0 ? 0 : -2),
  });

  const getPortaRolloPosition = (index: number) => rolloUnoSoloPositions[index] ?? getPortaRolloBasePosition(index);

  const awardManualidadStep = (stepKey: string, isCompleted: boolean) => {
    if (!isCompleted) return;
    if (completedManualidadStepsRef.current.has(stepKey)) return;
    completedManualidadStepsRef.current.add(stepKey);
    addScore(MANUALIDAD_STEP_SCORE, 'Juego manualidades', 'Paso completado de manualidad');
    setManualidadesStars((prev) => prev + MANUALIDAD_STEP_SCORE);
  };

  const getPrizeTierByManualidadesCount = (count: number): ManualidadesPrizeTier | null => {
    if (count === 1) return 1;
    if (count === 3) return 2;
    if (count === 5) return 3;
    return null;
  };

  const getPremioManualidadesImage = (tier: ManualidadesPrizeTier) => {
    if (tier === 1) return premioManualidades1Img;
    if (tier === 2) return premioManualidades2Img;
    return premioManualidades3Img;
  };

  useEffect(() => {
    setManualidadesCount(loadManualidadesCount(manualidadesCountStorageKey));
  }, [manualidadesCountStorageKey]);

  useEffect(() => {
    // Las estrellas de Manualidades son por partida: siempre comienzan en 0.
    setManualidadesStars(0);
  }, [state.playerName]);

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
    awardManualidadStep('mariposa_base_cortada', mariposa2CorteCompleto);
    awardManualidadStep('mariposa_rompecabezas_completo', mariposa2CasiLista);
    awardManualidadStep('mariposa_pintada', mariposa2Finalizada);
    awardManualidadStep('mariposa_color_ensamblada', showMariposaColorFinalMesa);
    awardManualidadStep('mariposa_cara_pintada', showCaraPintada);

    awardManualidadStep('maceta_botella_cortada', botellaCortada);
    awardManualidadStep('maceta_agujeros_hechos', botellaConHuecos);
    awardManualidadStep('maceta_botella_unida', botellaUnida);
    awardManualidadStep('maceta_planta_colocada', showPlantaConMacetaMesa);

    awardManualidadStep('maceta_gato_pintada', Boolean(botellaGatoColor));
    awardManualidadStep('maceta_gato_cara_pintada', showCaraGatitoPintada);

    awardManualidadStep('porta_cd_pintado', Boolean(cdPintadoColor));
    awardManualidadStep('porta_rollos_cortados', portaColoresCorteCompletado);
    awardManualidadStep('porta_rollos_pintados', portaColoresPinturaCompletada);
    awardManualidadStep('porta_composicion_final', showPortaColoresComposicionFinal);
  }, [
    mariposa2CorteCompleto,
    mariposa2CasiLista,
    mariposa2Finalizada,
    showMariposaColorFinalMesa,
    showCaraPintada,
    botellaCortada,
    botellaConHuecos,
    botellaUnida,
    showPlantaConMacetaMesa,
    botellaGatoColor,
    showCaraGatitoPintada,
    cdPintadoColor,
    portaColoresCorteCompletado,
    portaColoresPinturaCompletada,
    showPortaColoresComposicionFinal,
    addScore,
  ]);

  useEffect(() => {
    if (!showCortandoBotellaAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowCortandoBotellaAnim(false);
      setBotellaCortada(true);
      setTijeraBotellaOverlapLocked(false);
      setMaterialPositions((prev) => ({
        ...prev,
        tijera: { ...DEFAULT_MATERIAL_POSITIONS.tijera },
      }));
    }, TIJERA_CORTANDO_BOTELLA_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showCortandoBotellaAnim]);

  useEffect(() => {
    if (!showTijeraHaceAgujerosAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowTijeraHaceAgujerosAnim(false);
      setBotellaConHuecos(true);
      setTijeraBotellaHuecosOverlapLocked(false);
    }, TIJERA_HACE_AGUJEROS_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showTijeraHaceAgujerosAnim]);

  useEffect(() => {
    if (!showPegarBotellaAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPegarBotellaAnim(false);
      setBotellaUnida(true);
      setShowPlantaMesa(true);
      setPlantaPos({
        x: Math.min(materialPositions.botella.x + 12, 95),
        y: Math.max(materialPositions.botella.y - 5, 5),
      });
      setPegaBotellaOverlapLocked(false);
    }, PEGAR_BOTELLA_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPegarBotellaAnim, materialPositions.botella.x, materialPositions.botella.y]);

  useEffect(() => {
    if (!showPintarGatoAnim || !isMaceta2Route || selectedPincelColor === 'default') return;
    const timeoutId = window.setTimeout(() => {
      setShowPintarGatoAnim(false);
      setBotellaGatoColor(selectedPincelColor as Exclude<PincelColorKey, 'default'>);
      setMaterialPositions((prev) => ({
        ...prev,
        pincel: { ...DEFAULT_MATERIAL_POSITIONS.pincel },
      }));
    }, PINCEL_PINTA_GATO_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPintarGatoAnim, isMaceta2Route, selectedPincelColor]);

  useEffect(() => {
    if (!showCaraGatitoPintadaAnim || !isMaceta2Route) return;
    const timeoutId = window.setTimeout(() => {
      setShowCaraGatitoPintadaAnim(false);
      setShowCaraGatitoPintada(true);
      setMaterialPositions((prev) => ({
        ...prev,
        pincel: { ...DEFAULT_MATERIAL_POSITIONS.pincel },
      }));
      setPincelGatoCaraOverlapLocked(false);
    }, PINCEL_PINTA_GATO_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showCaraGatitoPintadaAnim, isMaceta2Route]);

  useEffect(() => {
    if (!isMariposaDeColorRoute) return;
    setShowMariposa2Ruta(true);
  }, [isMariposaDeColorRoute]);

  useEffect(() => {
    if (!isMaceta1Route) return;
    setShowMariposa2Ruta(true);
  }, [isMaceta1Route]);

  useEffect(() => {
    if (!showPegaSobreRollosAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPegaSobreRollosAnim(false);
      setShowRompecabezasModal(true);
    }, 2200);
    return () => window.clearTimeout(timeoutId);
  }, [showPegaSobreRollosAnim]);

  useEffect(() => {
    if (!showPegaSobreMariposaColorAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPegaSobreMariposaColorAnim(false);
      setShowRompecabezasModal(true);
    }, PEGA_MARIPOSA_COLOR_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPegaSobreMariposaColorAnim]);

  useEffect(() => {
    if (!showPincelRolloPapelAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPincelRolloPapelAnim(false);
      if (isPortaColoresRoute) {
        if (selectedPincelColor !== 'default' && rolloSeleccionadoParaPintar !== null) {
          setRolloUnoSoloColors(prev => prev.map((color, index) => (index === rolloSeleccionadoParaPintar ? (selectedPincelColor as Exclude<PincelColorKey, 'default'>) : color)));
        }
        setRolloSeleccionadoParaPintar(null);
        return;
      }

      if (selectedPincelColor !== 'default') {
        setMariposa2Finalizada(true);
        setMariposa2FinalColor(selectedPincelColor as Exclude<PincelColorKey, 'default'>);
      }
    }, PINCEL_ROLLO_PAPEL_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPincelRolloPapelAnim, selectedPincelColor, isPortaColoresRoute, rolloSeleccionadoParaPintar]);

  useEffect(() => {
    if (!showPincelPapelColoresAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPincelPapelColoresAnim(false);
      if (selectedPincelColor !== 'default') {
        setCarton3PintadoColor(selectedPincelColor as Exclude<PincelColorKey, 'default'>);
        setCarton3CortadoColor(null);
      }
    }, PINCEL_ROLLO_PAPEL_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPincelPapelColoresAnim, selectedPincelColor]);

  useEffect(() => {
    if (!showTijeraPapelColoresAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowTijeraPapelColoresAnim(false);
      if (carton3PintadoColor) {
        setCarton3CortadoColor(carton3PintadoColor);
      }
    }, TIJERA_PAPEL_COLORES_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showTijeraPapelColoresAnim, carton3PintadoColor]);

  useEffect(() => {
    if (!showPintarMariposaAnim || !mariposa2CasiLista || selectedPincelColor === 'default') return;
    const timeoutId = window.setTimeout(() => {
      setShowPintarMariposaAnim(false);
      const finalColor = selectedPincelColor as Exclude<PincelColorKey, 'default'>;
      const finalImage = finalColor === 'marron' ? mariposaMarronImg : MARIPOSA_FINAL_BY_PINCEL[finalColor];
      setMariposa2Finalizada(true);
      setMariposa2FinalColor(finalColor);
      setMariposa2FinalImage(finalImage);
      setShowFinalizarPinturaModal(true);
    }, PINTAR_MARIPOSA_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPintarMariposaAnim, mariposa2CasiLista, selectedPincelColor]);

  useEffect(() => {
    if (!showPincelPintaCaritaAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPincelPintaCaritaAnim(false);
      setShowCaraPintada(true);
      // Si estamos en porta colores y composición final, mostrar modal de felicitaciones
      if (isPortaColoresRoute && showPortaColoresComposicionFinal) {
        setShowManualidadListaModal(true);
      }
    }, PINCEL_PINTA_CARITA_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPincelPintaCaritaAnim, isPortaColoresRoute, showPortaColoresComposicionFinal]);

  useEffect(() => {
    if (!showPincelPintaCdAnim) return;
    const timeoutId = window.setTimeout(() => {
      setShowPincelPintaCdAnim(false);
      if (selectedPincelColor === 'default') return;
      const coloresSoportados: Array<Exclude<PincelColorKey, 'default'>> = ['azul', 'rosa', 'amarillo', 'morado', 'verdeOscuro', 'verdeClaro', 'naranja'];
      if (!coloresSoportados.includes(selectedPincelColor as Exclude<PincelColorKey, 'default'>)) return;
      setCdPintadoColor(selectedPincelColor as Exclude<PincelColorKey, 'default'>);
    }, PINCEL_PINTA_CD_DURATION_MS);
    return () => window.clearTimeout(timeoutId);
  }, [showPincelPintaCdAnim, selectedPincelColor]);

  useEffect(() => {
    if (manualidadListaCelebrada || !showMariposa2Ruta || !showCaraPintada) return;

    const mariposaTerminada = isMariposaDeColorRoute && showMariposaColorFinalMesa;
    const portaColoresTerminada = isPortaColoresRoute && showPortaColoresComposicionFinal;

    if (!mariposaTerminada && !portaColoresTerminada) return;

    setManualidadListaCelebrada(true);
    setShowManualidadListaModal(true);
  }, [
    manualidadListaCelebrada,
    showMariposa2Ruta,
    showCaraPintada,
    isMariposaDeColorRoute,
    showMariposaColorFinalMesa,
    isPortaColoresRoute,
    showPortaColoresComposicionFinal,
  ]);

  useEffect(() => {
    if (!isMaceta2Route || !showMariposa2Ruta || !showCaraGatitoPintada || manualidadListaCelebrada) return;

    const timeoutId = window.setTimeout(() => {
      setManualidadListaCelebrada(true);
      setShowManualidadListaModal(true);
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [isMaceta2Route, showMariposa2Ruta, showCaraGatitoPintada, manualidadListaCelebrada]);

  useEffect(() => {
    if (!showManualidadListaModal || manualidadContadaEnSesion) return;
    const nextCount = Math.min(5, manualidadesCount + 1);
    setManualidadesCount(nextCount);
    saveManualidadesCount(manualidadesCountStorageKey, nextCount);
    completeLevel('manualidades');

    const unlockedTier = getPrizeTierByManualidadesCount(nextCount);
    if (unlockedTier) {
      addAchievement(`manualidades_prize_${unlockedTier}`);
      setManualidadesPrizeTier(unlockedTier);
    }

    setManualidadContadaEnSesion(true);
  }, [
    showManualidadListaModal,
    manualidadContadaEnSesion,
    manualidadesCount,
    completeLevel,
    addAchievement,
    manualidadesCountStorageKey,
  ]);

  // Detección de pincel sobre pinturas para escoger color
  useEffect(() => {
    if (pincelNegroBloqueaPinturas) {
      if (showPincelColorModal) setShowPincelColorModal(false);
      if (pincelPinturaOverlapLocked) setPincelPinturaOverlapLocked(false);
      pincelPinturaModalTriggerRef.current = false;
      return;
    }

    if (!showMariposa2Ruta || mariposa2Terminada || !showPincelMesa || !showPinturasMesa) {
      pincelPinturaModalTriggerRef.current = false;
      return;
    }

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.pinturas.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.pinturas.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelPinturaOverlapLocked) setPincelPinturaOverlapLocked(false);
      pincelPinturaModalTriggerRef.current = false;
      return;
    }

    if (isMariposaDeColorRoute && showMariposaColorFinalMesa) {
      setShowPincelColorModal(false);
      setPincelPinturaOverlapLocked(true);
      pincelPinturaModalTriggerRef.current = true;
      return;
    }

    const now = Date.now();
    if (now - lastPincelColorModalOpenAtRef.current < 500) return;
    if (showPincelColorModal || pincelPinturaOverlapLocked || pincelPinturaModalTriggerRef.current) return;

    pincelPinturaModalTriggerRef.current = true;
    lastPincelColorModalOpenAtRef.current = now;
    setPincelPinturaOverlapLocked(true);
    setMaterialPositions((prev) => ({
      ...prev,
      pincel: { ...DEFAULT_MATERIAL_POSITIONS.pincel },
    }));
    setShowPincelColorModal(true);
  }, [
    showMariposa2Ruta,
    mariposa2Terminada,
    showPincelMesa,
    showPinturasMesa,
    isMariposaDeColorRoute,
    showMariposaColorFinalMesa,
    selectedPincelColor,
    showPincelColorModal,
    pincelPinturaOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.pinturas.x,
    materialPositions.pinturas.y,
    pincelNegroBloqueaPinturas,
  ]);

  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposaColorFinalMesa) return;
    if (selectedPincelColor === 'negro') return;
    setSelectedPincelColor('negro');
    setShowPincelColorModal(false);
  }, [isMariposaDeColorRoute, showMariposaColorFinalMesa, selectedPincelColor]);

  // Detección de tijera sobre cartón 4
  useEffect(() => {
    if (isMariposaDeColorRoute || isPortaColoresRoute || isMaceta1Route) return;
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
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    mariposa2CorteCompleto,
    showTijeraPicandoAnim,
    showTijeraMesa,
    showCarton4Mesa,
    materialPositions.tijera.x,
    materialPositions.tijera.y,
    materialPositions.carton4.x,
    materialPositions.carton4.y,
    isPortaColoresRoute,
    isMaceta1Route,
  ]);

  // Ruta maceta1: tijera sobre botella para cortar
  useEffect(() => {
    if (!isMaceta1Route || !showMariposa2Ruta || !showBotellaMesa || !showTijeraMesa || botellaCortada || showCortandoBotellaAnim) return;

    const dx = Math.abs(materialPositions.tijera.x - materialPositions.botella.x);
    const dy = Math.abs(materialPositions.tijera.y - materialPositions.botella.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (tijeraBotellaOverlapLocked) setTijeraBotellaOverlapLocked(false);
      return;
    }

    if (tijeraBotellaOverlapLocked) return;

    setCortandoBotellaPos({
      x: (materialPositions.tijera.x + materialPositions.botella.x) / 2,
      y: (materialPositions.tijera.y + materialPositions.botella.y) / 2,
    });
    setTijeraBotellaOverlapLocked(true);
    setShowCortandoBotellaAnim(true);
  }, [
    isMaceta1Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showTijeraMesa,
    botellaCortada,
    showCortandoBotellaAnim,
    tijeraBotellaOverlapLocked,
    materialPositions.tijera.x,
    materialPositions.tijera.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta maceta2: pincel con color sobre botella gato para pintarla
  useEffect(() => {
    if (!isMaceta2Route || !showMariposa2Ruta || !showBotellaMesa || !showPincelMesa || !botellaCortada || showPintarGatoAnim) return;
    if (selectedPincelColor === 'default') return;

    const coloresPermitidos: Array<Exclude<PincelColorKey, 'default'>> = [
      'azul',
      'naranja',
      'marron',
      'verdeClaro',
      'verdeOscuro',
      'amarillo',
      'blanco',
    ];
    if (!coloresPermitidos.includes(selectedPincelColor as Exclude<PincelColorKey, 'default'>)) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.botella.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.botella.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelGatoOverlapLocked) setPincelGatoOverlapLocked(false);
      return;
    }

    if (pincelGatoOverlapLocked) return;

    setPintarGatoPos({
      x: (materialPositions.pincel.x + materialPositions.botella.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.botella.y) / 2,
    });
    setPincelGatoOverlapLocked(true);
    setShowPintarGatoAnim(true);
  }, [
    isMaceta2Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showPincelMesa,
    botellaCortada,
    showPintarGatoAnim,
    selectedPincelColor,
    pincelGatoOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta maceta2: pincel negro sobre botella gato pintada para dibujar la cara
  useEffect(() => {
    if (!isMaceta2Route || !showMariposa2Ruta || !showBotellaMesa || !showPincelMesa || !botellaCortada || !botellaGatoColor) return;
    if (selectedPincelColor !== 'negro' || showCaraGatitoPintada || showCaraGatitoPintadaAnim) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.botella.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.botella.y);
    const areOverlapping = dx <= 7 && dy <= 7;

    if (!areOverlapping) {
      if (pincelGatoCaraOverlapLocked) setPincelGatoCaraOverlapLocked(false);
      return;
    }

    if (pincelGatoCaraOverlapLocked) return;

    setCaraGatitoPintadaPos({
      x: (materialPositions.pincel.x + materialPositions.botella.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.botella.y) / 2,
    });
    setPincelGatoCaraOverlapLocked(true);
    setShowCaraGatitoPintadaAnim(true);
  }, [
    isMaceta2Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showPincelMesa,
    botellaCortada,
    botellaGatoColor,
    selectedPincelColor,
    showCaraGatitoPintada,
    showCaraGatitoPintadaAnim,
    pincelGatoCaraOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta maceta1: tijera sobre botella cortada para hacer agujeros
  useEffect(() => {
    if (!isMaceta1Route || !showMariposa2Ruta || !showBotellaMesa || !showTijeraMesa || !botellaCortada || botellaConHuecos || showTijeraHaceAgujerosAnim) return;

    const dx = Math.abs(materialPositions.tijera.x - materialPositions.botella.x);
    const dy = Math.abs(materialPositions.tijera.y - materialPositions.botella.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (tijeraBotellaHuecosOverlapLocked) setTijeraBotellaHuecosOverlapLocked(false);
      return;
    }

    if (tijeraBotellaHuecosOverlapLocked) return;

    setTijeraHaceAgujerosPos({
      x: (materialPositions.tijera.x + materialPositions.botella.x) / 2,
      y: (materialPositions.tijera.y + materialPositions.botella.y) / 2,
    });
    setTijeraBotellaHuecosOverlapLocked(true);
    setShowTijeraHaceAgujerosAnim(true);
  }, [
    isMaceta1Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showTijeraMesa,
    botellaCortada,
    botellaConHuecos,
    showTijeraHaceAgujerosAnim,
    tijeraBotellaHuecosOverlapLocked,
    materialPositions.tijera.x,
    materialPositions.tijera.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta maceta1: pega sobre botella con huecos para unirla
  useEffect(() => {
    if (!isMaceta1Route || !showMariposa2Ruta || !showBotellaMesa || !showPegaMesa || !botellaConHuecos || botellaUnida || showPegarBotellaAnim) return;

    const dx = Math.abs(materialPositions.pega.x - materialPositions.botella.x);
    const dy = Math.abs(materialPositions.pega.y - materialPositions.botella.y);
    const areOverlapping = dx <= 7 && dy <= 7;

    if (!areOverlapping) {
      if (pegaBotellaOverlapLocked) setPegaBotellaOverlapLocked(false);
      return;
    }

    if (pegaBotellaOverlapLocked) return;

    setPegarBotellaPos({
      x: (materialPositions.pega.x + materialPositions.botella.x) / 2,
      y: (materialPositions.pega.y + materialPositions.botella.y) / 2,
    });
    setPegaBotellaOverlapLocked(true);
    setShowPegarBotellaAnim(true);
  }, [
    isMaceta1Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showPegaMesa,
    botellaConHuecos,
    botellaUnida,
    showPegarBotellaAnim,
    pegaBotellaOverlapLocked,
    materialPositions.pega.x,
    materialPositions.pega.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta maceta1: planta sobre bottela unida para completar manualidad
  useEffect(() => {
    if (!isMaceta1Route || !showMariposa2Ruta || !showBotellaMesa || !showPlantaMesa || !botellaUnida || showPlantaConMacetaMesa) return;

    const dx = Math.abs(plantaPos.x - materialPositions.botella.x);
    const dy = Math.abs(plantaPos.y - materialPositions.botella.y);
    const areOverlapping = dx <= 7 && dy <= 7;

    if (!areOverlapping) {
      if (plantaMacetaOverlapLocked) setPlantaMacetaOverlapLocked(false);
      return;
    }

    if (plantaMacetaOverlapLocked) return;

    setPlantaMacetaOverlapLocked(true);
    setShowPlantaMesa(false);
    setShowPlantaConMacetaMesa(true);
    setManualidadListaCelebrada(true);
    setShowManualidadListaModal(true);
  }, [
    isMaceta1Route,
    showMariposa2Ruta,
    showBotellaMesa,
    showPlantaMesa,
    botellaUnida,
    showPlantaConMacetaMesa,
    plantaMacetaOverlapLocked,
    plantaPos.x,
    plantaPos.y,
    materialPositions.botella.x,
    materialPositions.botella.y,
  ]);

  // Ruta porta colores: pincel con color sobre CD
  useEffect(() => {
    if (!isPortaColoresRoute || !showMariposa2Ruta || !showCdMesa || !showPincelMesa || showPincelPintaCdAnim || selectedPincelColor === 'default' || showPortaColoresComposicionFinal) return;

    const coloresSoportados: Array<Exclude<PincelColorKey, 'default'>> = ['azul', 'rosa', 'amarillo', 'morado', 'verdeOscuro', 'verdeClaro', 'naranja'];
    if (!coloresSoportados.includes(selectedPincelColor as Exclude<PincelColorKey, 'default'>)) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.cd.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.cd.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelCdOverlapLocked) setPincelCdOverlapLocked(false);
      return;
    }

    if (pincelCdOverlapLocked) return;

    setPincelPintaCdPos({
      x: (materialPositions.pincel.x + materialPositions.cd.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.cd.y) / 2,
    });
    setPincelCdOverlapLocked(true);
    setShowPincelPintaCdAnim(true);
  }, [
    isPortaColoresRoute,
    showMariposa2Ruta,
    showCdMesa,
    showPincelMesa,
    showPincelPintaCdAnim,
    selectedPincelColor,
    showPortaColoresComposicionFinal,
    pincelCdOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.cd.x,
    materialPositions.cd.y,
  ]);

  // Ruta porta colores: tijera sobre cada rollo (una sola decision por rollo)
  useEffect(() => {
    if (!isPortaColoresRoute || !showMariposa2Ruta || !showTijeraMesa || showRolloCorteModal) return;
    if (rolloUnoSoloCount <= 0 || rolloUnoSoloStates.length === 0) return;

    const targetIndex = rolloUnoSoloStates.findIndex((state, index) => {
      if (index >= rolloUnoSoloCount || state !== null) return false;
      const pos = getPortaRolloPosition(index);
      const dx = Math.abs(materialPositions.tijera.x - pos.x);
      const dy = Math.abs(materialPositions.tijera.y - pos.y);
      return dx <= 6 && dy <= 6;
    });

    if (targetIndex === -1) return;

    setRolloSeleccionadoParaCorte(targetIndex);
    setShowRolloCorteModal(true);
  }, [
    isPortaColoresRoute,
    showMariposa2Ruta,
    showTijeraMesa,
    showRolloCorteModal,
    rolloUnoSoloCount,
    rolloUnoSoloStates,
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
  }, [showMariposa2Ruta, mariposa2CorteCompleto, showPegaSobreRollosAnim, pegaSobreRollosAnimPlayed, materialPositions.pega.x, materialPositions.pega.y, materialPositions.carton4.x, materialPositions.carton4.y]);

  // Ruta porta colores: detectar CD + 3 rollos juntos y pega encima para elegir orden final
  useEffect(() => {
    if (!isPortaColoresRoute || !showMariposa2Ruta || !showPegaMesa || showPortaColoresOrdenModal || showPortaColoresComposicionFinal) return;
    if (!portaColoresPinturaCompletada || rolloUnoSoloCount < 3 || !showCdMesa) return;

    const cdPos = materialPositions.cd;
    const rollosJuntos = rolloUnoSoloPositions.slice(0, 3).every(pos => {
      const dx = Math.abs(pos.x - cdPos.x);
      const dy = Math.abs(pos.y - cdPos.y);
      return dx <= 8 && dy <= 8;
    });

    if (!rollosJuntos) {
      if (portaColoresPegaOverlapLocked) setPortaColoresPegaOverlapLocked(false);
      return;
    }

    const pegaDx = Math.abs(materialPositions.pega.x - cdPos.x);
    const pegaDy = Math.abs(materialPositions.pega.y - cdPos.y);
    const pegaEncima = pegaDx <= 8 && pegaDy <= 8;

    if (!pegaEncima) {
      if (portaColoresPegaOverlapLocked) setPortaColoresPegaOverlapLocked(false);
      return;
    }

    if (portaColoresPegaOverlapLocked) return;

    setPortaColoresPegaOverlapLocked(true);
    setPortaColoresComposicionPos({ x: cdPos.x, y: cdPos.y });
    setShowPortaColoresOrdenModal(true);
  }, [
    isPortaColoresRoute,
    showMariposa2Ruta,
    showPegaMesa,
    showPortaColoresOrdenModal,
    showPortaColoresComposicionFinal,
    portaColoresPinturaCompletada,
    rolloUnoSoloCount,
    showCdMesa,
    rolloUnoSoloPositions,
    portaColoresPegaOverlapLocked,
    materialPositions.cd.x,
    materialPositions.cd.y,
    materialPositions.pega.x,
    materialPositions.pega.y,
  ]);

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

  // Ruta mariposa de color: pincel sobre rollo de papel uno solo
  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposa2Ruta || !showCarton4Mesa || !showPincelMesa || selectedPincelColor === 'default' || showPincelRolloPapelAnim) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.carton4.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.carton4.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelRolloPapelOverlapLocked) setPincelRolloPapelOverlapLocked(false);
      return;
    }

    if (pincelRolloPapelOverlapLocked) return;

    setPincelRolloPapelPos({
      x: (materialPositions.pincel.x + materialPositions.carton4.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.carton4.y) / 2,
    });
    setPincelRolloPapelOverlapLocked(true);
    setShowPincelRolloPapelAnim(true);
  }, [
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    showCarton4Mesa,
    showPincelMesa,
    selectedPincelColor,
    showPincelRolloPapelAnim,
    pincelRolloPapelOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.carton4.x,
    materialPositions.carton4.y,
  ]);

  // Ruta porta colores: pincel sobre rollos ya cortados
  useEffect(() => {
    if (!isPortaColoresRoute || !showMariposa2Ruta || !showPincelMesa || selectedPincelColor === 'default' || showPincelRolloPapelAnim || showPortaColoresComposicionFinal) return;
    if (rolloUnoSoloCount <= 0 || rolloUnoSoloPositions.length === 0) return;

    const targetIndex = rolloUnoSoloPositions.findIndex((pos, index) => {
      if (index >= rolloUnoSoloCount) return false;
      if (rolloUnoSoloStates[index] === null) return false;
      const dx = Math.abs(materialPositions.pincel.x - pos.x);
      const dy = Math.abs(materialPositions.pincel.y - pos.y);
      return dx <= 6 && dy <= 6;
    });

    if (targetIndex === -1) {
      if (pincelRolloPapelOverlapLocked) setPincelRolloPapelOverlapLocked(false);
      return;
    }

    if (pincelRolloPapelOverlapLocked) return;

    setPincelRolloPapelPos(rolloUnoSoloPositions[targetIndex]);
    setRolloSeleccionadoParaPintar(targetIndex);
    setPincelRolloPapelOverlapLocked(true);
    setShowPincelRolloPapelAnim(true);
  }, [
    isPortaColoresRoute,
    showMariposa2Ruta,
    showPincelMesa,
    selectedPincelColor,
    showPincelRolloPapelAnim,
    showPortaColoresComposicionFinal,
    pincelRolloPapelOverlapLocked,
    rolloUnoSoloCount,
    rolloUnoSoloStates,
    rolloUnoSoloColors,
    rolloUnoSoloPositions,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
  ]);

  // Ruta mariposa de color: pincel sobre un cartón
  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposa2Ruta || !showCarton3Mesa || !showPincelMesa || selectedPincelColor === 'default' || showPincelPapelColoresAnim || Boolean(carton3CortadoColor)) return;

    const isCartonColorSupported = ['amarillo', 'naranja', 'azul', 'verdeClaro', 'verdeOscuro', 'morado', 'marron'].includes(selectedPincelColor);
    if (!isCartonColorSupported) return;

    const dx = Math.abs(materialPositions.pincel.x - materialPositions.carton3.x);
    const dy = Math.abs(materialPositions.pincel.y - materialPositions.carton3.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (pincelCartonOverlapLocked) setPincelCartonOverlapLocked(false);
      return;
    }

    if (pincelCartonOverlapLocked) return;

    setPincelPapelColoresPos({
      x: (materialPositions.pincel.x + materialPositions.carton3.x) / 2,
      y: (materialPositions.pincel.y + materialPositions.carton3.y) / 2,
    });
    setPincelCartonOverlapLocked(true);
    setShowPincelPapelColoresAnim(true);
  }, [
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    showCarton3Mesa,
    showPincelMesa,
    selectedPincelColor,
    showPincelPapelColoresAnim,
    carton3CortadoColor,
    pincelCartonOverlapLocked,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    materialPositions.carton3.x,
    materialPositions.carton3.y,
  ]);

  // Ruta mariposa de color: aplicar cara pintada al pasar el pincel negro sobre la mariposa final
  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposa2Ruta || !showMariposaColorFinalMesa || !showPincelMesa || showCaraPintada || showPincelPintaCaritaAnim) return;
    if (selectedPincelColor !== 'negro') return;

    const dx = Math.abs(materialPositions.pincel.x - mariposaColorFinalPos.x);
    const dy = Math.abs(materialPositions.pincel.y - mariposaColorFinalPos.y);
    const areOverlapping = dx <= 8 && dy <= 8;

    if (!areOverlapping) return;

    setPincelPintaCaritaPos({
      x: (materialPositions.pincel.x + mariposaColorFinalPos.x) / 2,
      y: (materialPositions.pincel.y + mariposaColorFinalPos.y) / 2,
    });
    setShowPincelPintaCaritaAnim(true);
  }, [
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    showMariposaColorFinalMesa,
    showPincelMesa,
    showCaraPintada,
    showPincelPintaCaritaAnim,
    selectedPincelColor,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    mariposaColorFinalPos.x,
    mariposaColorFinalPos.y,
  ]);

  // Ruta porta colores: aplicar cara pintada al pasar el pincel negro sobre la composicion final
  useEffect(() => {
    if (!isPortaColoresRoute || !showMariposa2Ruta || !showPortaColoresComposicionFinal || !showPincelMesa || showCaraPintada || showPincelPintaCaritaAnim) return;
    if (selectedPincelColor !== 'negro') return;

    const dx = Math.abs(materialPositions.pincel.x - portaColoresComposicionPos.x);
    const dy = Math.abs(materialPositions.pincel.y - portaColoresComposicionPos.y);
    const areOverlapping = dx <= 8 && dy <= 8;

    if (!areOverlapping) return;

    setPincelPintaCaritaPos({
      x: (materialPositions.pincel.x + portaColoresComposicionPos.x) / 2,
      y: (materialPositions.pincel.y + portaColoresComposicionPos.y) / 2,
    });
    setShowPincelPintaCaritaAnim(true);
  }, [
    isPortaColoresRoute,
    showMariposa2Ruta,
    showPortaColoresComposicionFinal,
    showPincelMesa,
    showCaraPintada,
    showPincelPintaCaritaAnim,
    selectedPincelColor,
    materialPositions.pincel.x,
    materialPositions.pincel.y,
    portaColoresComposicionPos.x,
    portaColoresComposicionPos.y,
  ]);

  // Ruta mariposa de color: tijera sobre cartón pintado
  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposa2Ruta || !showCarton3Mesa || !showTijeraMesa || !carton3PintadoColor || showTijeraPapelColoresAnim || Boolean(carton3CortadoColor)) return;

    const isCartonColorSupported = ['amarillo', 'naranja', 'azul', 'verdeClaro', 'verdeOscuro', 'morado', 'marron'].includes(carton3PintadoColor);
    if (!isCartonColorSupported) return;

    const dx = Math.abs(materialPositions.tijera.x - materialPositions.carton3.x);
    const dy = Math.abs(materialPositions.tijera.y - materialPositions.carton3.y);
    const areOverlapping = dx <= 6 && dy <= 6;

    if (!areOverlapping) {
      if (tijeraCartonOverlapLocked) setTijeraCartonOverlapLocked(false);
      return;
    }

    if (tijeraCartonOverlapLocked) return;

    setTijeraPapelColoresPos({
      x: (materialPositions.tijera.x + materialPositions.carton3.x) / 2,
      y: (materialPositions.tijera.y + materialPositions.carton3.y) / 2,
    });
    setTijeraCartonOverlapLocked(true);
    setShowTijeraPapelColoresAnim(true);
  }, [
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    showCarton3Mesa,
    showTijeraMesa,
    carton3PintadoColor,
    showTijeraPapelColoresAnim,
    carton3CortadoColor,
    tijeraCartonOverlapLocked,
    materialPositions.tijera.x,
    materialPositions.tijera.y,
    materialPositions.carton3.x,
    materialPositions.carton3.y,
  ]);

  // Ruta mariposa de color: pega sobre piezas unidas (alas cortadas + rollo de papel)
  useEffect(() => {
    if (!isMariposaDeColorRoute || !showMariposa2Ruta || !showCarton3Mesa || !showCarton4Mesa || !showPegaMesa || !carton3CortadoColor || !mariposa2Finalizada || !mariposa2FinalColor || showPegaSobreMariposaColorAnim || pegaMariposaColorAnimPlayed) return;

    const piezasDx = Math.abs(materialPositions.carton3.x - materialPositions.carton4.x);
    const piezasDy = Math.abs(materialPositions.carton3.y - materialPositions.carton4.y);
    const piezasUnidas = piezasDx <= 6 && piezasDy <= 6;

    if (!piezasUnidas) {
      if (pegaMariposaColorOverlapLocked) setPegaMariposaColorOverlapLocked(false);
      return;
    }

    const objetivoX = (materialPositions.carton3.x + materialPositions.carton4.x) / 2;
    const objetivoY = (materialPositions.carton3.y + materialPositions.carton4.y) / 2;
    const pegaDx = Math.abs(materialPositions.pega.x - objetivoX);
    const pegaDy = Math.abs(materialPositions.pega.y - objetivoY);
    const pegaSobrePiezas = pegaDx <= 7 && pegaDy <= 7;

    if (!pegaSobrePiezas) {
      if (pegaMariposaColorOverlapLocked) setPegaMariposaColorOverlapLocked(false);
      return;
    }

    if (pegaMariposaColorOverlapLocked) return;

    const alasPegadasSrc = getAlasPegadasImageByColors(carton3CortadoColor, mariposa2FinalColor);
    setAlasPegadasImage(alasPegadasSrc);

    setPegaSobreMariposaColorPos({ x: objetivoX, y: objetivoY });
    setMariposaColorFinalPos({ x: objetivoX, y: objetivoY });
    setPegaMariposaColorOverlapLocked(true);
    setPegaMariposaColorAnimPlayed(true);
    setShowPegaSobreMariposaColorAnim(true);
  }, [
    isMariposaDeColorRoute,
    showMariposa2Ruta,
    showCarton3Mesa,
    showCarton4Mesa,
    showPegaMesa,
    carton3CortadoColor,
    mariposa2Finalizada,
    mariposa2FinalColor,
    showPegaSobreMariposaColorAnim,
    pegaMariposaColorAnimPlayed,
    pegaMariposaColorOverlapLocked,
    materialPositions.carton3.x,
    materialPositions.carton3.y,
    materialPositions.carton4.x,
    materialPositions.carton4.y,
    materialPositions.pega.x,
    materialPositions.pega.y,
  ]);
  // Resetear flag cuando se sale de la ruta o se cierra el rompecabezas
  useEffect(() => {
    if (!showMariposa2Ruta) setPegaSobreRollosAnimPlayed(false);
  }, [showMariposa2Ruta]);

  useEffect(() => {
    if (!showRompecabezasModal) return;
    setRompecabezasPool(shuffleArray(Array.from({ length: puzzlePieceCount }, (_, index) => index)));
    setRompecabezasBoard(Array.from({ length: puzzlePieceCount }, () => null));
    setSelectedPuzzlePiece(null);
    setRompecabezasCompletado(false);
  }, [showRompecabezasModal, puzzlePieceCount]);

  useEffect(() => {
    if (!showRompecabezasModal) return;
    const completo =
      rompecabezasBoard.length === puzzlePieceCount &&
      rompecabezasBoard.every((piece, index) => piece === index);
    setRompecabezasCompletado(completo);
  }, [showRompecabezasModal, rompecabezasBoard, puzzlePieceCount]);

  useEffect(() => {
    if (!showRompecabezasModal || !rompecabezasCompletado) return;
    const timeoutId = window.setTimeout(() => {
      setShowRompecabezasModal(false);
      if (isMariposaColorPuzzleReady) {
        setShowCarton3Mesa(false);
        setShowCarton4Mesa(false);
        setShowMariposaColorFinalMesa(true);
      } else {
        setMariposa2CasiLista(true);
        setShowPintaMariposaMsg(true);
      }
    }, 1400);
    return () => window.clearTimeout(timeoutId);
  }, [showRompecabezasModal, rompecabezasCompletado, isMariposaColorPuzzleReady]);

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
    const pieceSize = puzzlePieceSize;
    const x = (pieceIndex % puzzleCols) * pieceSize;
    const y = Math.floor(pieceIndex / puzzleCols) * pieceSize;
    return {
      backgroundImage: `url(${puzzleImageSrc})`,
      backgroundSize: `${pieceSize * puzzleCols}px ${pieceSize * puzzleRows}px`,
      backgroundPosition: `-${x}px -${y}px`,
    };
  };

  const resetMaterialPosition = (key: MaterialKey) => {
    setMaterialPositions(prev => ({ ...prev, [key]: { ...DEFAULT_MATERIAL_POSITIONS[key] } }));
  };

  const isMaterialVisible = (key: MaterialKey) => {
    if (key === 'botella') return showBotellaMesa;
    if (key === 'cd') return showCdMesa;
    if (key === 'carton3') return showCarton3Mesa;
    if (key === 'carton4') return showCarton4Mesa;
    if (key === 'tijera') return showTijeraMesa;
    if (key === 'pincel') return showPincelMesa;
    if (key === 'pinturas') return showPinturasMesa;
    return showPegaMesa;
  };

  const placeMaterialWithoutOverlap = (key: MaterialKey) => {
    setMaterialPositions((prev) => {
      const occupied = (Object.keys(DEFAULT_MATERIAL_POSITIONS) as MaterialKey[])
        .filter((otherKey) => otherKey !== key && isMaterialVisible(otherKey))
        .map((otherKey) => prev[otherKey]);

      const candidates = [DEFAULT_MATERIAL_POSITIONS[key], ...MESA_FREE_SLOTS];
      const isFree = (candidate: { x: number; y: number }) =>
        occupied.every((slot) => Math.hypot(candidate.x - slot.x, candidate.y - slot.y) >= MATERIAL_MIN_DISTANCE);

      const nextPos = candidates.find(isFree) ?? DEFAULT_MATERIAL_POSITIONS[key];
      return {
        ...prev,
        [key]: { ...nextPos },
      };
    });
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

  const resetMesaYVolverInicioManualidades = (bloquearPizarra = false, targetPath = '/game/manualidades/play/mariposa2') => {
    completedManualidadStepsRef.current.clear();
    setShowReciclajeModal(false);
    setShowUtilesModal(false);
    setShowMariposaTutorialModal(false);
    setMariposaTutorialStep(0);
    setMariposaTutorialMode('normal');

    setShowBotellaMesa(false);
    setShowCdMesa(false);
    setCdPintadoColor(null);
    setShowCarton3Mesa(false);
    setShowCarton4Mesa(false);
    setRolloUnoSoloCount(0);
    setRolloUnoSoloStates([]);
    setRolloUnoSoloColors([]);
    setRolloUnoSoloPositions([]);
    setRolloSeleccionadoParaCorte(null);
    setRolloSeleccionadoParaPintar(null);
    setShowRolloCorteModal(false);
    setShowPortaColoresOrdenModal(false);
    setPortaColoresOrdenRollos([0, 1, 2]);
    setPortaColoresPegaOverlapLocked(false);
    setShowPortaColoresComposicionFinal(false);
    setPortaColoresComposicionPos({ x: 0, y: 0 });
    setShowTijeraMesa(false);
    setShowPincelMesa(false);
    setShowPinturasMesa(false);
    setShowPegaMesa(false);
    setMaterialPositions(DEFAULT_MATERIAL_POSITIONS);

    setShowMariposa2Ruta(false);
    setShowTijeraPicandoAnim(false);
    setShowCortandoBotellaAnim(false);
    setShowTijeraHaceAgujerosAnim(false);
    setShowPintarGatoAnim(false);
    setShowCaraGatitoPintadaAnim(false);
    setShowPegarBotellaAnim(false);
    setCortandoBotellaPos({ x: 0, y: 0 });
    setTijeraHaceAgujerosPos({ x: 0, y: 0 });
    setPintarGatoPos({ x: 0, y: 0 });
    setCaraGatitoPintadaPos({ x: 0, y: 0 });
    setPegarBotellaPos({ x: 0, y: 0 });
    setPlantaPos({ x: 0, y: 0 });
    setBotellaCortada(false);
    setBotellaConHuecos(false);
    setBotellaUnida(false);
    setBotellaGatoColor(null);
    setShowCaraGatitoPintada(false);
    setShowPlantaMesa(false);
    setShowPlantaConMacetaMesa(false);
    setTijeraBotellaOverlapLocked(false);
    setTijeraBotellaHuecosOverlapLocked(false);
    setPegaBotellaOverlapLocked(false);
    setPlantaMacetaOverlapLocked(false);
    setShowPegaSobreRollosAnim(false);
    setShowPegaSobreMariposaColorAnim(false);
    setShowPintarMariposaAnim(false);
    setShowPincelRolloPapelAnim(false);
    setShowPincelPapelColoresAnim(false);
    setShowTijeraPapelColoresAnim(false);

    setMariposa2CorteCompleto(false);
    setMariposa2CasiLista(false);
    setMariposa2Finalizada(false);
    setMariposa2FinalColor(null);
    setMariposa2FinalImage(null);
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
    setPincelCdOverlapLocked(false);
    setPincelGatoOverlapLocked(false);
    setPincelGatoCaraOverlapLocked(false);
    setPincelMariposaOverlapLocked(false);
    setPincelRolloPapelOverlapLocked(false);
    setPincelCartonOverlapLocked(false);
    setTijeraCartonOverlapLocked(false);
    setPegaMariposaColorOverlapLocked(false);
    setPegaMariposaColorAnimPlayed(false);
    setAlasPegadasImage(null);
    setShowMariposaColorFinalMesa(false);
    setMariposaColorFinalPos({ x: DEFAULT_MATERIAL_POSITIONS.carton4.x, y: DEFAULT_MATERIAL_POSITIONS.carton4.y });
    setShowPincelPintaCaritaAnim(false);
    setPincelPintaCaritaPos({ x: 0, y: 0 });
    setShowPincelPintaCdAnim(false);
    setPincelPintaCdPos({ x: 0, y: 0 });
    setShowCaraPintada(false);
    setShowManualidadListaModal(false);
    setManualidadListaCelebrada(false);
    setManualidadContadaEnSesion(false);
    setCarton3PintadoColor(null);
    setCarton3CortadoColor(null);

    setShowFinalizarPinturaModal(false);
    setShowPremiosManualidadesModal(false);
    setShowPremioManualidadesModal(false);
    setManualidadesPrizeTier(null);
    setShowPintaMariposaMsg(false);

    // Permite decidir si la pizarra queda bloqueada o normal.
    setShowMariposa2Ruta(bloquearPizarra);

    navigate(targetPath);
  };

  const isUtilesMaterial = (key: MaterialKey) => key === 'tijera' || key === 'pincel' || key === 'pinturas' || key === 'pega';

  const openMariposaTutorial = (mode: TutorialMode) => {
    setMariposaTutorialMode(mode);
    setMariposaTutorialStep(0);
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

  const handlePortaRolloPointerDown = (index: number) => (event: React.PointerEvent<HTMLImageElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sceneRect = scene.getBoundingClientRect();
    const currentPos = getPortaRolloPosition(index);
    const centerX = (currentPos.x / 100) * sceneRect.width;
    const centerY = (currentPos.y / 100) * sceneRect.height;
    const offsetX = event.clientX - sceneRect.left - centerX;
    const offsetY = event.clientY - sceneRect.top - centerY;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const localCenterX = moveEvent.clientX - sceneRect.left - offsetX;
      const localCenterY = moveEvent.clientY - sceneRect.top - offsetY;

      const x = Math.min(Math.max((localCenterX / sceneRect.width) * 100, 0), 100);
      const y = Math.min(Math.max((localCenterY / sceneRect.height) * 100, 0), 100);

      setRolloUnoSoloPositions(prev => {
        const copy = [...prev];
        copy[index] = { x, y };
        return copy;
      });
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleMariposaColorFinalPointerDown = (event: React.PointerEvent<HTMLImageElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sceneRect = scene.getBoundingClientRect();
    const centerX = (mariposaColorFinalPos.x / 100) * sceneRect.width;
    const centerY = (mariposaColorFinalPos.y / 100) * sceneRect.height;
    const offsetX = event.clientX - sceneRect.left - centerX;
    const offsetY = event.clientY - sceneRect.top - centerY;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const localCenterX = moveEvent.clientX - sceneRect.left - offsetX;
      const localCenterY = moveEvent.clientY - sceneRect.top - offsetY;

      const x = Math.min(Math.max((localCenterX / sceneRect.width) * 100, 0), 100);
      const y = Math.min(Math.max((localCenterY / sceneRect.height) * 100, 0), 100);

      setMariposaColorFinalPos({ x, y });
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePortaColoresComposicionPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sceneRect = scene.getBoundingClientRect();
    const centerX = (portaColoresComposicionPos.x / 100) * sceneRect.width;
    const centerY = (portaColoresComposicionPos.y / 100) * sceneRect.height;
    const offsetX = event.clientX - sceneRect.left - centerX;
    const offsetY = event.clientY - sceneRect.top - centerY;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const localCenterX = moveEvent.clientX - sceneRect.left - offsetX;
      const localCenterY = moveEvent.clientY - sceneRect.top - offsetY;

      const x = Math.min(Math.max((localCenterX / sceneRect.width) * 100, 0), 100);
      const y = Math.min(Math.max((localCenterY / sceneRect.height) * 100, 0), 100);

      setPortaColoresComposicionPos({ x, y });
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePlantaPointerDown = (event: React.PointerEvent<HTMLImageElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sceneRect = scene.getBoundingClientRect();
    const centerX = (plantaPos.x / 100) * sceneRect.width;
    const centerY = (plantaPos.y / 100) * sceneRect.height;
    const offsetX = event.clientX - sceneRect.left - centerX;
    const offsetY = event.clientY - sceneRect.top - centerY;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const localCenterX = moveEvent.clientX - sceneRect.left - offsetX;
      const localCenterY = moveEvent.clientY - sceneRect.top - offsetY;

      const x = Math.min(Math.max((localCenterX / sceneRect.width) * 100, 0), 100);
      const y = Math.min(Math.max((localCenterY / sceneRect.height) * 100, 0), 100);

      setPlantaPos({ x, y });
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  useEffect(() => {
    if (showFinalizarPinturaModal) {
      setPincelMariposaOverlapLocked(false);
    }
  }, [showFinalizarPinturaModal]);

  useEffect(() => {
    if (showPortaColoresComposicionFinal) {
      setSelectedPincelColor('negro'); // Force brush to black
      setPincelPinturaOverlapLocked(true); // Lock brush interaction with paints
    } else {
      setPincelPinturaOverlapLocked(false); // Unlock brush interaction when not in final composition
    }
  }, [showPortaColoresComposicionFinal]);

  return (
    <div
      ref={sceneRef}
      className="min-h-screen w-full bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${manualidadesBg})` }}
    >
      <audio ref={audioRef} src={musicaManualidades} loop autoPlay style={{ display: 'none' }} />

      <button
        onClick={() => navigate('/game/manualidades/intro?slide=last')}
        className="absolute top-4 left-4 z-50 w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-base md:text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800 shadow-lg"
        style={{ fontFamily: "'Comic Sans MS', cursive" }}
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="absolute top-4 left-20 z-50 flex items-center gap-2 md:gap-3">
        <div
          className="px-3 py-1.5 rounded-lg font-extrabold text-xs md:text-sm"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(145,55%,25%)',
            border: '2px solid hsl(145,45%,40%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          Manualidades: {manualidadesCount}/5
        </div>
        <div
          className="px-3 py-1.5 rounded-lg font-extrabold text-xs md:text-sm"
          style={{
            background: 'rgba(255,255,255,0.95)',
            color: 'hsl(42,75%,30%)',
            border: '2px solid hsl(42,85%,45%)',
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          Estrellas: {manualidadesStars}
        </div>
      </div>

      <button
        onClick={() => resetMesaYVolverInicioManualidades(false)}
        className="absolute top-4 right-4 z-50 px-6 py-3 rounded-lg font-bold text-white bg-blue-500 hover:bg-blue-600 transition"
        style={{ fontFamily: "'Comic Sans MS', cursive" }}
      >
        Regresar
      </button>

      <button
        onClick={() => setShowPremiosManualidadesModal(true)}
        className="absolute bottom-4 left-4 z-50 px-5 py-3 rounded-xl font-extrabold text-white bg-amber-500 hover:bg-amber-600 border-2 border-amber-700 shadow-lg transition-transform hover:scale-105"
        style={{ fontFamily: "'Comic Sans MS', cursive" }}
      >
        Premios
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
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-start justify-center gap-6 w-full pt-4 md:pt-2">
        <div className="flex flex-col items-center justify-center gap-2 md:gap-3">
          <div
            className="pointer-events-none px-4 py-1 rounded-full text-center text-base md:text-lg font-extrabold tracking-wide"
            style={{
              background: 'rgba(255, 244, 204, 0.92)',
              color: 'hsl(28, 72%, 26%)',
              border: '3px solid hsl(30, 60%, 38%)',
              boxShadow: '0 6px 16px rgba(0,0,0,0.18)',
              fontFamily: "'Comic Sans MS', cursive",
            }}
          >
            Elige una idea de manualidad
          </div>
          <div className="pointer-events-auto flex items-start justify-center gap-6 md:gap-8">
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
          <div className="pointer-events-auto flex items-start justify-center gap-6 md:gap-8 translate-x-20 md:translate-x-24 -translate-y-4 md:-translate-y-5">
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
              <img src={macetaImg} alt="Maceta 2" className="w-28 md:w-32 h-auto object-contain drop-shadow-lg" draggable={false} />
            </button>
          </div>
          {isPortaColoresRoute && (
            <div
              className="pointer-events-none px-4 py-2 rounded-xl text-center text-sm md:text-base font-extrabold -mt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                color: 'hsl(145, 68%, 25%)',
                border: '2px solid hsl(145, 50%, 42%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              {portaColoresPinturaCompletada
                ? showPortaColoresComposicionFinal
                  ? 'Por ultimo usa el pincel para dibujar caras en los rollos'
                  : 'A continuacion une los tres rollo de papel con el cd y usa la pega sobre ellos'
                : portaColoresCorteCompletado
                ? 'Ahora selecciona el CD, el pincel, las pinturas y dale color'
                : 'Selecciona 3 rollos de papel y usa la tijera.'}
            </div>
          )}
          {isMaceta1Route && (
            <div
              className="pointer-events-none px-4 py-2 rounded-xl text-center text-sm md:text-base font-extrabold -mt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                color: 'hsl(145, 68%, 25%)',
                border: '2px solid hsl(145, 50%, 42%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              {botellaCortada
                ? isMaceta2Route && botellaGatoColor
                  ? 'Por ultimo usa el pincel para hacer una linda cara'
                  : botellaUnida
                  ? 'Por ultimo lleva la planta dentro de tu nueva maceta'
                  : botellaConHuecos
                  ? 'Puedes usar la pega para unir la dos partes'
                  : isMaceta2Route
                  ? 'Ahora usa el pincel y las pinturas para darle color'
                  : 'Ahora usa la tijera denuevo para hacer agujeros'
                : 'Selecciona una botella y cortala con la tijera'}
            </div>
          )}
          {isMariposaDeColorRoute && showMariposa2Ruta && !showMariposaColorFinalMesa && (
            <div
              className="pointer-events-none px-4 py-2 rounded-xl text-center text-sm md:text-base font-extrabold -mt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                color: 'hsl(145, 68%, 25%)',
                border: '2px solid hsl(145, 50%, 42%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              {carton3CortadoColor
                ? 'Une los trozos cortados y el rollo de papel con la pega'
                : mariposa2Finalizada && carton3PintadoColor
                ? 'Ahora con la tijera corta el carton y corta las figuras'
                : 'Selecionna un rollo de papel,carton y pincel para comenzar a pintar'}
            </div>
          )}
          {isMariposaDeColorRoute && showMariposa2Ruta && showMariposaColorFinalMesa && !showCaraPintada && (
            <div
              className="pointer-events-none px-4 py-2 rounded-xl text-center text-sm md:text-base font-extrabold -mt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                color: 'hsl(145, 68%, 25%)',
                border: '2px solid hsl(145, 50%, 42%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              Por ultimo usa el pincel para dibujar una carita
            </div>
          )}
          {!isMariposaDeColorRoute && !isPortaColoresRoute && !isMaceta1Route && showMariposa2Ruta && !mariposa2Finalizada && (
            <div
              className="pointer-events-none px-4 py-2 rounded-xl text-center text-sm md:text-base font-extrabold -mt-4"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                color: 'hsl(145, 68%, 25%)',
                border: '2px solid hsl(145, 50%, 42%)',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                fontFamily: "'Comic Sans MS', cursive",
              }}
            >
              {mariposa2CasiLista
                ? 'Por ultimo usa el pincel y las pinturas para darle color'
                : mariposa2CorteCompleto
                ? 'Ahora usa la pega para unir los pedazos'
                : 'Selecciona los rollos de papel y cortalos con la tijera'}
            </div>
          )}
        </div>
      </div>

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
                  ? `Tutorial maceta 2 parte ${mariposaTutorialStep + 1}`
                  : mariposaTutorialMode === 'portaColores'
                  ? `Tutorial porta colores parte ${mariposaTutorialStep + 1}`
                  : mariposaTutorialMode === 'color'
                  ? `Tutorial mariposa de color parte ${mariposaTutorialStep + 1}`
                  : `Tutorial mariposa 2 parte ${mariposaTutorialStep + 1}`
              }
              className="w-[8000px] max-w-[95vw] h-[5000px] max-h-[80vh] object-contain select-none"
              draggable={false}
            />

            <div className="flex items-center justify-center gap-6 -translate-y-3 md:-translate-y-4">
              <button
                onClick={() => {
                  if (mariposaTutorialStep === 0) {
                    setShowMariposaTutorialModal(false);
                    navigate('/game/manualidades/play/mariposa2');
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
                    setMariposa2FinalImage(null);
                    setShowFinalizarPinturaModal(false);
                    setShowPremioManualidadesModal(false);
                    setManualidadesPrizeTier(null);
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
                  onClick={() => {
                    if (mariposaTutorialMode === 'maceta1' && mariposaTutorialStep === TUTORIAL_MACETA1_STEPS.length - 1) {
                      setShowMariposaTutorialModal(false);
                      resetMesaYVolverInicioManualidades(true, '/game/manualidades/play/maceta1');
                      return;
                    }
                    if (mariposaTutorialMode === 'maceta2' && mariposaTutorialStep === TUTORIAL_MACETA2_STEPS.length - 1) {
                      setShowMariposaTutorialModal(false);
                      resetMesaYVolverInicioManualidades(true, '/game/manualidades/play/maceta2');
                      return;
                    }
                    if (mariposaTutorialMode === 'color' && mariposaTutorialStep === TUTORIAL_MARIPOSA_COLOR_STEPS.length - 1) {
                      setShowMariposaTutorialModal(false);
                      resetMesaYVolverInicioManualidades(true, '/game/manualidades/play/mariposadecolor');
                      return;
                    }
                    if (mariposaTutorialMode === 'portaColores' && mariposaTutorialStep === TUTORIAL_PORTA_COLORES_STEPS.length - 1) {
                      setShowMariposaTutorialModal(false);
                      resetMesaYVolverInicioManualidades(true, '/game/manualidades/play/portacolores');
                      return;
                    }
                    const maxStep =
                      mariposaTutorialMode === 'maceta1'
                        ? TUTORIAL_MACETA1_STEPS.length - 1
                        : mariposaTutorialMode === 'maceta2'
                        ? TUTORIAL_MACETA2_STEPS.length - 1
                        : mariposaTutorialMode === 'portaColores'
                        ? TUTORIAL_PORTA_COLORES_STEPS.length - 1
                        : mariposaTutorialMode === 'color'
                        ? TUTORIAL_MARIPOSA_COLOR_STEPS.length - 1
                        : TUTORIAL_MARIPOSA_STEPS.length - 1;
                    setMariposaTutorialStep(prev => Math.min(prev + 1, maxStep));
                  }}
                  className={`px-8 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800 ${
                    (mariposaTutorialMode === 'maceta1' && mariposaTutorialStep === TUTORIAL_MACETA1_STEPS.length - 1) ||
                    (mariposaTutorialMode === 'maceta2' && mariposaTutorialStep === TUTORIAL_MACETA2_STEPS.length - 1) ||
                    (mariposaTutorialMode === 'color' && mariposaTutorialStep === TUTORIAL_MARIPOSA_COLOR_STEPS.length - 1) ||
                    (mariposaTutorialMode === 'portaColores' && mariposaTutorialStep === TUTORIAL_PORTA_COLORES_STEPS.length - 1)
                      ? ''
                      : 'disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                  style={{ fontFamily: "'Comic Sans MS', cursive" }}
                >
                  {(mariposaTutorialMode === 'maceta2' && mariposaTutorialStep === TUTORIAL_MACETA2_STEPS.length - 1) ||
                  (mariposaTutorialMode === 'maceta1' && mariposaTutorialStep === TUTORIAL_MACETA1_STEPS.length - 1) ||
                  (mariposaTutorialMode === 'color' && mariposaTutorialStep === TUTORIAL_MARIPOSA_COLOR_STEPS.length - 1) ||
                  (mariposaTutorialMode === 'portaColores' && mariposaTutorialStep === TUTORIAL_PORTA_COLORES_STEPS.length - 1)
                    ? 'Comenzar'
                    : 'Adelante'}
                </button>
              )}
            </div>
          </div>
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
                    placeMaterialWithoutOverlap('botella');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={reciclajeBotellaImg} alt="Reciclaje botella" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowCdMesa(true);
                    placeMaterialWithoutOverlap('cd');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={reciclajeCdImg} alt="Reciclaje CD" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    setShowCarton3Mesa(true);
                    placeMaterialWithoutOverlap('carton3');
                    setShowReciclajeModal(false);
                  }}
                >
                  <img src={cartonBoton3Img} alt="Cartón botón 3" className="w-44 h-44 object-contain" />
                </button>
                <button
                  className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                  onClick={() => {
                    if (isPortaColoresRoute) {
                      setRolloUnoSoloCount(prev => {
                        const next = Math.min(prev + 1, 3);
                        if (next > prev) {
                          setRolloUnoSoloStates(statePrev => {
                            if (statePrev.length >= 3) return statePrev;
                            return [...statePrev, null];
                          });
                          setRolloUnoSoloColors(colorPrev => {
                            if (colorPrev.length >= 3) return colorPrev;
                            return [...colorPrev, null];
                          });
                          setRolloUnoSoloPositions(posPrev => {
                            if (posPrev.length >= 3) return posPrev;
                            return [...posPrev, getPortaRolloBasePosition(posPrev.length)];
                          });
                        }
                        return next;
                      });
                      setShowCarton4Mesa(true);
                      setShowReciclajeModal(false);
                      return;
                    }
                    setShowCarton4Mesa(true);
                    placeMaterialWithoutOverlap('carton4');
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
          src={
            showPlantaConMacetaMesa
              ? plantaConMacetaImg
              : botellaUnida
              ? bottelaUnidaImg
              : botellaConHuecos
              ? botellaConHuecosImg
              : botellaCortada
              ? isMaceta2Route
                ? getBotellaGatoImageByColor(botellaGatoColor)
                : botellaCortadaImg
              : reciclajeBotellaImg
          }
          alt="Reciclaje botella sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.botella.x}%`, top: `${materialPositions.botella.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('botella')}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta2Route && showBotellaMesa && botellaCortada && showCaraGatitoPintada && (
        <img
          src={caraGatitoImg}
          alt="Cara gatito"
          className="absolute object-contain pointer-events-none select-none"
          style={{
            left: `${materialPositions.botella.x}%`,
            top: `${materialPositions.botella.y - 1}%`,
            transform: 'translate(-50%, -50%)',
            zIndex: 45,
            width: 110,
            height: 'auto',
            maxHeight: 130,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta1Route && showPlantaMesa && (
        <img
          src={plantaImg}
          alt="Planta sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{
            left: `${plantaPos.x}%`,
            top: `${plantaPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 140,
            height: 'auto',
            maxHeight: 190,
          }}
          onPointerDown={handlePlantaPointerDown}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta1Route && showCortandoBotellaAnim && (
        <img
          src={isMaceta2Route ? tijeraCortaGatitoGif : cortandoBotellaGif}
          alt="Cortando botella"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${cortandoBotellaPos.x}%`,
            top: `${cortandoBotellaPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta2Route && showPintarGatoAnim && (
        <img
          src={pintarGatoGif}
          alt="Pintar gato"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pintarGatoPos.x}%`,
            top: `${pintarGatoPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta2Route && showCaraGatitoPintadaAnim && (
        <img
          src={caraGatitoPintadaGif}
          alt="Cara gatito pintada"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${caraGatitoPintadaPos.x}%`,
            top: `${caraGatitoPintadaPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta1Route && showTijeraHaceAgujerosAnim && (
        <img
          src={tijeraHaceAgujerosGif}
          alt="Tijera hace agujeros"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${tijeraHaceAgujerosPos.x}%`,
            top: `${tijeraHaceAgujerosPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMaceta1Route && showPegarBotellaAnim && (
        <img
          src={pegarBotellaGif}
          alt="Pegar botella"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pegarBotellaPos.x}%`,
            top: `${pegarBotellaPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showCdMesa && !(isPortaColoresRoute && showPortaColoresComposicionFinal) && (
        <img
          src={isPortaColoresRoute && cdPintadoColor ? getCdImageByColor(cdPintadoColor) : reciclajeCdImg}
          alt="Reciclaje CD sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{
            left: `${materialPositions.cd.x}%`,
            top: `${materialPositions.cd.y}%`,
            transform: 'translate(-50%, -50%)',
            width: isPortaColoresRoute && cdPintadoColor ? 310 : 160,
            height: 'auto',
            maxHeight: isPortaColoresRoute && cdPintadoColor ? 400 : 210,
          }}
          onPointerDown={handleMaterialPointerDown('cd')}
          draggable={false}
        />
      )}
      {showCarton3Mesa && (
        <img
          src={showMariposa2Ruta && isMariposaDeColorRoute
            ? (carton3CortadoColor
              ? getAlasCortadasImageByColor(carton3CortadoColor)
              : carton3PintadoColor
              ? getCartonPintadoImageByColor(carton3PintadoColor)
              : unCartonImg)
            : cartonBoton3Img}
          alt="Cartón botón 3 sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.carton3.x}%`, top: `${materialPositions.carton3.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('carton3')}
          draggable={false}
        />
      )}
      {isPortaColoresRoute && !showPortaColoresComposicionFinal && rolloUnoSoloCount > 0 && (
        <>
          {Array.from({ length: rolloUnoSoloCount }).map((_, index) => {
            const pos = getPortaRolloPosition(index);
            const rolloState = rolloUnoSoloStates[index] ?? null;
            const rolloColor = rolloUnoSoloColors[index] ?? null;
            return (
            <img
              key={`rollo-porta-${index}`}
              src={getRolloPapelImageByVariant(rolloState, rolloColor)}
              alt={`Rollo de papel ${index + 1} sobre la mesa`}
              className="absolute z-30 object-contain select-none cursor-grab active:cursor-grabbing touch-none"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
                width: 130,
                height: 'auto',
                maxHeight: 185,
              }}
              onPointerDown={handlePortaRolloPointerDown(index)}
              draggable={false}
            />
          );})}
        </>
      )}
      {isPortaColoresRoute && showPortaColoresComposicionFinal && (
        <div
          className="absolute z-[45] select-none cursor-grab active:cursor-grabbing touch-none"
          style={{
            left: `${portaColoresComposicionPos.x}%`,
            top: `${portaColoresComposicionPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 330,
            height: 330,
          }}
          onPointerDown={handlePortaColoresComposicionPointerDown}
        >
          <img
            src={cdPintadoColor ? getCdImageByColor(cdPintadoColor) : reciclajeCdImg}
            alt="CD con rollos combinados"
            className="absolute left-1/2 top-1/2 object-contain"
            style={{ transform: 'translate(-50%, -50%)', width: 310, height: 'auto', maxHeight: 400 }}
            draggable={false}
          />
          {portaColoresOrdenRollos.map((rolloIndex, visualIndex) => {
            const shape = rolloUnoSoloStates[rolloIndex] ?? null;
            const color = rolloUnoSoloColors[rolloIndex] ?? null;
            const offset = FINAL_PORTA_ROLLO_OFFSETS[visualIndex] ?? { x: 0, y: 0 };
            return (
              <img
                key={`porta-final-rollo-${rolloIndex}`}
                src={getRolloPapelImageByVariant(shape, color)}
                alt={`Rollo final ${rolloIndex + 1}`}
                className="absolute object-contain"
                style={{
                  left: `calc(50% + ${offset.x}px)`,
                  top: `calc(50% + ${offset.y}px)`,
                  transform: 'translate(-50%, -50%)',
                  width: 140,
                  height: 'auto',
                  maxHeight: 195,
                  zIndex: 2 + visualIndex,
                }}
                draggable={false}
              />
            );
          })}
          {showPincelPintaCaritaAnim && (
            <img
              src={pincelCaraAlegriaGif}
              alt="Pincel pintando carita"
              className="absolute z-40 object-contain pointer-events-none select-none"
              style={{
                left: `${pincelPintaCaritaPos.x}%`,
                top: `${pincelPintaCaritaPos.y}%`,
                transform: 'translate(-50%, -50%)',
                width: 240,
                height: 'auto',
                maxHeight: 280,
              }}
              draggable={false}
            />
          )}
          {showCaraPintada &&
            portaColoresOrdenRollos.map((rolloIndex, visualIndex) => {
              const offset = FINAL_PORTA_ROLLO_OFFSETS[visualIndex] ?? { x: 0, y: 0 };
              return (
                <img
                  key={`porta-final-cara-${rolloIndex}`}
                  src={caraFelizAlegriaImg}
                  alt="Cara feliz alegria"
                  className="absolute pointer-events-none select-none object-contain"
                  style={{
                    left: `calc(50% + ${offset.x}px)`,
                    top: `calc(50% + ${offset.y - 2}px)`,
                    transform: 'translate(-50%, -50%)',
                    width: 40,
                    height: 'auto',
                    maxHeight: 54,
                    zIndex: 8 + visualIndex,
                  }}
                  draggable={false}
                />
              );
            })}
        </div>
      )}
      {!isPortaColoresRoute && showCarton4Mesa && (
        <img
          src={
            showMariposa2Ruta && isMariposaDeColorRoute && mariposa2Finalizada && mariposa2FinalColor
              ? getRolloPapelImageByColor(mariposa2FinalColor)
              : showMariposa2Ruta && !isMariposaDeColorRoute && mariposa2Finalizada && mariposa2FinalImage
              ? mariposa2FinalImage
              : showMariposa2Ruta && mariposa2CasiLista
              ? mariposaCasiListaImg
              : showMariposa2Ruta && mariposa2CorteCompleto
              ? rollosCortadosImg
              : showMariposa2Ruta && isMariposaDeColorRoute
              ? rolloPapelUnoSoloImg
              : cartonBoton4Img
          }
          alt="Cartón botón 4 sobre la mesa"
          className="absolute z-30 object-contain cursor-grab active:cursor-grabbing touch-none"
          style={{ left: `${materialPositions.carton4.x}%`, top: `${materialPositions.carton4.y}%`, transform: 'translate(-50%, -50%)', width: 150, height: 'auto', maxHeight: 210 }}
          onPointerDown={handleMaterialPointerDown('carton4')}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMariposaDeColorRoute && showMariposaColorFinalMesa && (alasPegadasImageResolved || alasPegadasImage) && (
        <>
          <img
            src={alasPegadasImageResolved || alasPegadasImage || rompecabezaImg}
            alt="Mariposa de color armada"
            className="absolute z-30 object-contain select-none cursor-grab active:cursor-grabbing touch-none"
            style={{ left: `${mariposaColorFinalPos.x}%`, top: `${mariposaColorFinalPos.y}%`, transform: 'translate(-50%, -50%)', width: 220, height: 'auto', maxHeight: 280 }}
            onPointerDown={handleMariposaColorFinalPointerDown}
            draggable={false}
          />
          {showPincelPintaCaritaAnim && (
            <img
              src={pincelPintaCaritaGif}
              alt="Pincel pintando carita"
              className="absolute z-40 object-contain pointer-events-none select-none"
              style={{ left: `${pincelPintaCaritaPos.x}%`, top: `${pincelPintaCaritaPos.y}%`, transform: 'translate(-50%, -50%)', width: 240, height: 'auto', maxHeight: 280 }}
              draggable={false}
            />
          )}
          {showCaraPintada && (
            <img
              src={caraFelizAlegriaImg}
              alt="Cara pintada"
              className="absolute z-40 pointer-events-none select-none object-contain"
              style={{ left: `calc(${mariposaColorFinalPos.x}% - 6px)`, top: `${mariposaColorFinalPos.y}%`, transform: 'translate(-50%, -50%)', width: 62, height: 'auto', maxHeight: 85 }}
              draggable={false}
            />
          )}
        </>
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
      {showMariposa2Ruta && !isMariposaDeColorRoute && showTijeraPicandoAnim && (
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
              {((isPortaColoresRoute
                ? PINCEL_COLOR_OPTIONS_PORTA_COLORES
                : isMaceta2Route
                ? botellaGatoColor
                  ? [...PINCEL_COLOR_OPTIONS_MACETA2, PINCEL_COLOR_OPTION_NEGRO]
                  : PINCEL_COLOR_OPTIONS_MACETA2
                : isMaceta1Route
                ? PINCEL_COLOR_OPTIONS_DEFAULT
                : PINCEL_COLOR_OPTIONS_MARIPOSA_COLOR
              ).filter((option) => !(isMariposaDeColorRoute && option.key === 'marron'))).map(option => (
                <button
                  key={option.key}
                  onClick={() => {
                    setSelectedPincelColor(option.key);
                    setShowPincelColorModal(false);
                    // Mantenemos el lock hasta que el pincel salga del area de pinturas
                    // para evitar que el modal se vuelva a abrir en el mismo gesto.
                    setPincelPinturaOverlapLocked(true);
                    setMaterialPositions((prev) => ({
                      ...prev,
                      pincel: { ...DEFAULT_MATERIAL_POSITIONS.pincel },
                    }));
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
      {showPinturasMesa && !pincelNegroBloqueaPinturas && (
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
      {showMariposa2Ruta && isMariposaDeColorRoute && showPegaSobreMariposaColorAnim && (
        <img
          src={pegaSobreMariposaColorGif}
          alt="Pega sobre mariposa de color"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pegaSobreMariposaColorPos.x}%`,
            top: `${pegaSobreMariposaColorPos.y}%`,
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
      {showMariposa2Ruta && (isMariposaDeColorRoute || isPortaColoresRoute) && showPincelRolloPapelAnim && (
        <img
          src={pincelRolloPapelGif}
          alt="Pincel pintando rollo de papel"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pincelRolloPapelPos.x}%`,
            top: `${pincelRolloPapelPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMariposaDeColorRoute && showPincelPapelColoresAnim && (
        <img
          src={pincelPapelColoresGif}
          alt="Pincel pintando cartón"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pincelPapelColoresPos.x}%`,
            top: `${pincelPapelColoresPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isPortaColoresRoute && showPincelPintaCdAnim && (
        <img
          src={pincelPintaCdGif}
          alt="Pincel pintando cd"
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${pincelPintaCdPos.x}%`,
            top: `${pincelPintaCdPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
          draggable={false}
        />
      )}
      {showMariposa2Ruta && isMariposaDeColorRoute && showTijeraPapelColoresAnim && (
        <video
          src={tijeraPapelColoresAnim}
          autoPlay
          muted
          playsInline
          className="absolute z-40 object-contain pointer-events-none select-none"
          style={{
            left: `${tijeraPapelColoresPos.x}%`,
            top: `${tijeraPapelColoresPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 260,
            height: 'auto',
            maxHeight: 300,
          }}
        />
      )}
      {/* Modal rompecabezas rollos cortados */}
      {showRolloCorteModal && rolloSeleccionadoParaCorte !== null && (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center gap-5 relative w-full max-w-xl border-4 border-amber-300">
            <div className="text-xl md:text-2xl font-extrabold text-amber-900 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Elige como quedara este rollo
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
              <button
                className="rounded-xl border-2 border-amber-300 bg-amber-50 p-4 flex flex-col items-center gap-2 transition-transform hover:scale-105"
                onClick={() => {
                  setRolloUnoSoloStates(prev => prev.map((state, idx) => (idx === rolloSeleccionadoParaCorte ? 'normal' : state)));
                  setShowRolloCorteModal(false);
                  setRolloSeleccionadoParaCorte(null);
                }}
              >
                <img src={rolloPapelUnoSoloImg} alt="Rollo de papel uno solo" className="w-28 h-auto object-contain" draggable={false} />
                <span className="font-bold text-amber-900" style={{ fontFamily: "'Comic Sans MS', cursive" }}>Rollo de papel grande</span>
              </button>
              <button
                className="rounded-xl border-2 border-green-300 bg-green-50 p-4 flex flex-col items-center gap-2 transition-transform hover:scale-105"
                onClick={() => {
                  setRolloUnoSoloStates(prev => prev.map((state, idx) => (idx === rolloSeleccionadoParaCorte ? 'corto' : state)));
                  setShowRolloCorteModal(false);
                  setRolloSeleccionadoParaCorte(null);
                }}
              >
                <img src={rolloPapelUnoSoloCortoImg} alt="Rollo de papel uno solo corto" className="w-28 h-auto object-contain" draggable={false} />
                <span className="font-bold text-green-900" style={{ fontFamily: "'Comic Sans MS', cursive" }}>Rollo de papel pequeño</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {showPortaColoresOrdenModal && (
        <div className="fixed inset-0 z-[102] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center gap-5 relative w-full max-w-2xl border-4 border-blue-300">
            <div className="text-xl md:text-2xl font-extrabold text-blue-900 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Elige el orden de los rollos sobre el CD
            </div>

            <div className="w-full flex flex-col gap-3">
              {portaColoresOrdenRollos.map((rolloIndex, position) => (
                <div key={`orden-rollo-${rolloIndex}`} className="flex items-center justify-between rounded-xl border-2 border-blue-200 bg-blue-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-blue-900">Posicion {position + 1}</span>
                    <img
                      src={getRolloPapelImageByVariant(rolloUnoSoloStates[rolloIndex] ?? null, rolloUnoSoloColors[rolloIndex] ?? null)}
                      alt={`Rollo ${rolloIndex + 1}`}
                      className="w-12 h-auto object-contain"
                      draggable={false}
                    />
                    <span className="font-bold text-blue-800">Rollo {rolloIndex + 1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1 rounded-lg font-bold bg-white border-2 border-blue-400 text-blue-800 disabled:opacity-40"
                      disabled={position === 0}
                      onClick={() => {
                        if (position === 0) return;
                        setPortaColoresOrdenRollos(prev => {
                          const copy = [...prev];
                          [copy[position - 1], copy[position]] = [copy[position], copy[position - 1]];
                          return copy;
                        });
                      }}
                    >
                      Subir
                    </button>
                    <button
                      className="px-3 py-1 rounded-lg font-bold bg-white border-2 border-blue-400 text-blue-800 disabled:opacity-40"
                      disabled={position === portaColoresOrdenRollos.length - 1}
                      onClick={() => {
                        if (position === portaColoresOrdenRollos.length - 1) return;
                        setPortaColoresOrdenRollos(prev => {
                          const copy = [...prev];
                          [copy[position + 1], copy[position]] = [copy[position], copy[position + 1]];
                          return copy;
                        });
                      }}
                    >
                      Bajar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => {
                  setShowPortaColoresOrdenModal(false);
                  setPortaColoresPegaOverlapLocked(false);
                }}
              >
                Cancelar
              </button>
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => {
                  setShowPortaColoresOrdenModal(false);
                  setPortaColoresComposicionPos({ x: materialPositions.cd.x, y: materialPositions.cd.y });
                  setShowPortaColoresComposicionFinal(true);
                }}
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
      {showRompecabezasModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center gap-5 relative w-full max-w-4xl">
            <div className="text-xl md:text-2xl font-extrabold text-amber-900 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¡Arma la mariposa con el rompecabezas!
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="bg-amber-50 rounded-xl border-2 border-amber-300 p-4">
                <div className="text-amber-900 font-bold mb-3 text-center">Piezas</div>
                <div
                  className="grid gap-1 place-items-center"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(3, puzzleCols)}, minmax(0, 1fr))`,
                    minHeight: 250,
                  }}
                >
                  {rompecabezasPool.map(piece => (
                    <button
                      key={`pool-${piece}`}
                      onClick={() => setSelectedPuzzlePiece(piece)}
                      className={`rounded-lg border-2 transition-transform hover:scale-105 ${selectedPuzzlePiece === piece ? 'border-blue-600 ring-2 ring-blue-300' : 'border-amber-300'}`}
                      style={{ width: puzzlePieceSize, height: puzzlePieceSize, ...getPuzzlePieceStyle(piece) }}
                      aria-label={`Pieza ${piece + 1}`}
                    />
                  ))}
                  {rompecabezasPool.length === 0 && (
                    <div className="text-amber-700 text-center text-sm" style={{ gridColumn: `span ${Math.min(3, puzzleCols)}` }}>No quedan piezas sueltas.</div>
                  )}
                </div>
              </div>

              <div className="bg-green-50 rounded-xl border-2 border-green-300 p-4">
                <div className="text-green-900 font-bold mb-3 text-center">Tablero</div>
                <div
                  className="grid gap-0 mx-auto overflow-hidden"
                  style={{
                    gridTemplateColumns: `repeat(${puzzleCols}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${puzzleRows}, minmax(0, 1fr))`,
                    width: puzzlePieceSize * puzzleCols,
                    height: puzzlePieceSize * puzzleRows,
                  }}
                >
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
                  placeMaterialWithoutOverlap('tijera');
                  setShowUtilesModal(false);
                }}
              >
                <img src={tijeraImg} alt="Tijera" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="mt-14 bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPincelMesa(true);
                  placeMaterialWithoutOverlap('pincel');
                  setShowUtilesModal(false);
                }}
              >
                <img src={pincelImg} alt="Pincel" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPinturasMesa(true);
                  placeMaterialWithoutOverlap('pinturas');
                  setShowUtilesModal(false);
                }}
              >
                <img src={pinturasAlFrioImg} alt="Pinturas al Frío" className="w-44 h-44 object-contain" />
              </button>
              <button
                className="bg-transparent text-white font-bold py-8 px-8 rounded-xl text-lg transition-transform hover:scale-105 flex items-center justify-center shadow-none border-none"
                onClick={() => {
                  setShowPegaMesa(true);
                  placeMaterialWithoutOverlap('pega');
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
            <h3 className="text-center text-2xl font-extrabold text-amber-900 mb-3" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¡Felicitaciones!
            </h3>
            <div className="mx-auto mb-4 flex items-center justify-center rounded-2xl bg-amber-50 border-2 border-amber-200 p-4">
              <img
                src={mariposa2FinalImage ?? mariposaCasiListaImg}
                alt="Mariposa pintada"
                className="w-[260px] max-w-full h-auto object-contain"
                draggable={false}
              />
            </div>
            <p className="text-center text-amber-800 mb-6 font-bold" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¿Ya terminaste tu manualidad?
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-green-600 text-white border-2 border-green-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => {
                  setShowFinalizarPinturaModal(false);
                  setMariposa2Terminada(true);
                  setManualidadListaCelebrada(true);
                  setShowManualidadListaModal(true);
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
                  setPincelMariposaOverlapLocked(false);
                  setMaterialPositions(prev => ({
                    ...prev,
                    pincel: {
                      x: Math.min(mariposaColorFinalPos.x + 14, 96),
                      y: Math.min(mariposaColorFinalPos.y + 18, 96),
                    },
                  }));
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showManualidadListaModal && (
        <div className="fixed inset-0 z-[113] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-4 border-green-400 flex flex-col items-center gap-4">
            <div className="text-3xl font-extrabold text-green-700 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Felicidades, has terminado
            </div>
            <div className="text-amber-900 font-bold text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Tu manualidad ya esta lista
            </div>
            {isPortaColoresRoute ? (
              <div className="relative w-[360px] h-[360px]">
                <img
                  src={cdPintadoColor ? getCdImageByColor(cdPintadoColor) : reciclajeCdImg}
                  alt="Porta colores terminado"
                  className="absolute left-1/2 top-1/2 object-contain"
                  style={{ transform: 'translate(-50%, -50%)', width: 310, height: 'auto', maxHeight: 400 }}
                  draggable={false}
                />
                {portaColoresOrdenRollos.map((rolloIndex, visualIndex) => {
                  const shape = rolloUnoSoloStates[rolloIndex] ?? null;
                  const color = rolloUnoSoloColors[rolloIndex] ?? null;
                  const offset = FINAL_PORTA_ROLLO_OFFSETS[visualIndex] ?? { x: 0, y: 0 };
                  return (
                    <img
                      key={`modal-porta-rollo-${rolloIndex}`}
                      src={getRolloPapelImageByVariant(shape, color)}
                      alt={`Rollo final ${rolloIndex + 1}`}
                      className="absolute object-contain"
                      style={{
                        left: `calc(50% + ${offset.x}px)`,
                        top: `calc(50% + ${offset.y}px)`,
                        transform: 'translate(-50%, -50%)',
                        width: 140,
                        height: 'auto',
                        maxHeight: 195,
                        zIndex: 2 + visualIndex,
                      }}
                      draggable={false}
                    />
                  );
                })}
                {showCaraPintada &&
                  portaColoresOrdenRollos.map((rolloIndex, visualIndex) => {
                    const offset = FINAL_PORTA_ROLLO_OFFSETS[visualIndex] ?? { x: 0, y: 0 };
                    return (
                      <img
                        key={`modal-porta-cara-${rolloIndex}`}
                        src={caraFelizAlegriaImg}
                        alt="Cara feliz alegria"
                        className="absolute pointer-events-none select-none object-contain"
                        style={{
                          left: `calc(50% + ${offset.x}px)`,
                          top: `calc(50% + ${offset.y - 2}px)`,
                          transform: 'translate(-50%, -50%)',
                          width: 40,
                          height: 'auto',
                          maxHeight: 54,
                          zIndex: 8 + visualIndex,
                        }}
                        draggable={false}
                      />
                    );
                  })}
              </div>
            ) : isMaceta2Route ? (
              <div className="relative w-[260px] h-[300px]">
                <img
                  src={getBotellaGatoImageByColor(botellaGatoColor)}
                  alt="Botella gato terminada"
                  className="absolute inset-0 w-full h-full object-contain"
                  draggable={false}
                />
                {showCaraGatitoPintada && (
                  <img
                    src={caraGatitoImg}
                    alt="Cara gatito"
                    className="absolute pointer-events-none select-none object-contain"
                    style={{ left: '50%', top: '49%', transform: 'translate(-50%, -50%)', width: 138, height: 'auto', maxHeight: 160 }}
                    draggable={false}
                  />
                )}
              </div>
            ) : isMaceta1Route ? (
              <div className="relative w-[260px] h-[300px]">
                <img
                  src={plantaConMacetaImg}
                  alt="Planta con maceta terminada"
                  className="absolute inset-0 w-full h-full object-contain"
                  draggable={false}
                />
              </div>
            ) : mariposa2FinalImage ? (
              <div className="relative w-[260px] h-[300px]">
                <img
                  src={mariposa2FinalImage}
                  alt="Mariposa pintada terminada"
                  className="absolute inset-0 w-full h-full object-contain"
                  draggable={false}
                />
              </div>
            ) : (
              <div className="relative w-[220px] h-[280px]">
                <img
                  src={alasPegadasImageResolved || alasPegadasImage || rompecabezaImg}
                  alt="Manualidad terminada"
                  className="absolute inset-0 w-full h-full object-contain"
                  draggable={false}
                />
                {showCaraPintada && (
                  <img
                    src={caraFelizAlegriaImg}
                    alt="Cara pintada"
                    className="absolute pointer-events-none select-none object-contain"
                    style={{ left: 'calc(50% - 6px)', top: '50%', transform: 'translate(-50%, -50%)', width: 62, height: 'auto', maxHeight: 85 }}
                    draggable={false}
                  />
                )}
              </div>
            )}
            <button
              className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
              style={{ fontFamily: "'Comic Sans MS', cursive" }}
              onClick={() => {
                setShowManualidadListaModal(false);
                if (manualidadesPrizeTier) {
                  setShowPremioManualidadesModal(true);
                  return;
                }

                setManualidadListaCelebrada(false);
                resetMesaYVolverInicioManualidades();
                navigate('/game/manualidades/play/mariposa2');
              }}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
      {showPremioManualidadesModal && manualidadesPrizeTier && (
        <div className="fixed inset-0 z-[113] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-4 border-yellow-400 flex flex-col items-center gap-4">
            <div className="text-3xl font-extrabold text-green-700 text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              ¡Felicitaciones!
            </div>
            <div className="text-amber-900 font-bold text-center" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Ganaste el premio de Manualidades {manualidadesPrizeTier}
            </div>
            <img
              src={getPremioManualidadesImage(manualidadesPrizeTier)}
              alt={`Premio manualidades ${manualidadesPrizeTier}`}
              className="w-[280px] md:w-[360px] h-auto object-contain"
              draggable={false}
            />
            <button
              className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
              style={{ fontFamily: "'Comic Sans MS', cursive" }}
              onClick={() => {
                setShowPremioManualidadesModal(false);
                setManualidadesPrizeTier(null);
                resetMesaYVolverInicioManualidades();
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
      {showPremiosManualidadesModal && (
        <div className="fixed inset-0 z-[114] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-4 border-yellow-400">
            <div className="text-3xl font-extrabold text-green-700 text-center mb-6" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
              Premios de Manualidades
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-2 bg-amber-50 rounded-xl border-2 border-amber-200 p-4">
                <img
                  src={premioManualidades1Img}
                  alt="Premio manualidades 1"
                  className="w-[180px] md:w-[220px] h-auto object-contain"
                  draggable={false}
                />
                <p className="text-center font-extrabold text-amber-900" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                  haz 1 manualidad
                </p>
              </div>
              <div className="flex flex-col items-center gap-2 bg-amber-50 rounded-xl border-2 border-amber-200 p-4">
                <img
                  src={premioManualidades2Img}
                  alt="Premio manualidades 2"
                  className="w-[180px] md:w-[220px] h-auto object-contain"
                  draggable={false}
                />
                <p className="text-center font-extrabold text-amber-900" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                  haz 2 manualiadades
                </p>
              </div>
              <div className="flex flex-col items-center gap-2 bg-amber-50 rounded-xl border-2 border-amber-200 p-4">
                <img
                  src={premioManualidades3Img}
                  alt="Premio manualidades 3"
                  className="w-[180px] md:w-[220px] h-auto object-contain"
                  draggable={false}
                />
                <p className="text-center font-extrabold text-amber-900" style={{ fontFamily: "'Comic Sans MS', cursive" }}>
                  haz 5 manualidades
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <button
                className="px-6 py-3 rounded-xl font-extrabold text-lg transition-transform hover:scale-105 bg-blue-600 text-white border-2 border-blue-800"
                style={{ fontFamily: "'Comic Sans MS', cursive" }}
                onClick={() => setShowPremiosManualidadesModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManualidadesGame;
