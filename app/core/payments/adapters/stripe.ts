import Stripe from "stripe";
import type { PaymentProvider } from "../types";

export const stripeAdapter = (secretKey = process.env.STRIPE_SECRET_KEY): PaymentProvider => ({
    name: "stripe",
    async createPaymentLink(req) {
        if (!secretKey) throw new Error("STRIPE_SECRET_KEY não configurada");
        const stripe = new Stripe(secretKey, { apiVersion: "2025-03-31.basil" });

        const product = await stripe.products.create({
            name: req.title,
            description: req.description || undefined,
            images: req.images?.slice(0, 8),
        });
        const price = await stripe.prices.create({
            product: product.id,
            unit_amount: req.amountCents,
            currency: "brl",
        });
        const link = await stripe.paymentLinks.create({
            line_items: [{ price: price.id, quantity: 1 }],
            metadata: { tripId: req.tripId },
            after_completion: { type: "redirect", redirect: { url: req.successUrl } },
        });

        return { provider: "stripe", url: link.url };
    },
});
