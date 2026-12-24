import type { TravelerProfile } from "~/core/contracts";

/** Códigos de afiliado. Sem código, o link funciona mas não gera comissão. */
export interface AffiliateIds {
    booking?: string;
    getYourGuide?: string;
    /** Modelo de URL da seguradora parceira; {destino} e {dias} são substituídos. */
    insuranceUrlTemplate?: string;
}

export const readAffiliateIds = (env: Record<string, string | undefined> = process.env): AffiliateIds => ({
    booking: env.AFFILIATE_BOOKING_AID || undefined,
    getYourGuide: env.AFFILIATE_GETYOURGUIDE_PARTNER_ID || undefined,
    insuranceUrlTemplate: env.AFFILIATE_INSURANCE_URL_TEMPLATE || undefined,
});

const destination = (p: TravelerProfile) => (p.city ? `${p.city}, ${p.country}` : p.country);

export function bookingSearchUrl(p: TravelerProfile, aid?: string): string {
    const url = new URL("https://www.booking.com/searchresults.pt-br.html");
    url.searchParams.set("ss", destination(p));
    url.searchParams.set("group_adults", String(p.adults ?? 2));
    url.searchParams.set("selected_currency", "BRL");
    if (p.startDate) url.searchParams.set("checkin", p.startDate);
    if (p.endDate) url.searchParams.set("checkout", p.endDate);
    if (aid) url.searchParams.set("aid", aid);
    return url.toString();
}

export function getYourGuideSearchUrl(p: TravelerProfile, partnerId?: string): string {
    const url = new URL("https://www.getyourguide.com.br/s/");
    url.searchParams.set("q", destination(p));
    url.searchParams.set("currency", "BRL");
    if (p.startDate) url.searchParams.set("date_from", p.startDate);
    if (p.endDate) url.searchParams.set("date_to", p.endDate);
    if (partnerId) url.searchParams.set("partner_id", partnerId);
    return url.toString();
}

export function insuranceUrl(p: TravelerProfile, template?: string): string | undefined {
    if (!template) return undefined;
    return template
        .replace("{destino}", encodeURIComponent(destination(p)))
        .replace("{dias}", String(p.durationDays));
}
