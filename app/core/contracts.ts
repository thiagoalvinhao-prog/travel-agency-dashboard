/**
 * Contrato comum entre o núcleo e os módulos.
 *
 * Todo módulo recebe o perfil do cliente e a viagem e devolve ofertas que
 * entram no roteiro. O núcleo não sabe de onde a oferta veio: trocar de
 * fornecedor significa trocar o adaptador do módulo, nada mais.
 */

export type ModuleId = "roteiros" | "afiliados" | "milhas" | "passagens";

export interface TravelerProfile {
    country: string;
    city?: string;
    durationDays: number;
    travelStyle: string;
    interests: string[];
    budget: string;
    groupType: string;
    adults?: number;
    startDate?: string; // ISO yyyy-mm-dd
    endDate?: string;   // ISO yyyy-mm-dd
}

export type OfferKind = "hotel" | "passeio" | "seguro" | "chip" | "voo" | "milhas";

export interface Offer {
    module: ModuleId;
    kind: OfferKind;
    title: string;
    description?: string;
    /** Link de reserva, já com o código de afiliado quando houver. */
    url?: string;
    /** Preço em centavos de real, quando o fornecedor informa. */
    priceCents?: number;
    provider: string;
    /** Dia do roteiro a que a oferta se refere, se houver. */
    day?: number;
}

export interface TravelModule {
    id: ModuleId;
    label: string;
    getOffers(profile: TravelerProfile): Promise<Offer[]>;
}
