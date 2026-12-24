export interface PaymentRequest {
    title: string;
    description?: string;
    amountCents: number;
    images?: string[];
    tripId: string;
    /** Para onde o cliente volta depois de pagar. */
    successUrl: string;
}

export interface PaymentLink {
    provider: string;
    url: string;
}

/** Adaptador de pagamento. Stripe hoje; Pix (Mercado Pago, Asaas etc.) entra como outro adaptador. */
export interface PaymentProvider {
    name: string;
    createPaymentLink(req: PaymentRequest): Promise<PaymentLink>;
}
