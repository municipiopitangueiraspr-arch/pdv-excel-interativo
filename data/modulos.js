import { mod1 } from './mod1.js';
import { mod2 } from './mod2.js';
import { mod3 } from './mod3.js';
import { mod4 } from './mod4.js';
import { mod5 } from './mod5.js';

export const modulos = [mod1, mod2, mod3, mod4, mod5];

export function getModulo(id) {
  return modulos.find((m) => m.id === id);
}
