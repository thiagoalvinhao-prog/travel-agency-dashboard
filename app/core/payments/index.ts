import { stripeAdapter } from "./adapters/stripe";
import type { PaymentProvider } from "./types";

export type { PaymentProvider, PaymentRequest, PaymentLink } from "./types";

/** Valor cobrado pelo planejamento no MVP, em centavos (padrão R$ 450,00). */
export const planningFeeCents = (): number => {
    const raw = Number(process.env.PLANNING_FEE_CENTS);
    return Number.isInteger(raw) && raw > 0 ? raw : 45000;
};

/** Escolhe o adaptador de pagamento por PAYMENT_PROVIDER (hoje só "stripe"). */
export function paymentProvider(): PaymentProvider {
    const name = process.env.PAYMENT_PROVIDER || "stripe";
    switch (name) {
        case "stripe":
            return stripeAdapter();
        default:
            throw new Error(`Provedor de pagamento desconhecido: ${name}`);
    }
}
