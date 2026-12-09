# Carte du code

Générée automatiquement à chaque commit : ne pas modifier à la main.
Pour lire un bloc : `sed -n 'début,finp' fichier`.

## src/App.jsx (7547 lignes)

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
- SPORTS : 677-685
- SPORT_EMOJIS : 686-690
- OBJECTIFS_PAR_SPORT : 691-730
- OBJECTIFS : 731-731
- NIVEAUX : 732-732
- PLANS : 733-740
- getMuscleIcon : 741-796
- getExerciceColor : 797-807
- MOTIVATION : 808-812
- getRandom : 813-817
- RestTimer : 818-878
- SEG : 879-879
- SOL : 880-882
- ik2 : 883-891
- lerp : 892-892
- lerpCible : 893-896
- resoudre : 897-902
- epauleDe : 903-905
- cibleEntre : 906-911
- calculerPose : 912-929
- DEBOUT : 930-930
- PEND : 931-931
- construireMotif : 932-976
- motifExercice : 977-994
- ExerciseAnimation : 995-1089
- poidsAnormal : 1090-1091
- ChampSerie : 1092-1107
- SeanceScreen : 1108-1716
  - formatElapsed : 1162
  - remplacerCourant : 1199
  - sendCoachMessage : 1241
  - handleSetComplete : 1298
  - validerSerie : 1308
  - handlePause : 1332
- PaymentSuccessScreen : 1717-1780
- ProgrammeGeneratingScreen : 1781-1908
- CycleCompleteScreen : 1909-2012
- WelcomeScreen : 2013-2104
- SplashScreen : 2105-2143
- LEGAL_EMAIL : 2144-2144
- LEGAL_DATE : 2145-2146
- LEGAL_SIRET : 2147-2147
- LEGAL_STATUT : 2148-2148
- LEGAL_MEDIATEUR : 2149-2149
- LEGAL_DOCS : 2150-2198
- LegalScreen : 2199-2228
- CLE_CODE_EMAIL : 2229-2229
- lireCodeEmail : 2230-2235
- garderCodeEmail : 2236-2243
- avecDelai : 2244-2249
- AuthScreen : 2250-2544
- POSTES_PAR_SPORT : 2545-2583
- DOULEURS : 2584-2592
- EQUIPEMENTS : 2593-2599
- MATERIEL_LIEU : 2600-2615
- CHARGES_MAISON : 2616-2618
- MaterielLieu : 2619-2642
- TOTAL_STEPS : 2643-2644
- OnboardingScreen : 2645-3240
  - getStepContent : 2666
  - goNext : 2678
  - getReactionMessage : 2700
  - handleFinish : 2743
  - retryGeneration : 2754
  - skipGeneration : 2759
  - toggleDouleur : 2765
  - canNext : 2780
- MESSAGES_INVITATION : 3241-3245
- PricingScreen : 3246-3380
- MatchsScreen : 3381-3525
- DashboardScreen : 3526-3806
- ecartTest : 3807-3811
- minSec : 3812-3812
- valeurTest : 3813-3813
- semainesEntre : 3814-3815
- AvantMaintenant : 3816-3869
- ZONES_CORPS : 3870-3881
- sansAccents : 3882-3884
- zonesDepuisMuscles : 3885-3897
- COULEURS_NIVEAU : 3898-3898
- rgbNiveau : 3899-3907
- ZONES_CARTE : 3908-3912
- chargerImage : 3913-3918
- peindreCorps : 3919-3976
- CorpsIllustre : 3977-3998
- ANCRES_ZONES : 3999-4005
- NIVEAUX_CORPS : 4006-4007
- SEUILS_FORCE : 4008-4013
- SEUILS_VOLUME : 4014-4014
- palier : 4015-4015
- PERIODES_CORPS : 4016-4017
- useSeriesCorps : 4018-4040
- niveauxEntre : 4041-4060
- lireSeries : 4061-4085
- corpsPartage : 4086-4093
- tNiveau : 4094-4095
- CarteDuCorps : 4096-4173
- PARTAGE_DUREE : 4174-4174
- lisse : 4175-4175
- entre : 4176-4177
- dessinerCartePartage : 4178-4300
- PartageProgression : 4301-4380
- HistoriqueScreen : 4381-4650
- callSubscription : 4651-4663
- AVANTAGES_PRO : 4664-4674
- SubscriptionScreen : 4675-4930
- MaSalleScreen : 4931-4963
- ProfilScreen : 4964-5422
  - handleAvatarUpload : 4985
  - openEdit : 5069
  - memes : 5075
  - saveEdit : 5079
