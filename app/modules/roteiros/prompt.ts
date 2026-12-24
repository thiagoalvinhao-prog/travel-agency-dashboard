import type { TravelerProfile } from "~/core/contracts";

export function buildItineraryPrompt(p: TravelerProfile): string {
    return `Monte um roteiro de viagem de ${p.durationDays} dias para ${p.city ? `${p.city}, ` : ""}${p.country}, em português do Brasil, para este perfil:
Orçamento: '${p.budget}'
Interesses: '${p.interests.join(", ")}'
Estilo de viagem: '${p.travelStyle}'
Grupo: '${p.groupType}'${p.adults ? `\nViajantes adultos: ${p.adults}` : ""}${p.startDate ? `\nDatas: de ${p.startDate} a ${p.endDate ?? "?"}` : ""}

Responda apenas com um bloco \`\`\`json contendo exatamente esta estrutura:
{
  "name": "Título descritivo da viagem",
  "description": "Resumo da viagem e seus destaques, até 100 palavras",
  "estimatedPrice": "Custo médio estimado por pessoa em reais, sem passagem aérea, no formato R$ 0.000",
  "duration": ${p.durationDays},
  "budget": "${p.budget}",
  "travelStyle": "${p.travelStyle}",
  "country": "${p.country}",
  "interests": ${JSON.stringify(p.interests.join(", "))},
  "groupType": "${p.groupType}",
  "bestTimeToVisit": ["Estação (de mês a mês): motivo para visitar", "..."],
  "weatherInfo": ["Estação: faixa de temperatura em °C", "..."],
  "location": {
    "city": "cidade ou região principal",
    "coordinates": [latitude, longitude],
    "openStreetMap": "link do OpenStreetMap"
  },
  "itinerary": [
    {
      "day": 1,
      "location": "Cidade ou região",
      "activities": [
        {"time": "Manhã", "description": "..."},
        {"time": "Tarde", "description": "..."},
        {"time": "Noite", "description": "..."}
      ]
    }
  ]
}`;
}
