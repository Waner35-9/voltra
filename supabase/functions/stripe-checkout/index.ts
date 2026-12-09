import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, apikey",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const TEST: Record<string, string> = {
  monthly: "price_1Tkhvu8P7FaKivct2II0H82c",
  annual: "price_1UY4c18P7FaKivctBlZDe1eL",
};

const LIVE: Record<string, string> = {
  monthly: "price_1UY4vx8P7FaKivctS2lES6I0",
  annual: "price_1UY4vE8P7FaKivcttzImHDEx",
};

// Plus d'essai avec carte depuis le 8 décembre 2026 : la 1re séance est offerte dans l'app, sans carte,
// puis on paie dès la souscription. Les essais déjà en cours continuent normalement chez Stripe.

// Réduction de bienvenue : annuel uniquement, sur la 1re facture (la 1re année).
const COUPONS: Record<string, string> = {
  annual: "WELCOME25_ESSAI",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    // Le compte vient du jeton de connexion, jamais de ce que le navigateur envoie
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } }
    );
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user?.email) return json({ error: "Non autorisé" }, 401);

    const { action, plan, success_url, cancel_url } = await req.json();

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY")!;
    const isLive = stripeKey.startsWith("sk_live") || stripeKey.startsWith("rk_live");
    const PRICE_IDS = isLive ? LIVE : TEST;

    const priceId = PRICE_IDS[plan];
    if (action !== "eligibilite" && (!priceId || priceId.includes("COLLE_ICI"))) throw new Error(`Plan invalide: ${plan}`);

    // Les anciennes versions de l'app demandent encore l'éligibilité : toujours « pas d'essai »
    if (action === "eligibilite") return json({ essai: false });

    const params = new URLSearchParams();
    params.append("mode", "subscription");
    params.append("payment_method_types[]", "card");
    params.append("line_items[0][price]", priceId);
    params.append("line_items[0][quantity]", "1");
    params.append("success_url", `${success_url}?paid=true&plan=${plan}&essai=0&session_id={CHECKOUT_SESSION_ID}`);
    params.append("cancel_url", cancel_url);
    params.append("locale", "fr");
    params.append("customer_email", user.email);
    params.append("client_reference_id", user.id);
    params.append("metadata[user_id]", user.id);
    params.append("metadata[plan]", plan);
    params.append("subscription_data[metadata][user_id]", user.id);
    params.append("subscription_data[metadata][plan]", plan);
    if (COUPONS[plan]) params.append("discounts[0][coupon]", COUPONS[plan]);

    // Page Stripe aux couleurs de l'app (fond sombre, bouton vert) et phrase rassurante sous le bouton.
    // Si Stripe refuse cet habillage, on ouvre la page normale : le paiement ne doit jamais être bloqué par le décor.
    const habillage = new URLSearchParams();
    habillage.append("branding_settings[display_name]", "Voltra");
    habillage.append("branding_settings[background_color]", "#0E0F0C");
    habillage.append("branding_settings[button_color]", "#9BE84F");
    habillage.append("branding_settings[border_style]", "pill");
    habillage.append("branding_settings[font_family]", "inter");
    habillage.append("branding_settings[icon][type]", "url");
    habillage.append("branding_settings[icon][url]", "https://www.voltra-app.fr/icons/icon-512.png");
    habillage.append("custom_text[submit][message]",
      "Sans engagement : tu peux résilier en 2 clics depuis ton profil. Satisfait ou remboursé pendant 14 jours, sans justification.");

    const creerSession = (corps: string) => fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: corps,
    });

    let res = await creerSession(`${params.toString()}&${habillage.toString()}`);
    let data = await res.json();
    if (!res.ok) {
      console.error("Habillage refusé, page normale :", data.error?.message);
      res = await creerSession(params.toString());
      data = await res.json();
    }
    if (!res.ok) throw new Error(data.error?.message || "Erreur Stripe");

    return json({ url: data.url, session_id: data.id });
  } catch (err: any) {
    console.error("Erreur:", err.message);
    return json({ error: err.message }, 400);
  }
});
