# Carte du code

Générée automatiquement à chaque commit : ne pas modifier à la main.
Pour lire un bloc : `sed -n 'début,finp' fichier`.

## src/App.jsx (8311 lignes)

Écrans : app, auth, cycle-complete, objectif, objectif-edit, onboarding, payment-success, pricing, programme-generating, splash, welcome
Tables : avatars, exercices, invitations_utilisees, logs_performance, matchs, profiles, programmes, rappels, seances, tests_performance
Fonctions SQL : appliquer_deload, calculer_progression, check_deload_needed

- URL_AU_CHARGEMENT : 12-19
- CLE_INVITATION : 20-20
- lireInvitation : 21-21
- oublierInvitation : 22-36
- getNiveauCycle : 37-44
- generateProgramIA : 45-65
- DAY_OPTIONS : 66-66
- DAY_NAMES : 67-67
- DEFAULT_JOURS : 68-70
- COMPETITIONS : 71-77
- definirSport : 78-82
- motsSport : 83-89
- SAISONS : 90-94
- RYTHME_DEFAUT : 95-97
- frequenceConseillee : 98-104
- joursConseilles : 105-124
- TYPES_SEANCE : 125-130
- typeSeance : 131-132
- duree : 133-134
- dosage : 135-141
- RATIOS_CHARGE : 142-149
- KETTLEBELLS : 150-150
- MEDBALLS : 151-151
- SANS_CHARGE : 152-153
- detecterMateriel : 154-172
- detecterMouvement : 173-197
- securiserExercice : 198-233
- attachJours : 234-241
- DayPicker : 242-272
- RythmeClub : 273-314
- StepTitle : 315-324
- RULER_TICK : 325-325
- RulerPicker : 326-363
- saveCompleteSession : 364-444
- AceAvatar : 445-467
- SPORT_THEMES : 468-479
- accentLisible : 480-485
- getSportTheme : 486-497
- THEMES : 498-539
- applyTheme : 540-544
- fonduBas : 545-550
- hautSur : 551-554
- useStaggerUneFois : 555-560
- PrimaryButton : 561-578
- Input : 579-606
- Card : 607-620
- Badge : 621-638
- ProgressBar : 639-661
- MOCK_PROGRAM : 662-676
- SPORT_EMOJIS : 677-681
- OBJECTIFS_PAR_SPORT : 682-721
- OBJECTIFS : 722-723
- NIVEAUX : 724-725
- JOURS_ESSAI : 726-726
- PLANS : 727-734
- getMuscleIcon : 735-790
- getExerciceColor : 791-801
- MOTIVATION : 802-806
- getRandom : 807-811
- RestTimer : 812-872
- SEG : 873-873
- SOL : 874-876
- ik2 : 877-885
- lerp : 886-886
- lerpCible : 887-890
- resoudre : 891-896
- epauleDe : 897-899
- cibleEntre : 900-905
- calculerPose : 906-923
- DEBOUT : 924-924
- PEND : 925-925
- construireMotif : 926-970
- motifExercice : 971-988
- ExerciseAnimation : 989-1086
- poidsAnormal : 1087-1088
- ChampSerie : 1089-1104
- SeanceScreen : 1105-1713
  - formatElapsed : 1159
  - remplacerCourant : 1196
  - sendCoachMessage : 1238
  - handleSetComplete : 1295
  - validerSerie : 1305
  - handlePause : 1329
- PaymentSuccessScreen : 1714-1777
- ProgrammeGeneratingScreen : 1778-1905
- CycleCompleteScreen : 1906-2009
- WelcomeScreen : 2010-2061
- SplashScreen : 2062-2100
- LEGAL_EMAIL : 2101-2101
- LEGAL_DATE : 2102-2103
- LEGAL_SIRET : 2104-2104
- LEGAL_STATUT : 2105-2105
- LEGAL_MEDIATEUR : 2106-2106
- LEGAL_DOCS : 2107-2155
- LegalScreen : 2156-2185
- CLE_CODE_EMAIL : 2186-2186
- lireCodeEmail : 2187-2192
- garderCodeEmail : 2193-2200
- avecDelai : 2201-2207
- CLE_ONBOARDING_ATTENTE : 2208-2208
- reprendreAttente : 2209-2215
- ConnexionRapide : 2216-2246
- AuthScreen : 2247-2542
- POSTES_PAR_SPORT : 2543-2581
- DOULEURS : 2582-2590
- EQUIPEMENTS : 2591-2597
- MATERIEL_LIEU : 2598-2613
- CHARGES_MAISON : 2614-2616
- MaterielLieu : 2617-2641
- DOULEUR_DU_SPORT : 2642-2649
- OnboardingScreen : 2650-3019
  - getStepContent : 2671
  - goNext : 2683
  - getReactionMessage : 2705
  - terminer : 2732
  - toggleDouleur : 2737
  - canNext : 2752
