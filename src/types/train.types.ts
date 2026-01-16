export type WagonType = 'head' | 'powered' | 'unpowered' | 'emu-powered' | 'emu-unpowered';

export type EnvironmentState = 
  | 'normal'
  | 'tunnel'
  | 'station'
  | 'terminus'
  | 'rain'
  | 'snow'
  | 'fog'
  | 'day'
  | 'night'
  | 'dawn'
  | 'dusk';

export interface WagonConfig {
  id: string;
  type: WagonType;
  image: string;
  length: number;
}

export interface TrainConfig {
  id: string;
  name: string;
  wagons: WagonConfig[];
  maxSpeed: number;
  acceleration: number;
}

export interface TrainState {
  id: string;
  position: { x: number; y: number };
  speed: number;
  direction: 'left' | 'right';
  doorsOpen: boolean;
}

export interface EnvironmentConfig {
  state: EnvironmentState;
  timeOfDay: number;
  weather: 'clear' | 'rain' | 'snow' | 'fog';
}
