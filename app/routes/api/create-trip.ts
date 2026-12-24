import {type ActionFunctionArgs, data} from "react-router";
import {appwriteConfig, database} from "~/appwrite/client";
import {ID} from "appwrite";
import {isModuleEnabled} from "~/config/modules";
import {generateItinerary, profileFromForm} from "~/modules/roteiros";
import {paymentProvider, planningFeeCents} from "~/core/payments";

export const action = async ({ request }: ActionFunctionArgs) => {
    if (!isModuleEnabled("roteiros")) {
        return data({ error: "Módulo de roteiros desligado" }, { status: 404 });
    }

    const body = await request.json();
    const { userId } = body;
    const profile = profileFromForm(body);

    try {
        const trip = await generateItinerary(profile);
        const imageUrls = await searchImages(`${profile.country} ${profile.interests.join(" ")} ${profile.travelStyle}`);

        const result = await database.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.tripCollectionId,
            ID.unique(),
            {
                tripDetails: JSON.stringify(trip),
                createdAt: new Date().toISOString(),
                imageUrls,
                userId,
            }
        );

        // No MVP o cliente paga pelo planejamento, não pela viagem.
        const payment = await paymentProvider().createPaymentLink({
            title: `Planejamento: ${trip.name}`,
            description: trip.description,
            amountCents: planningFeeCents(),
            images: imageUrls,
            tripId: result.$id,
            successUrl: `${process.env.VITE_BASE_URL}/travel/${result.$id}/success`,
        });

        await database.updateDocument(
            appwriteConfig.databaseId,
            appwriteConfig.tripCollectionId,
            result.$id,
            { payment_link: payment.url }
        );

        return data({ id: result.$id });
    } catch (e) {
        console.error("Erro ao gerar o roteiro: ", e);
        return data({ error: "Não foi possível gerar o roteiro" }, { status: 500 });
    }
};

async function searchImages(query: string): Promise<string[]> {
    const key = process.env.UNSPLASH_ACCESS_KEY;
    if (!key) return [];
    try {
        const url = new URL("https://api.unsplash.com/search/photos");
        url.searchParams.set("query", query);
        url.searchParams.set("client_id", key);
        const res = await fetch(url);
        const json = await res.json();
        return (json.results ?? []).slice(0, 3).map((r: any) => r.urls?.regular).filter(Boolean);
    } catch (e) {
        console.error("Erro ao buscar imagens: ", e);
        return [];
    }
}
