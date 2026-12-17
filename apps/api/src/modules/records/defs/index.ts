import { ModuleDef } from '../../../common/crud/types.js';
import { orgModules } from './org.defs.js';
import { grcModules } from './grc.defs.js';
import { extendedModules } from './extended.defs.js';
import { platformModules } from './platform.defs.js';

export const ALL_MODULES: ModuleDef[] = [...orgModules, ...grcModules, ...extendedModules, ...platformModules];

export const MODULE_MAP: Map<string, ModuleDef> = new Map(ALL_MODULES.map((def) => [def.key, def]));

export function getModule(key: string): ModuleDef | undefined {
  return MODULE_MAP.get(key);
}
