# Paiement

## Offres
- **Offre depuis le 17 décembre 2026 (choix de Waner)** : on paie dès le premier jour, page d'abonnement bloquante à la fin du questionnaire. Essai de 3 jours sur l'annuel seulement, une fois par adresse e-mail (`JOURS_ESSAI` dans `src/App.jsx` et `stripe-checkout`). Garantie 14 jours conservée, c'est la rétractation déjà en place.
- Mensuel : 9,99 €/mois, sans essai. Les abonnés d'avant gardent leur prix (14,99 € et 74,99 €).
- Annuel : 59,99 €/an, sélectionné par défaut (5 €/mois, badge -50 % par rapport à 12 mois payés au mois).
- Offre de rattrapage : en fermant la page d'abonnement, ou au retour de Stripe sans payer (`?annule=1`), 1re année à 39,99 €, essai compris. Seulement pour qui n'a jamais été abonné. Pas de faux compte à rebours.
- Coach sans plafond de messages pour l'instant.

## Stripe (compte `acct_1TgqdU8P7FaKivct`)
- Prix réels (créés le 18/12/2026) : mensuel 9,99 € `price_1UnxBd8P7FaKivctY2dLJIJo`, annuel 59,99 € `price_1UnxBe8P7FaKivct6NA6HxX3`. Anciens prix, gardés pour les abonnés déjà inscrits : mensuel `price_1UY4vx8P7FaKivctS2lES6I0`, annuel `price_1UY4vE8P7FaKivcttzImHDEx`.
- Prix de test : mensuel `price_1Tkhvu8P7FaKivct2II0H82c`, annuel `price_1UY4c18P7FaKivctBlZDe1eL`.
- Coupons : `RATTRAPAGE20` (-20 €, 1 mois, pour tomber sur le premier vrai paiement et pas sur la facture à 0 €), `WELCOME25_ESSAI` (ancienne offre), `RETENTION30`, `RETENTION30_YEAR`.
- Webhook `we_1UXJEO8P7FaKivctWllgO6zr` « Voltra production », 5 événements dont `customer.subscription.trial_will_end`.

## Comportement
- `stripe-checkout` prend le compte et l'e-mail dans le jeton de connexion, jamais dans ce qu'envoie le navigateur.
- La page Stripe est habillée depuis `stripe-checkout` (fond sombre, bouton vert, icône, phrase « rien n'est prélevé aujourd'hui »), choix A de Waner le 24 novembre 2026. Si Stripe refuse cet habillage, la session est recréée sans lui.
- `action: "eligibilite"` répond `essaiAnnuel` ; `essai` reste faux pour les anciennes versions de l'app en cache, qui annonceraient 7 jours.
- Avec 3 jours d'essai, Stripe envoie `trial_will_end` dès l'inscription : l'e-mail de rappel part donc ce jour-là, avec la date et le montant lus chez Stripe.
- Page d'abonnement : le plan avec sa date, 3 bénéfices, 2 offres, un bouton. Le montant et la date du premier paiement sont écrits sous le bouton.
- `checkout.session.completed` passe `profiles.is_pro` à vrai, `customer.subscription.deleted` à faux. Répond 500 en cas d'échec pour que Stripe réessaie.
- **Une résiliation arrive de Stripe avec `cancel_at`, et `cancel_at_period_end` reste faux** : tester les deux champs (`stripe-portal`). Réactiver : vider `cancel_at`.
- Pas de rappel de fin d'essai si l'abonnement est déjà résilié (`stripe-webhook`).
- Pendant l'essai, la résiliation saute l'offre de rétention.
- Rétractation (`stripe-portal`, action `retract`), 14 jours après `sub.created` : rembourse d'abord les paiements, puis supprime l'abonnement et envoie l'accusé par e-mail. Le bouton s'appelle « Renoncer au contrat ici », à la demande de la loi (art. D221-5 du Code de la consommation). Choix de Waner : discret, un lien en bas de « Gérer mon offre », sans argument pour partir. Il doit rester disponible pendant les 14 jours.
- « Mon abonnement » (choix de Waner) : uniquement la valeur de Pro. `AVANTAGES_PRO` ne cite que ce qui est en ligne : ne pas pousser ce texte avant les fonctions Supabase. Prix, dates, résiliation et rétractation sont sur « Gérer mon offre », à un clic. Le bouton et sa légende doivent garder les mots « résilier » et « renoncer au contrat » (art. D215-1 : accès direct et sans ambiguïté). Le rappel par e-mail donne le montant avant le premier paiement.

## Vérifié en réel (4 novembre 2026)
Essai, activation du Pro, prochaine facture à 56,24 €, résiliation.
Le 6 novembre 2026, compte d'essai : rétractation, abonnement arrêté, `is_pro` à faux, aucun prélèvement.
Pas testé en réel, choix de Waner : remboursement d'une rétractation, paiement direct d'un ancien abonné (testé avec Stripe simulé).

## Limites connues
- Une nouvelle adresse e-mail donne droit à un nouvel essai, alias Gmail `+` compris (pratique pour tester).
