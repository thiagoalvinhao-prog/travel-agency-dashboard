import type { TravelModule } from "~/core/contracts";

/**
 * Fase 2: cotação e emissão de passagens em dinheiro por API oficial
 * (adaptador Duffel ou consolidadora). Exige CNPJ e Cadastur.
 * Desligado por padrão em config/modules.ts.
 */
export const passagensModule: TravelModule = {
    id: "passagens",
    label: "Passagens",
    async getOffers() {
        return [];
    },
};
