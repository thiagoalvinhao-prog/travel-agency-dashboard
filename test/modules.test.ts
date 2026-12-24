import { afterEach, describe, expect, it, vi } from "vitest";
import { enabledModules, isModuleEnabled } from "~/config/modules";
import { generateItinerary } from "~/modules/roteiros";

afterEach(() => vi.unstubAllEnvs());

describe("chaves de módulo", () => {
    it("liga só roteiros e afiliados por padrão (MVP)", () => {
        expect(enabledModules()).toEqual(["roteiros", "afiliados"]);
    });

    it("liga um módulo pela variável de ambiente", () => {
        vi.stubEnv("MODULE_MILHAS", "true");
        expect(isModuleEnabled("milhas")).toBe(true);
    });
});

describe("generateItinerary", () => {
    const profile = { country: "Portugal", durationDays: 2, travelStyle: "Cultural", interests: ["Comida"], budget: "Médio", groupType: "Casal" };

    it("usa o adaptador de IA e lê o JSON", async () => {
        const ai = { name: "fake", generate: async () => '```json\n{"name":"Lisboa","itinerary":[{"day":1,"location":"Alfama","activities":[]}]}\n```' };
        const trip = await generateItinerary(profile, ai);
        expect(trip.name).toBe("Lisboa");
    });

    it("falha com mensagem clara quando a IA devolve lixo", async () => {
        const ai = { name: "fake", generate: async () => "desculpe" };
        await expect(generateItinerary(profile, ai)).rejects.toThrow("fake");
    });
});
