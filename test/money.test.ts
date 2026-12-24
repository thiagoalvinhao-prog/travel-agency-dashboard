import { describe, expect, it } from "vitest";
import { formatBRL, parseBRLToCents } from "~/core/money";

describe("parseBRLToCents", () => {
    it.each([
        ["R$ 12.500,00", 1250000],
        ["R$12.500", 1250000],
        ["12500", 1250000],
        ["R$ 450,90", 45090],
        ["99.5", 9950],
        [450, 45000],
    ])("%s -> %i", (input, cents) => {
        expect(parseBRLToCents(input)).toBe(cents);
    });

    it("devolve null sem número", () => {
        expect(parseBRLToCents("sob consulta")).toBeNull();
        expect(parseBRLToCents(undefined)).toBeNull();
    });
});

describe("formatBRL", () => {
    it("formata em reais", () => {
        expect(formatBRL(45000).replace(/\s/g, " ")).toBe("R$ 450,00");
    });
});