- MESSAGES_INVITATION : 3020-3025
- PRIX_RATTRAPAGE : 3026-3027
- PricingScreen : 3028-3150
- MatchsScreen : 3151-3295
- DashboardScreen : 3296-3578
- ecartTest : 3579-3583
- minSec : 3584-3584
- valeurTest : 3585-3585
- semainesEntre : 3586-3587
- AvantMaintenant : 3588-3641
- ZONES_CORPS : 3642-3653
- sansAccents : 3654-3656
- zonesDepuisMuscles : 3657-3669
- COULEURS_NIVEAU : 3670-3670
- rgbNiveau : 3671-3679
- ZONES_CARTE : 3680-3684
- chargerImage : 3685-3690
- peindreCorps : 3691-3748
- CorpsIllustre : 3749-3770
- ANCRES_ZONES : 3771-3777
- NIVEAUX_CORPS : 3778-3779
- SEUILS_FORCE : 3780-3785
- SEUILS_VOLUME : 3786-3786
- palier : 3787-3787
- PERIODES_CORPS : 3788-3789
- useSeriesCorps : 3790-3812
- niveauxEntre : 3813-3832
- lireSeries : 3833-3857
- corpsPartage : 3858-3865
- tNiveau : 3866-3867
- CarteDuCorps : 3868-3945
- PARTAGE_DUREE : 3946-3946
- lisse : 3947-3947
- entre : 3948-3949
- dessinerCartePartage : 3950-4072
- PartageProgression : 4073-4152
- HistoriqueScreen : 4153-4422
- callSubscription : 4423-4435
- AVANTAGES_PRO : 4436-4446
- SubscriptionScreen : 4447-4702
- MaSalleScreen : 4703-4735
- ProfilScreen : 4736-5203
  - handleAvatarUpload : 4757
  - openEdit : 4841
  - memes : 4847
  - saveEdit : 4851
- JOUR_MS : 5204-5205
- joueChaqueSemaine : 5206-5206
- CIBLES : 5207-5213
- dateLocale : 5214-5214
- isoDans : 5215-5215
- joursAvant : 5216-5216
- dateLongue : 5217-5219
- phasesObjectif : 5220-5245
- etatPlan : 5246-5259
- datesDeMatch : 5260-5266
- adaptationDuJour : 5267-5280
- cleExercice : 5281-5282
- ressentisParExercice : 5283-5302
- poidsLePlusProche : 5303-5310
- appliquerRessenti : 5311-5326
- exerciceDepuisFiche : 5327-5341
- adapterSeance : 5342-5356
- FORMES : 5357-5364
- adaptationAvecForme : 5365-5371
- seanceCourte : 5372-5379
- Bloom : 5380-5384
- PRISE_ADV : 5385-5385
- COURSE : 5386-5392
- DRIBBLE : 5393-5393
- GARDE : 5394-5394
- DIRECT_A : 5395-5395
- SPORTS_GESTES : 5396-5512
- J : 5513-5513
- NAGE : 5514-5520
- foulee : 5521-5522
- FLECHE : 5523-5523
- GARDE_BASSE : 5524-5757
- poseGeste : 5758-5770
- contour : 5771-5777
- FORMES_CORPS : 5778-5793
- TETE : 5794-5794
- CHEVEUX : 5795-5795
- CHAUSSURE : 5796-5796
- PIED : 5797-5798
- PEAUX : 5799-5799
- GRIS_TISSU : 5800-5800
- TENUES : 5801-5828
- CorpsGeste : 5829-5928
- GesteAnime : 5929-6065
- SPORT_DU_GESTE : 6066-6069
- OBJECTIF_DU_GESTE : 6070-6083
- tuileSport : 6084-6084
- trouverGeste : 6085-6089
- basculerGeste : 6090-6094
- fondGeste : 6095-6097
- gainsChoisis : 6098-6100
- GalerieSports : 6101-6124
- ChoixSport : 6125-6138
- ChoixGeste : 6139-6159
- PartageGestes : 6160-6174
- ApercuGeste : 6175-6201
- GesteCard : 6202-6218
- PLAN_DEBUT : 6219-6221
- ConstructionPlan : 6222-6284
- ChoixCible : 6285-6304
- ChoixJourMatch : 6305-6338
- ChoixDate : 6339-6370
- SemaineFloue : 6371-6395
- ObjectifScreen : 6396-6497
- prochainMatch : 6498-6507
- MissionCard : 6508-6550
- isoDe : 6551-6551
- lireLocal : 6552-6552
- ecrireLocal : 6553-6554
- cleApresCompet : 6555-6557
- derniereCompet : 6558-6567
- choixApresCompet : 6568-6574
- blocCompensation : 6575-6583
- adaptationApresCompet : 6584-6592
- SEMAINE_CHARGEE : 6593-6593
- plusLeger : 6594-6595
- ApresCompetCard : 6596-6624
- MATERIEL_DEPANNAGE : 6625-6635
- MATERIEL_DEPANNAGE_SPORT : 6636-6644
- genererDepannage : 6645-6654
- DepannageChargement : 6655-6708
- DepannageSheet : 6709-6762
- SemaineCard : 6763-6833
- TESTS_CATALOGUE : 6834-6854
- TESTS_PAR_SPORT : 6855-6863
- COLONNES_TEST : 6864-6865
- TESTS_PAR_DISCIPLINE : 6866-6874
- testsDuSport : 6875-6875
- virgule : 6876-6876
- INTERVALLE_TEST : 6877-6879
- comparables : 6880-6885
- useTests : 6886-6897
- TestCard : 6898-6913
- TestScreen : 6914-6990
- dessinerSlide : 6991-7022
- CarrouselScreen : 7023-7093
- BottomNav : 7094-7123
- FormeDuJour : 7124-7153
- Interrupteur : 7154-7165
- progresExercices : 7166-7177
- virguleKg : 7178-7178
- RESULTATS_MISSION : 7179-7184
- BilanMissionScreen : 7185-7270
- appelerFonction : 7271-7279
- activerInvitation : 7280-7295
- lundiCourant : 7296-7301
- BilanSemaineCard : 7302-7346
- questionsAce : 7347-7347
- ACCUEIL_ACE : 7348-7349
- AceScreen : 7350-7456
- RappelsCard : 7457-7491
- JETON_STOP_RAPPELS : 7492-7493
- RappelsStopScreen : 7494-7513
- VoltraApp : 7514-8311
  - changerAbsentes : 7552
  - chargerRessentis : 7557
  - profilDeCharges : 7569
  - remplacerExercice : 7582
  - launchSeance : 7588
  - startGeneration : 7645
  - essayerInvitation : 7655
  - creerOuPayer : 7667
  - estPro : 7674
  - apresConnexion : 7677
  - ouvrirSession : 7707
  - handleLogout : 7993

