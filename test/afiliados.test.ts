import { describe, expect, it } from "vitest";
import { buildAffiliateOffers } from "~/modules/afiliados";
import type { TravelerProfile } from "~/core/contracts";

const profile: TravelerProfile = {
    country: "Portugal", city: "Lisboa", durationDays: 7, travelStyle: "Cultural",
    interests: ["Comida"], budget: "Médio", groupType: "Casal", adults: 2,
    startDate: "2027-05-10", endDate: "2027-05-17",
};

describe("buildAffiliateOffers", () => {
    it("gera hotel e passeio com códigos de afiliado", () => {
        const offers = buildAffiliateOffers(profile, { booking: "123", getYourGuide: "ABC" });
        expect(offers.map((o) => o.kind)).toEqual(["hotel", "passeio"]);

        const hotel = new URL(offers[0].url!);
        expect(hotel.searchParams.get("ss")).toBe("Lisboa, Portugal");
        expect(hotel.searchParams.get("aid")).toBe("123");
        expect(hotel.searchParams.get("checkin")).toBe("2027-05-10");
        expect(hotel.searchParams.get("group_adults")).toBe("2");

        expect(new URL(offers[1].url!).searchParams.get("partner_id")).toBe("ABC");
    });

    it("só inclui seguro quando há modelo de URL", () => {
        const offers = buildAffiliateOffers(profile, { insuranceUrlTemplate: "https://seguro.example/?d={destino}&n={dias}" });
        const seguro = offers.find((o) => o.kind === "seguro");
        expect(seguro?.url).toBe("https://seguro.example/?d=Lisboa%2C%20Portugal&n=7");
    });

    it("funciona sem códigos de afiliado", () => {
        const offers = buildAffiliateOffers(profile, {});
        expect(new URL(offers[0].url!).searchParams.has("aid")).toBe(false);
    });
});