- JOUR_MS : 5423-5423
- CIBLES : 5424-5429
- dateLocale : 5430-5430
- isoDans : 5431-5431
- joursAvant : 5432-5432
- dateLongue : 5433-5435
- phasesObjectif : 5436-5452
- etatPlan : 5453-5466
- datesDeMatch : 5467-5473
- adaptationDuJour : 5474-5487
- cleExercice : 5488-5489
- ressentisParExercice : 5490-5509
- poidsLePlusProche : 5510-5517
- appliquerRessenti : 5518-5533
- exerciceDepuisFiche : 5534-5548
- adapterSeance : 5549-5563
- FORMES : 5564-5571
- adaptationAvecForme : 5572-5578
- seanceCourte : 5579-5586
- Bloom : 5587-5590
- PLAN_DEBUT : 5591-5593
- ConstructionPlan : 5594-5656
- ObjectifScreen : 5657-5783
- MissionCard : 5784-5825
- isoDe : 5826-5826
- lireLocal : 5827-5827
- ecrireLocal : 5828-5829
- cleApresCompet : 5830-5832
- derniereCompet : 5833-5842
- choixApresCompet : 5843-5849
- blocCompensation : 5850-5858
- adaptationApresCompet : 5859-5867
- SEMAINE_CHARGEE : 5868-5868
- plusLeger : 5869-5870
- ApresCompetCard : 5871-5899
- MATERIEL_DEPANNAGE : 5900-5910
- MATERIEL_DEPANNAGE_SPORT : 5911-5919
- genererDepannage : 5920-5929
- DepannageChargement : 5930-5983
- DepannageSheet : 5984-6037
- SemaineCard : 6038-6108
- TESTS_CATALOGUE : 6109-6129
- TESTS_PAR_SPORT : 6130-6138
- COLONNES_TEST : 6139-6140
- TESTS_PAR_DISCIPLINE : 6141-6149
- testsDuSport : 6150-6150
- virgule : 6151-6151
- INTERVALLE_TEST : 6152-6154
- comparables : 6155-6160
- useTests : 6161-6172
- TestCard : 6173-6188
- TestScreen : 6189-6265
- dessinerSlide : 6266-6297
- CarrouselScreen : 6298-6368
- BottomNav : 6369-6398
- FormeDuJour : 6399-6428
- Interrupteur : 6429-6440
- progresExercices : 6441-6452
- virguleKg : 6453-6453
- RESULTATS_MISSION : 6454-6459
- BilanMissionScreen : 6460-6545
- appelerFonction : 6546-6554
- activerInvitation : 6555-6570
- lundiCourant : 6571-6576
- BilanSemaineCard : 6577-6621
- questionsAce : 6622-6622
- ACCUEIL_ACE : 6623-6624
- AceScreen : 6625-6731
- RappelsCard : 6732-6766
- JETON_STOP_RAPPELS : 6767-6768
- RappelsStopScreen : 6769-6788
- VoltraApp : 6789-7547
  - changerAbsentes : 6827
  - chargerRessentis : 6832
  - profilDeCharges : 6844
  - remplacerExercice : 6857
  - launchSeance : 6863
  - startGeneration : 6920
  - essayerInvitation : 6930
  - handleLogout : 7185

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

## supabase/functions/generate-program/index.ts (888 lignes)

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
- garantirMachines : 158-176
- FACTEURS_SEMAINE : 177-178
- BLOCS_CARDIO : 179-179
- DUREE_CARDIO : 180-180
- expandWeeks : 181-234
- securiserProgramme : 235-251
- NOMS_JOURS : 252-252
- LUNDI_DABORD : 253-264
- MIX_DEFAUT : 265-267
- mixSaison : 268-282
- planifierSemaine : 283-335
- TYPES_VALIDES : 336-336
- imposerPlan : 337-461
- REGLES_COACH : 462-495
- MATERIEL_LOURD : 496-528
- vocabulaire : 529-536
- buildPrompt : 537-733
- consigneSeance : 734-745
- demanderSeance : 746-888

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

## supabase/functions/stripe-checkout/index.ts (109 lignes)

Secrets lus (noms seulement) : STRIPE_SECRET_KEY, SUPABASE_ANON_KEY, SUPABASE_URL

- json : 10-109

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

## supabase/functions/stripe-webhook/index.ts (155 lignes)

Tables : profiles
Secrets lus (noms seulement) : RESEND_API_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL

- verifyStripeSignature : 10-38
- envoyerRappelEssai : 39-155
