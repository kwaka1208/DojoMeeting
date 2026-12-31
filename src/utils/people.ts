export type Hair =
  | 'short' | 'bob' | 'long' | 'bun' | 'afro' | 'curly' | 'ponytail' | 'spiky' | 'hijab' | 'cap' | 'gray';
export type Pose = 'stand' | 'wave' | 'cheer' | 'laptop';

export interface PersonLook {
  height: 'adult' | 'teen' | 'child';
  skin: string;
  hair: Hair;
  hairColor: string;
  top: string;
  bottom: string;
  bottomStyle?: 'pants' | 'shorts' | 'skirt';
  pose?: Pose;
  beard?: boolean;
  glasses?: boolean;
  wheelchair?: boolean;
}

const skin = { a: '#FFD9BD', b: '#F0B48A', c: '#C98253', d: '#8A4F32', e: '#5E3423' };
const c = {
  purple: '#6A2C91', orange: '#FF6B1A', pink: '#FF5C9E', teal: '#0C8C94', lime: '#A6D608',
  sky: '#2F9BFF', red: '#E5352B', white: '#FFFFFF', navy: '#1E2A6B', denim: '#3E6FB5', ink: '#2A1040',
};

/** 前の列。スマホでは先頭の数人だけが見える */
export const FRONT: PersonLook[] = [
  { height: 'adult', skin: skin.d, hair: 'short', hairColor: '#1D1420', top: c.teal, bottom: c.navy, pose: 'wave' },
  { height: 'child', skin: skin.a, hair: 'cap', hairColor: c.red, top: c.sky, bottom: c.ink, bottomStyle: 'shorts', pose: 'cheer' },
  { height: 'adult', skin: skin.b, hair: 'bob', hairColor: '#7A2A12', top: c.pink, bottom: c.purple, bottomStyle: 'skirt', pose: 'laptop' },
  { height: 'child', skin: skin.c, hair: 'ponytail', hairColor: '#3B1D12', top: c.lime, bottom: c.navy, pose: 'wave' },
  { height: 'adult', skin: skin.b, hair: 'short', hairColor: '#4A2614', top: c.orange, bottom: c.denim, beard: true, pose: 'stand' },
  { height: 'teen', skin: skin.e, hair: 'afro', hairColor: '#1D1420', top: c.white, bottom: c.red, bottomStyle: 'shorts', pose: 'laptop' },
  { height: 'adult', skin: skin.c, hair: 'hijab', hairColor: c.purple, top: c.sky, bottom: c.ink, bottomStyle: 'skirt', pose: 'wave' },
  { height: 'teen', skin: skin.a, hair: 'spiky', hairColor: '#1D1420', top: c.red, bottom: c.denim, wheelchair: true, pose: 'cheer' },
  { height: 'adult', skin: skin.a, hair: 'gray', hairColor: '#C9C4D4', top: c.purple, bottom: c.teal, glasses: true, pose: 'stand' },
  { height: 'child', skin: skin.d, hair: 'curly', hairColor: '#1D1420', top: c.pink, bottom: c.white, bottomStyle: 'skirt', pose: 'cheer' },
  { height: 'adult', skin: skin.a, hair: 'long', hairColor: '#F08A1D', top: c.teal, bottom: c.navy, pose: 'wave' },
  { height: 'teen', skin: skin.b, hair: 'cap', hairColor: c.navy, top: c.orange, bottom: c.ink, pose: 'laptop' },
];

/** 後ろの列。顔が前の列のすき間からのぞく */
export const BACK: PersonLook[] = [
  { height: 'adult', skin: skin.a, hair: 'curly', hairColor: '#FF7A1A', top: c.navy, bottom: c.ink, pose: 'cheer' },
  { height: 'adult', skin: skin.c, hair: 'long', hairColor: '#1D1420', top: c.red, bottom: c.ink },
  { height: 'adult', skin: skin.b, hair: 'spiky', hairColor: '#4A2614', top: c.lime, bottom: c.ink, glasses: true, pose: 'wave' },
  { height: 'adult', skin: skin.e, hair: 'bun', hairColor: '#1D1420', top: c.orange, bottom: c.ink },
  { height: 'adult', skin: skin.a, hair: 'short', hairColor: '#1D1420', top: c.sky, bottom: c.ink, pose: 'cheer' },
  { height: 'adult', skin: skin.d, hair: 'cap', hairColor: c.teal, top: c.white, bottom: c.ink },
  { height: 'adult', skin: skin.b, hair: 'ponytail', hairColor: '#7A2A12', top: c.teal, bottom: c.ink, pose: 'wave' },
  { height: 'adult', skin: skin.c, hair: 'gray', hairColor: '#E6E2EE', top: c.pink, bottom: c.ink, beard: true },
  { height: 'adult', skin: skin.a, hair: 'bob', hairColor: '#1D1420', top: c.lime, bottom: c.ink, glasses: true, pose: 'cheer' },
  { height: 'adult', skin: skin.e, hair: 'short', hairColor: '#1D1420', top: c.purple, bottom: c.ink, pose: 'wave' },
  { height: 'adult', skin: skin.b, hair: 'hijab', hairColor: c.pink, top: c.navy, bottom: c.ink },
];
