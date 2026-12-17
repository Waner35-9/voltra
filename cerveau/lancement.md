# Reste à faire

## Waner : obligatoire avant de vendre
- [ ] Statut et SIRET, à reporter dans `LEGAL_STATUT` et `LEGAL_SIRET` (`src/App.jsx`). Mention « TVA non applicable, art. 293 B du CGI » sur les factures si elle s'applique.
- [ ] Médiateur de la consommation, à reporter dans `LEGAL_MEDIATEUR`.
- [ ] Adresse postale complète dans les CGU et les mentions légales (aujourd'hui seulement « Rennes »).

## Waner : fin de la mise en ligne des fonctions de rétention
- [ ] Tester le bilan de la semaine à partir du lundi suivant une séance.

## Waner : nouvelle offre (avant de pousser l'app)
- [ ] Créer dans Stripe les prix 9,99 €/mois et 59,99 €/an et le coupon `RATTRAPAGE20`, puis coller `stripe-checkout`, `stripe-webhook` et `rappels` dans Supabase.
- [ ] Activer la connexion Google (et Apple si compte développeur) dans Supabase.

## Waner : avant d'envoyer le lien d'invitation
- [ ] Le tester avec un nouveau compte en navigation privée : jamais testé en réel, ni le passage en Pro ni la fin de l'accès.

## Waner : avant le lancement
- [ ] Supprimer `paxeh15844@emailkeep.com` une fois sa coupure vérifiée (après le 11 novembre 2026).
- [ ] Supprimer les fonctions `exercise-gif`, `quick-processor`, `smart-processor`, `validate-session` dans Supabase. L'app ne les appelle plus, et `exercise-gif` est ouverte à tous.
- [ ] Tester l'e-mail de rappel avec un autre compte d'essai (il part dès l'inscription), puis résilier avant le jour 3.

## Après le lancement
- Corriger l'emoji de la dernière séance (voir base de données).
- Protection contre les mots de passe piratés dans Supabase.
