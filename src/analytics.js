// Statistiques de parcours (PostHog, serveurs en Europe).
// Tout passe par ce fichier : si PostHog n'est pas lancé (pas de clé, refus), chaque fonction ne fait rien.
// Jamais de données de santé ici (poids, âge, taille, douleurs, blessures), jamais d'enregistrement de session.
import posthog from "posthog-js";

const CLE_CHOIX = "voltra_analytics"; // "refuse" = l'utilisateur a refusé le suivi (futur bandeau RGPD)
let pret = false;

export const trackingAutorise = () => {
  try { return localStorage.getItem(CLE_CHOIX) !== "refuse"; } catch { return true; }
};

export function initAnalytics() {
  if (pret) return;
  const cle = import.meta.env.VITE_POSTHOG_KEY;
  if (!cle) {
    if (!import.meta.env.DEV) console.warn("PostHog : VITE_POSTHOG_KEY absente, statistiques désactivées.");
    return;
  }
  try {
    posthog.init(cle, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || "https://eu.i.posthog.com",
      autocapture: true,
      capture_pageview: true,
      capture_pageleave: true,
      disable_session_recording: true,
      persistence: "localStorage+cookie",
      opt_out_capturing_by_default: !trackingAutorise(),
    });
    pret = true;
  } catch (e) {
    console.warn("PostHog : lancement impossible.", e);
  }
}

export function suivre(event, props = {}) {
  if (!pret) return;
  try { posthog.capture(event, props); } catch {}
}

// L'app n'a pas d'adresses par écran : on envoie une « page vue » à chaque changement d'écran
export function pageVue(ecran) {
  suivre("$pageview", { ecran });
}

export function identifier(userId, props = {}) {
  if (!pret || !userId) return;
  try { posthog.identify(userId, props); } catch {}
}

export function reinitialiser() {
  if (!pret) return;
  try { posthog.reset(); } catch {}
}

export function couperTracking() {
  try { localStorage.setItem(CLE_CHOIX, "refuse"); } catch {}
  if (pret) try { posthog.opt_out_capturing(); } catch {}
}

export function autoriserTracking() {
  try { localStorage.setItem(CLE_CHOIX, "accepte"); } catch {}
  if (pret) try { posthog.opt_in_capturing(); } catch {}
}

// Un événement compté une seule fois par clé (ex. une session Stripe), même après rechargement
export function suivreUneFois(cle, event, props = {}) {
  const k = `voltra_evt_${cle}`;
  try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch {}
  suivre(event, props);
}
