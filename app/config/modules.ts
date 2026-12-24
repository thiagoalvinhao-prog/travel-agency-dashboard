import type { ModuleId } from "~/core/contracts";

/**
 * Quais módulos estão ligados. O MVP (Fase 0) liga só roteiros e afiliados.
 * Para ligar outro módulo em um ambiente, defina MODULE_<NOME>=true.
 */
const defaults: Record<ModuleId, boolean> = {
    roteiros: true,   // Fase 0
    afiliados: true,  // Fase 0
    milhas: false,    // Fase 1 (consultoria) e Fase 3 (busca)
    passagens: false, // Fase 2
};

const readFlag = (id: ModuleId): boolean => {
    const raw = typeof process !== "undefined" ? process.env?.[`MODULE_${id.toUpperCase()}`] : undefined;
    if (raw === undefined || raw === "") return defaults[id];
    return raw === "true" || raw === "1";
};

export const isModuleEnabled = (id: ModuleId): boolean => readFlag(id);

export const enabledModules = (): ModuleId[] =>
    (Object.keys(defaults) as ModuleId[]).filter(isModuleEnabled);
