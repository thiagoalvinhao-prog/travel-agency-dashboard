import type { TravelModule } from "~/core/contracts";

/**
 * Fase 1: consultoria (quanto custa em milhas e como emitir).
 * Fase 3: busca automática via adaptador seats.aero (portar de flights-points-tool).
 * Venda de passagem emitida com milhas não faz parte do produto.
 * Desligado por padrão em config/modules.ts.
 */
export const milhasModule: TravelModule = {
    id: "milhas",
    label: "Milhas",
    async getOffers() {
        return [];
    },
};
