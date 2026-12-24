import type { Offer, TravelModule, TravelerProfile } from "~/core/contracts";
import { bookingSearchUrl, getYourGuideSearchUrl, insuranceUrl, readAffiliateIds, type AffiliateIds } from "./links";

/**
 * Fase 0: ofertas de hotel, passeio e seguro como links de afiliado.
 * Fase 1: trocar os links por APIs dos parceiros (preço real dentro do roteiro).
 */
export function buildAffiliateOffers(profile: TravelerProfile, ids: AffiliateIds): Offer[] {
    const offers: Offer[] = [
        {
            module: "afiliados",
            kind: "hotel",
            title: `Hospedagem em ${profile.city ?? profile.country}`,
            description: "Opções filtradas pelo destino e número de viajantes.",
            url: bookingSearchUrl(profile, ids.booking),
            provider: "Booking.com",
        },
        {
            module: "afiliados",
            kind: "passeio",
            title: `Passeios e ingressos em ${profile.city ?? profile.country}`,
            url: getYourGuideSearchUrl(profile, ids.getYourGuide),
            provider: "GetYourGuide",
        },
    ];

    const insurance = insuranceUrl(profile, ids.insuranceUrlTemplate);
    if (insurance) {
        offers.push({
            module: "afiliados",
            kind: "seguro",
            title: `Seguro viagem para ${profile.durationDays} dias`,
            url: insurance,
            provider: "Seguradora parceira",
        });
    }

    return offers;
}

export const afiliadosModule: TravelModule = {
    id: "afiliados",
    label: "Hospedagem, passeios e seguro",
    async getOffers(profile) {
        return buildAffiliateOffers(profile, readAffiliateIds());
    },
};
