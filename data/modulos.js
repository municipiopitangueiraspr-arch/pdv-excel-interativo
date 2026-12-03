import { mod1 } from './mod1.js?v=20261203-authflow2';
import { mod2 } from './mod2.js?v=20261203-authflow2';
import { mod3 } from './mod3.js?v=20261203-authflow2';
import { mod4 } from './mod4.js?v=20261203-authflow2';
import { mod5 } from './mod5.js?v=20261203-authflow2';

export const modulos = [mod1, mod2, mod3, mod4, mod5];

export function getModulo(id) {
  return modulos.find((m) => m.id === id);
}
