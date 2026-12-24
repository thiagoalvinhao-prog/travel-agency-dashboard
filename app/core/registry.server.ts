import type { Offer, TravelModule, TravelerProfile } from "~/core/contracts";
import { isModuleEnabled } from "~/config/modules";
import { afiliadosModule } from "~/modules/afiliados";
import { milhasModule } from "~/modules/milhas";
import { passagensModule } from "~/modules/passagens";

/**
 * Módulos que produzem ofertas. Roteiros não entra aqui: ele gera a viagem,
 * e as ofertas dos outros módulos são penduradas nela.
 */
const offerModules: TravelModule[] = [afiliadosModule, milhasModule, passagensModule];

/** Junta as ofertas de todos os módulos ligados. Um módulo que falha não derruba os outros. */
export async function collectOffers(profile: TravelerProfile): Promise<Offer[]> {
    const active = offerModules.filter((m) => isModuleEnabled(m.id));
    const results = await Promise.allSettled(active.map((m) => m.getOffers(profile)));

    return results.flatMap((result, i) => {
        if (result.status === "fulfilled") return result.value;
        console.error(`Módulo ${active[i].id} falhou ao buscar ofertas:`, result.reason);
        return [];
    });
}
