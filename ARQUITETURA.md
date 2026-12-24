# Arquitetura modular

Plano completo: https://claude.ai/artifact/6kch9rkTm7j8TdmFpRAGhV

```
app/
  core/                 núcleo, sempre ligado
    contracts.ts        contrato TravelModule: getOffers(perfil) -> Offer[]
    money.ts            reais (formatação e leitura de valores)
    payments/           PaymentProvider + adaptadores (stripe; Pix a seguir)
    registry.server.ts  junta as ofertas dos módulos ligados
  config/modules.ts     chaves de cada módulo
  modules/
    roteiros/           Fase 0: gera o roteiro com IA (adapters/gemini.ts)
    afiliados/          Fase 0: hotel, passeio, seguro por link de afiliado
    milhas/             Fase 1 e 3: desligado
    passagens/          Fase 2: desligado
```

Regras: um módulo nunca importa outro, só o núcleo; cada fornecedor fica num adaptador; chaves de API só no servidor.

## Variáveis de ambiente novas

| Variável | Para quê | Padrão |
| --- | --- | --- |
| `MODULE_ROTEIROS`, `MODULE_AFILIADOS`, `MODULE_MILHAS`, `MODULE_PASSAGENS` | Ligar ou desligar módulos | roteiros e afiliados ligados |
| `PLANNING_FEE_CENTS` | Valor do planejamento, em centavos | `45000` (R$ 450,00) |
| `PAYMENT_PROVIDER` | Adaptador de pagamento | `stripe` |
| `GEMINI_MODEL` | Modelo usado pelo adaptador Gemini | `gemini-2.0-flash` |
| `AFFILIATE_BOOKING_AID` | Código de afiliado Booking.com | vazio |
| `AFFILIATE_GETYOURGUIDE_PARTNER_ID` | Código de parceiro GetYourGuide | vazio |
| `AFFILIATE_INSURANCE_URL_TEMPLATE` | Link da seguradora, com `{destino}` e `{dias}` | vazio (sem oferta de seguro) |

Testes: `npm test`.
