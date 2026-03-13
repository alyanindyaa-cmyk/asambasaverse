
export interface ChemicalElement {
  num: number;
  symbol: string;
  name: string;
  mass: number;
  group: string;
  col: number;
  row: number;
  config: string;
  eneg: number;
  radius: number;
  ionization: number;
  affinity: number;
  melting: number;
  boiling: number;
  density: number;
  discovery: number;
  desc?: string;
}

export interface ChemicalSubstance {
  id: number;
  name: string;
  formula: string;
  ph: number;
  type: 'strong-acid' | 'weak-acid' | 'neutral' | 'weak-base' | 'strong-base';
  desc: string;
  usage: string;
  color: string;
}

export enum AppRoute {
  LANDING = 'LANDING',
  MODULE1 = 'MODULE1',
  THEORY = 'THEORY',
  EXPLORATION = 'EXPLORATION',
  REACTIVITY = 'INDICATORS',
  QUIZ = 'QUIZ',
  REFLEKSI = 'REFLEKSI',
  AILAB = 'AILAB'
}

export type IndicatorType = 'lakmus' | 'universal' | 'phenolphthalein' | 'metil-jingga';

export interface TransformationResult {
  reactCode: string;
  explanation: string;
  suggestedName: string;
}
