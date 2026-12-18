# Carte du code

Générée automatiquement à chaque commit : ne pas modifier à la main.
Pour lire un bloc : `sed -n 'début,finp' fichier`.

## src/App.jsx (8320 lignes)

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
- PricingScreen : 3028-3159
- MatchsScreen : 3160-3304
- DashboardScreen : 3305-3587
- ecartTest : 3588-3592
- minSec : 3593-3593
- valeurTest : 3594-3594
- semainesEntre : 3595-3596
- AvantMaintenant : 3597-3650
- ZONES_CORPS : 3651-3662
- sansAccents : 3663-3665
- zonesDepuisMuscles : 3666-3678
- COULEURS_NIVEAU : 3679-3679
- rgbNiveau : 3680-3688
- ZONES_CARTE : 3689-3693
- chargerImage : 3694-3699
- peindreCorps : 3700-3757
- CorpsIllustre : 3758-3779
- ANCRES_ZONES : 3780-3786
- NIVEAUX_CORPS : 3787-3788
- SEUILS_FORCE : 3789-3794
- SEUILS_VOLUME : 3795-3795
- palier : 3796-3796
- PERIODES_CORPS : 3797-3798
- useSeriesCorps : 3799-3821
- niveauxEntre : 3822-3841
- lireSeries : 3842-3866
- corpsPartage : 3867-3874
- tNiveau : 3875-3876
- CarteDuCorps : 3877-3954
- PARTAGE_DUREE : 3955-3955
- lisse : 3956-3956
- entre : 3957-3958
- dessinerCartePartage : 3959-4081
- PartageProgression : 4082-4161
- HistoriqueScreen : 4162-4431
- callSubscription : 4432-4444
- AVANTAGES_PRO : 4445-4455
- SubscriptionScreen : 4456-4711
- MaSalleScreen : 4712-4744
- ProfilScreen : 4745-5212
  - handleAvatarUpload : 4766
  - openEdit : 4850
  - memes : 4856
  - saveEdit : 4860
- JOUR_MS : 5213-5214
- joueChaqueSemaine : 5215-5215
- CIBLES : 5216-5222
- dateLocale : 5223-5223
- isoDans : 5224-5224
- joursAvant : 5225-5225
- dateLongue : 5226-5228
- phasesObjectif : 5229-5254
- etatPlan : 5255-5268
- datesDeMatch : 5269-5275
- adaptationDuJour : 5276-5289
- cleExercice : 5290-5291
- ressentisParExercice : 5292-5311
- poidsLePlusProche : 5312-5319
- appliquerRessenti : 5320-5335
- exerciceDepuisFiche : 5336-5350
- adapterSeance : 5351-5365
- FORMES : 5366-5373
- adaptationAvecForme : 5374-5380
- seanceCourte : 5381-5388
- Bloom : 5389-5393
- PRISE_ADV : 5394-5394
- COURSE : 5395-5401
- DRIBBLE : 5402-5402
- GARDE : 5403-5403
- DIRECT_A : 5404-5404
- SPORTS_GESTES : 5405-5521
- J : 5522-5522
- NAGE : 5523-5529
- foulee : 5530-5531
- FLECHE : 5532-5532
- GARDE_BASSE : 5533-5766
- poseGeste : 5767-5779
- contour : 5780-5786
- FORMES_CORPS : 5787-5802
- TETE : 5803-5803
- CHEVEUX : 5804-5804
- CHAUSSURE : 5805-5805
- PIED : 5806-5807
- PEAUX : 5808-5808
- GRIS_TISSU : 5809-5809
- TENUES : 5810-5837
- CorpsGeste : 5838-5937
- GesteAnime : 5938-6074
- SPORT_DU_GESTE : 6075-6078
- OBJECTIF_DU_GESTE : 6079-6092
- tuileSport : 6093-6093
- trouverGeste : 6094-6098
- basculerGeste : 6099-6103
- fondGeste : 6104-6106
- gainsChoisis : 6107-6109
- GalerieSports : 6110-6133
- ChoixSport : 6134-6147
- ChoixGeste : 6148-6168
- PartageGestes : 6169-6183
- ApercuGeste : 6184-6210
- GesteCard : 6211-6227
- PLAN_DEBUT : 6228-6230
- ConstructionPlan : 6231-6293
- ChoixCible : 6294-6313
- ChoixJourMatch : 6314-6347
- ChoixDate : 6348-6379
- SemaineFloue : 6380-6404
- ObjectifScreen : 6405-6506
- prochainMatch : 6507-6516
- MissionCard : 6517-6559
- isoDe : 6560-6560
- lireLocal : 6561-6561
- ecrireLocal : 6562-6563
- cleApresCompet : 6564-6566
- derniereCompet : 6567-6576
- choixApresCompet : 6577-6583
- blocCompensation : 6584-6592
- adaptationApresCompet : 6593-6601
- SEMAINE_CHARGEE : 6602-6602
- plusLeger : 6603-6604
- ApresCompetCard : 6605-6633
- MATERIEL_DEPANNAGE : 6634-6644
- MATERIEL_DEPANNAGE_SPORT : 6645-6653
- genererDepannage : 6654-6663
- DepannageChargement : 6664-6717
- DepannageSheet : 6718-6771
- SemaineCard : 6772-6842
- TESTS_CATALOGUE : 6843-6863
- TESTS_PAR_SPORT : 6864-6872
- COLONNES_TEST : 6873-6874
- TESTS_PAR_DISCIPLINE : 6875-6883
- testsDuSport : 6884-6884
- virgule : 6885-6885
- INTERVALLE_TEST : 6886-6888
- comparables : 6889-6894
- useTests : 6895-6906
- TestCard : 6907-6922
- TestScreen : 6923-6999
- dessinerSlide : 7000-7031
- CarrouselScreen : 7032-7102
- BottomNav : 7103-7132
- FormeDuJour : 7133-7162
- Interrupteur : 7163-7174
- progresExercices : 7175-7186
- virguleKg : 7187-7187
- RESULTATS_MISSION : 7188-7193
- BilanMissionScreen : 7194-7279
- appelerFonction : 7280-7288
- activerInvitation : 7289-7304
- lundiCourant : 7305-7310
- BilanSemaineCard : 7311-7355
- questionsAce : 7356-7356
- ACCUEIL_ACE : 7357-7358
- AceScreen : 7359-7465
- RappelsCard : 7466-7500
- JETON_STOP_RAPPELS : 7501-7502
- RappelsStopScreen : 7503-7522
- VoltraApp : 7523-8320
  - changerAbsentes : 7561
  - chargerRessentis : 7566
  - profilDeCharges : 7578
  - remplacerExercice : 7591
  - launchSeance : 7597
  - startGeneration : 7654
  - essayerInvitation : 7664
  - creerOuPayer : 7676
  - estPro : 7683
  - apresConnexion : 7686
  - ouvrirSession : 7716
  - handleLogout : 8002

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
