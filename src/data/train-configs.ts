import { TrainConfig } from '../types/train.types';

export const HK_KCR_SP_TRAIN: TrainConfig = {
  id: 'hk-kcr-sp-1',
  name: 'HK KCR SP1900',
  maxSpeed: 120,
  acceleration: 0.5,
  wagons: [
    {
      id: 'head-1',
      type: 'head',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_1.gif',
      length: 120,
    },
    {
      id: 'wagon-2',
      type: 'powered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_2.gif',
      length: 120,
    },
    {
      id: 'wagon-3',
      type: 'unpowered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_3.gif',
      length: 120,
    },
    {
      id: 'wagon-4',
      type: 'unpowered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_4.gif',
      length: 120,
    },
    {
      id: 'wagon-5',
      type: 'powered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_5.gif',
      length: 120,
    },
    {
      id: 'head-6',
      type: 'head',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_6.gif',
      length: 120,
    },
  ],
};

export const EMU_TRAIN: TrainConfig = {
  id: 'emu-1',
  name: 'EMU Express',
  maxSpeed: 100,
  acceleration: 0.7,
  wagons: [
    {
      id: 'emu-head-1',
      type: 'head',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_1.gif',
      length: 120,
    },
    {
      id: 'emu-powered-1',
      type: 'emu-powered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_2.gif',
      length: 120,
    },
    {
      id: 'emu-unpowered-1',
      type: 'emu-unpowered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_3.gif',
      length: 120,
    },
    {
      id: 'emu-powered-2',
      type: 'emu-powered',
      image: '/trains/hk_kcr_sp/DoorClose/hk_spkcr_5.gif',
      length: 120,
    },
  ],
};

export const TRAIN_CONFIGS = {
  HK_KCR_SP_TRAIN,
  EMU_TRAIN,
};