## src/Auth.jsx (119 lignes)

- Auth : 9-119

## src/InstallPrompt.jsx (92 lignes)

- STYLES : 5-23
- IconePartager : 24-29
- IconeAjouter : 30-38
- InstallPrompt : 39-92

## src/Logo.jsx (14 lignes)

- LogoVoltra : 4-14

## src/MiseAJour.jsx (63 lignes)

- STYLES : 5-20
- MiseAJour : 21-57
- FondBarreEtat : 58-63

## src/analytics.js (72 lignes)

- CLE_CHOIX : 6-8
- trackingAutorise : 9-12
- initAnalytics : 13-35
- suivre : 36-41
- pageVue : 42-45
- identifier : 46-50
- reinitialiser : 51-55
- couperTracking : 56-60
- autoriserTracking : 61-66
- suivreUneFois : 67-72

## src/catalogueEquipements.js (182 lignes)

- fiche : 10-14
- GD : 15-20
- CATALOGUE : 21-130
- STATIONS : 131-142
- normaliser : 143-145
- NOMS : 146-148
- PAR_NOM : 149-149
- PAR_ID : 150-151
- ficheParId : 152-154
- ficheExercice : 155-167
- alternativesDisponibles : 168-172
- machinesParCategorie : 173-182

## src/illustrationsMachines.jsx (530 lignes)

- CADRE : 4-4
- CADRE_FONCE : 5-5
- COUSSIN : 6-6
- BORD : 7-8
- Barre : 9-9
- Coussin : 10-12
- Sol : 13-15
- Pile : 16-23
- Poignee : 24-24
- Disque : 25-31
- DESSINS : 32-484
- DESSIN_PAR_FICHE : 485-515
- aUneIllustration : 516-517
- IllustrationMachine : 518-528
- DESSINS_NOMS : 529-530

## src/logoForme.js (7 lignes)

- FORME_LOGO : 3-3
- VERT_LOGO : 4-4
- FOND_LOGO_HAUT : 5-5
- FOND_LOGO_BAS : 6-7

## src/pwa.js (86 lignes)

- CLE_FERME : 6-6
- CLE_PREMIERE_VISITE : 7-7
- SEPT_JOURS : 8-9
- lire : 10-10
- ecrire : 11-12
- estInstallee : 13-17
- plateforme : 18-34
- changer : 35-38
- usePwa : 39-40
- signalerEcran : 41-44
- fermerInvitation : 45-49
- lancerInstallation : 50-60
- marquerSeanceTerminee : 61-61
- momentBanniere : 62-84
- appliquerMaj : 85-86

## src/supabase.js (7 lignes)


## supabase/functions/bilan-semaine/index.ts (140 lignes)

