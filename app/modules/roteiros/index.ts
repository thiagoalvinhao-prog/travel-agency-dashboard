import type { TravelerProfile } from "~/core/contracts";
import { parseMarkdownToJson } from "~/lib/utils";
import { buildItineraryPrompt } from "./prompt";
import { geminiAdapter } from "./adapters/gemini";
import type { ItineraryAI } from "./adapters/types";

/** Gera o rascunho do roteiro com o adaptador de IA configurado. */
export async function generateItinerary(profile: TravelerProfile, ai: ItineraryAI = geminiAdapter()): Promise<Trip> {
    const text = await ai.generate(buildItineraryPrompt(profile));
    const trip = parseMarkdownToJson(text) as Trip | null;
    if (!trip || !Array.isArray(trip.itinerary)) {
        throw new Error(`O adaptador ${ai.name} não devolveu um roteiro válido`);
    }
    return trip;
}

/** Converte o que vem do formulário em perfil do viajante. */
export function profileFromForm(input: {
    country: string; numberOfDays: number | string; travelStyle: string;
    interests: string | string[]; budget: string; groupType: string;
    city?: string; adults?: number; startDate?: string; endDate?: string;
}): TravelerProfile {
    return {
        country: input.country,
        city: input.city,
        durationDays: Number(input.numberOfDays),
        travelStyle: input.travelStyle,
        interests: Array.isArray(input.interests) ? input.interests : [input.interests].filter(Boolean),
        budget: input.budget,
        groupType: input.groupType,
        adults: input.adults,
        startDate: input.startDate,
        endDate: input.endDate,
    };
}

/** Perfil reconstruído a partir de uma viagem já salva, para pedir ofertas aos módulos. */
export function profileFromTrip(trip: Trip): TravelerProfile {
    return {
        country: trip.country,
        city: trip.location?.city,
        durationDays: Number(trip.duration),
        travelStyle: trip.travelStyle,
        interests: String(trip.interests ?? "").split(",").map((s) => s.trim()).filter(Boolean),
        budget: trip.budget,
        groupType: trip.groupType,
    };
}
