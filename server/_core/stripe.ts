import Stripe from "stripe";

const apiKey = process.env.STRIPE_SECRET_KEY;
if (!apiKey) {
  throw new Error("STRIPE_SECRET_KEY is not configured");
}

export const stripe = new Stripe(apiKey);

/**
 * Consultation pricing: $50 for 30 minutes
 */
export const CONSULTATION_PRICE_CENTS = 5000; // $50.00
export const CONSULTATION_DURATION_MINUTES = 30;

/**
 * Service types available for consultations
 */
export const CONSULTATION_SERVICES = [
  { id: "migratorio-uscis", name: "Migratorio USCIS" },
  { id: "extranjeria-españa", name: "Extranjería España" },
  { id: "consulado-cubano", name: "Consulado Cubano" },
  { id: "taxes", name: "Taxes" },
  { id: "mociones-pro-se", name: "Mociones Pro Se" },
  { id: "sobre-mi", name: "Sobre mi" },
] as const;
