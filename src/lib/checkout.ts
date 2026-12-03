// Configurazione pagamenti Academy (Stripe Payment Links, prezzo pieno di lancio).
// I link portano al checkout Stripe; l'aggancio all'account avviene passando
// client_reference_id (id utente Supabase) + email, che il webhook usa per attivare.

export const CHECKOUT = {
  // Mensile: base 12,99 €/mese con PROMO "primi 2 mesi a 6 €" (codice INIZIA6, coupon -6,99 € per 2 mesi,
  // scade il 28 feb 2027). Il codice è precompilato nell'URL, lo sconto si applica da solo.
  // Dopo il 28 feb il coupon scade e i nuovi pagano 12,99 € (poi conviene togliere ?prefilled_promo_code
  // e rimettere il link liscio: https://buy.stripe.com/6oU14ofe49mo2uq20C2B200 ).
  mensile: "https://buy.stripe.com/bJe3cw3vmbuw8SO0Wy2B206?prefilled_promo_code=INIZIA6",
  annuale: "https://buy.stripe.com/dRmeVe8PGbuw5GC20C28201",
  // "Percorso Elite": abbonamento annuale €135 che sblocca il Corso per la stagione
  // E regala 4 ore di coaching 1:1 (il Worker le carica da solo all'acquisto).
  // Dev'essere un link ABBONAMENTO (come l'annuale), non un pagamento una-tantum.
  bundle: "https://buy.stripe.com/5kQeVefe42Y04Cy7kW2B205",
};

export const PRICING = {
  // Promo lancio: primi 2 mesi a 6 €, poi 12,99 €/mese (fino al 28 feb 2027).
  mensile: { price: "€6", period: "/mese", hint: "i primi 2 mesi, poi €12,99 · disdici quando vuoi", badge: "Primi 2 mesi" },
  annuale: { price: "€99", period: "", hint: "per tutta la stagione EA FC 27" },
  bundle: { price: "€135", priceFull: "€181", period: "", hint: "Corso per tutta la stagione + 4 ore 1:1 con Fabio" },
};

// Aggiunge id utente + email al link Stripe, così il webhook collega l'acquisto all'account.
export function checkoutUrl(base: string, user?: { id?: string; email?: string | null } | null): string {
  if (!base) return "";
  try {
    const u = new URL(base);
    if (user?.id) u.searchParams.set("client_reference_id", user.id);
    if (user?.email) u.searchParams.set("prefilled_email", user.email);
    return u.toString();
  } catch {
    return base;
  }
}
