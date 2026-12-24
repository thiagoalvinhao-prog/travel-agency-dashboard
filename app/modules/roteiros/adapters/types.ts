/** Adaptador de IA: recebe um prompt e devolve o texto gerado. */
export interface ItineraryAI {
    name: string;
    generate(prompt: string): Promise<string>;
}