Tables : bilans_semaine, logs_performance, profiles, programmes, seances
Secrets lus (noms seulement) : ANTHROPIC_API_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- repondre : 13-15
- JOUR_MS : 16-16
- TEXTE_SANS_SEANCE : 17-18
- isoParis : 19-21
- lundis : 22-28
- calculerGains : 29-46
- ecrireConseil : 47-140

## supabase/functions/coach-chat/index.ts (122 lignes)

Tables : profiles
Secrets lus (noms seulement) : ANTHROPIC_API_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- repondre : 13-15
- court : 16-16
- liste : 17-19
- reglesCommunes : 20-29
- promptSeance : 30-54
- promptLibre : 55-122

## supabase/functions/exercise-gif/index.ts (154 lignes)

Tables : exercise_gifs
Secrets lus (noms seulement) : EXERCISEDB_RESOLUTIONS, RAPIDAPI_KEY, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL

- VERSION : 16-18
- RESOLUTIONS : 19-33
- equipementDemande : 34-58
- normaliser : 59-60
- MOTS_VIDES : 61-61
- mots : 62-64
- score : 65-154

## supabase/functions/generate-program/index.ts (1043 lignes)

Tables : profiles, programmes
Secrets lus (noms seulement) : ANTHROPIC_API_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- KETTLEBELLS : 29-29
- MEDBALLS : 30-31
- SANS_CHARGE : 32-33
- detecterMateriel : 34-52
- detecterMouvement : 53-77
- niveauIndex : 78-82
- premiersReps : 83-87
- chargeMax : 88-105
- arrondirMateriel : 106-116
- securiserExercice : 117-130
- SYSTEM_PROMPT : 131-135
- MACHINES_SALLE : 136-145
- CROSS_SALLE : 146-148
- MACHINES_SECOURS : 149-157
- garantirMachines : 158-178
- CHANGER_EXO_SEC : 179-179
- EXPLOSIF : 180-180
- tempsEffort : 181-192
- tempsExercice : 193-196
- dureeSeance : 197-203
- tenirEnDuree : 204-229
- aMal : 230-231
- avecDuree : 232-233
- ajusterDurees : 234-236
- limiterProgression : 237-258
- FACTEURS_SEMAINE : 259-261
- BLOCS_CARDIO : 262-262
- DUREE_CARDIO : 263-263
- expandWeeks : 264-317
- securiserProgramme : 318-338
- NOMS_JOURS : 339-339
- LUNDI_DABORD : 340-351
- MIX_DEFAUT : 352-354
- mixSaison : 355-370
- planifierSemaine : 371-424
- TYPES_VALIDES : 425-426
- estCardio : 427-427
- imposerPlan : 428-552
- REGLES_COACH : 553-586
- MATERIEL_LOURD : 587-619
- vocabulaire : 620-669
- gestesValides : 670-673
- consigneGestes : 674-684
- buildPrompt : 685-884
- consigneSeance : 885-897
- demanderSeance : 898-1043

## supabase/functions/invitation/index.ts (43 lignes)

Fonctions SQL : utiliser_invitation
Secrets lus (noms seulement) : SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL

- json : 10-43

## supabase/functions/rappels/index.ts (261 lignes)

Tables : profiles, programmes, rappels, seances
Secrets lus (noms seulement) : RAPPELS_SECRET, RESEND_API_KEY, STRIPE_SECRET_KEY, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL

- repondre : 13-15
- JOUR_MS : 16-16
- JOURS_AVANT_RELANCE : 17-17
- JOURS_ENTRE_RELANCES : 18-18
- MAX_RELANCES : 19-19
- SITE : 20-21
- echapper : 22-23
- signer : 24-29
- egal : 30-36
- maintenantParis : 37-44
- paiementsAbandonnes : 45-66
- contenuEssai : 67-100
- contenuEmail : 101-261

## supabase/functions/stripe-checkout/index.ts (130 lignes)

Secrets lus (noms seulement) : STRIPE_SECRET_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- json : 10-23
- JOURS_ESSAI : 24-27
- COUPON_RATTRAPAGE : 28-29
- lireStripe : 30-37
- aDejaEteAbonne : 38-130

## supabase/functions/stripe-portal/index.ts (187 lignes)

Secrets lus (noms seulement) : RESEND_API_KEY, STRIPE_SECRET_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- json : 10-12
- stripe : 13-27
- findSubscription : 28-38
- RETRACTATION_SECONDES : 39-41
- paiementsRemboursables : 42-46
- totalEuros : 47-49
- euros : 50-52
- envoyerAccuseRetractation : 53-187

## supabase/functions/stripe-webhook/index.ts (160 lignes)

Tables : profiles
Secrets lus (noms seulement) : RESEND_API_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL

- verifyStripeSignature : 10-38
- envoyerRappelEssai : 39-160
