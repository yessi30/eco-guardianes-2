export interface StarDrawingReward {
  id: string;
  name: string;
  image: string;
  cost: number;
}

export const STAR_DRAWING_REWARDS: StarDrawingReward[] = [
  { id: 'ardilla', name: 'Dibujo Ardilla', image: new URL('../assets/dibujo ardilla.jpg', import.meta.url).href, cost: 80 },
  { id: 'buho', name: 'Dibujo Búho', image: new URL('../assets/dibujo buho.jpg', import.meta.url).href, cost: 100 },
  { id: 'casa', name: 'Dibujo Casa', image: new URL('../assets/dibujo casa.jpg', import.meta.url).href, cost: 80 },
  { id: 'conejo', name: 'Dibujo Conejo', image: new URL('../assets/dibujo conejo.jpg', import.meta.url).href, cost: 100 },
  { id: 'culebra', name: 'Dibujo Culebra', image: new URL('../assets/dibujo culebra.jpg', import.meta.url).href, cost: 120 },
  { id: 'gallina', name: 'Dibujo Gallina', image: new URL('../assets/dibujo gallina.jpg', import.meta.url).href, cost: 100 },
  { id: 'gato', name: 'Dibujo Gato', image: new URL('../assets/dibujo gato.jpg', import.meta.url).href, cost: 120 },
  { id: 'leon', name: 'Dibujo León', image: new URL('../assets/dibujo leon.jpg', import.meta.url).href, cost: 160 },
  { id: 'loro', name: 'Dibujo Loro', image: new URL('../assets/dibujo loro.jpg', import.meta.url).href, cost: 120 },
  { id: 'mono', name: 'Dibujo Mono', image: new URL('../assets/dibujo mono.jpg', import.meta.url).href, cost: 140 },
  { id: 'oveja', name: 'Dibujo Oveja', image: new URL('../assets/dibujo oveja.jpg', import.meta.url).href, cost: 100 },
  { id: 'paisaje', name: 'Dibujo Paisaje', image: new URL('../assets/dibujo paisaje.jpg', import.meta.url).href, cost: 180 },
  { id: 'pato', name: 'Dibujo Pato', image: new URL('../assets/dibujo pato.jpg', import.meta.url).href, cost: 100 },
  { id: 'perro', name: 'Dibujo Perro', image: new URL('../assets/dibujo perro.jpg', import.meta.url).href, cost: 120 },
  { id: 'pulpo', name: 'Dibujo Pulpo', image: new URL('../assets/dibujo pulpo.jpg', import.meta.url).href, cost: 140 },
  { id: 'venado', name: 'Dibujo Venado', image: new URL('../assets/dibujo venado.jpg', import.meta.url).href, cost: 140 },
];
