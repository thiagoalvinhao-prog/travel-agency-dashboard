const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatBRL = (cents: number): string => brl.format(cents / 100);

/**
 * Lê um valor em reais escrito por pessoa ou IA ("R$ 12.500,00", "12500",
 * "R$12.500") e devolve centavos. Devolve null se não houver número.
 */
export function parseBRLToCents(input: string | number | null | undefined): number | null {
    if (input === null || input === undefined) return null;
    if (typeof input === "number") return Number.isFinite(input) ? Math.round(input * 100) : null;

    const cleaned = input.replace(/[^\d.,]/g, "");
    if (!cleaned) return null;

    let normalized: string;
    if (cleaned.includes(",")) {
        // Formato brasileiro: ponto separa milhar, vírgula separa centavos.
        normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else if (/\.\d{3}(\.|$)/.test(cleaned)) {
        // "12.500" é milhar, não decimal.
        normalized = cleaned.replace(/\./g, "");
    } else {
        normalized = cleaned;
    }

    const value = Number.parseFloat(normalized);
    return Number.isFinite(value) ? Math.round(value * 100) : null;
}
