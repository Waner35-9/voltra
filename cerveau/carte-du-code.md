# Carte du code

Générée automatiquement à chaque commit : ne pas modifier à la main.
Pour lire un bloc : `sed -n 'début,finp' fichier`.

## src/App.jsx (7534 lignes)

Écrans : app, auth, cycle-complete, objectif, objectif-edit, onboarding, payment-success, pricing, programme-generating, splash, welcome
Tables : avatars, exercices, invitations_utilisees, logs_performance, matchs, profiles, programmes, rappels, seances, tests_performance
Fonctions SQL : appliquer_deload, calculer_progression, check_deload_needed

- URL_AU_CHARGEMENT : 11-18
- CLE_INVITATION : 19-19
- lireInvitation : 20-20
- oublierInvitation : 21-35
- getNiveauCycle : 36-43
- generateProgramIA : 44-64
- DAY_OPTIONS : 65-65
- DAY_NAMES : 66-66
- DEFAULT_JOURS : 67-69
- COMPETITIONS : 70-76
- definirSport : 77-81
- motsSport : 82-88
- SAISONS : 89-93
- RYTHME_DEFAUT : 94-96
- frequenceConseillee : 97-103
- joursConseilles : 104-123
- TYPES_SEANCE : 124-129
- typeSeance : 130-131
- duree : 132-133
- dosage : 134-140
- RATIOS_CHARGE : 141-148
- KETTLEBELLS : 149-149
- MEDBALLS : 150-150
- SANS_CHARGE : 151-152
- detecterMateriel : 153-171
- detecterMouvement : 172-196
- securiserExercice : 197-232
- attachJours : 233-240
- DayPicker : 241-271
- RythmeClub : 272-313
- StepTitle : 314-323
- RULER_TICK : 324-324
- RulerPicker : 325-362
- saveCompleteSession : 363-443
- AceAvatar : 444-466
- SPORT_THEMES : 467-478
- accentLisible : 479-484
- getSportTheme : 485-496
- THEMES : 497-538
- applyTheme : 539-543
- fonduBas : 544-549
- hautSur : 550-553
- useStaggerUneFois : 554-559
- PrimaryButton : 560-577
- Input : 578-605
- Card : 606-619
- Badge : 620-637
- ProgressBar : 638-660
- MOCK_PROGRAM : 661-675
- SPORTS : 676-684
- SPORT_EMOJIS : 685-689
- OBJECTIFS_PAR_SPORT : 690-729
- OBJECTIFS : 730-730
- NIVEAUX : 731-731
- PLANS : 732-739
- getMuscleIcon : 740-795
- getExerciceColor : 796-806
- MOTIVATION : 807-811
- getRandom : 812-816
- RestTimer : 817-877
- SEG : 878-878
- SOL : 879-881
- ik2 : 882-890
- lerp : 891-891
- lerpCible : 892-895
- resoudre : 896-901
- epauleDe : 902-904
- cibleEntre : 905-910
- calculerPose : 911-928
- DEBOUT : 929-929
- PEND : 930-930
- construireMotif : 931-975
- motifExercice : 976-993
- ExerciseAnimation : 994-1088
- poidsAnormal : 1089-1090
- ChampSerie : 1091-1106
- SeanceScreen : 1107-1715
  - formatElapsed : 1161
  - remplacerCourant : 1198
  - sendCoachMessage : 1240
  - handleSetComplete : 1297
  - validerSerie : 1307
  - handlePause : 1331
- PaymentSuccessScreen : 1716-1779
- ProgrammeGeneratingScreen : 1780-1907
- CycleCompleteScreen : 1908-2011
- WelcomeScreen : 2012-2103
- SplashScreen : 2104-2142
- LEGAL_EMAIL : 2143-2143
- LEGAL_DATE : 2144-2145
- LEGAL_SIRET : 2146-2146
- LEGAL_STATUT : 2147-2147
- LEGAL_MEDIATEUR : 2148-2148
- LEGAL_DOCS : 2149-2197
- LegalScreen : 2198-2227
- CLE_CODE_EMAIL : 2228-2228
- lireCodeEmail : 2229-2234
- garderCodeEmail : 2235-2242
- avecDelai : 2243-2248
- AuthScreen : 2249-2543
- POSTES_PAR_SPORT : 2544-2582
- DOULEURS : 2583-2591
- EQUIPEMENTS : 2592-2598
- MATERIEL_LIEU : 2599-2614
- CHARGES_MAISON : 2615-2617
- MaterielLieu : 2618-2641
- TOTAL_STEPS : 2642-2643
- OnboardingScreen : 2644-3239
  - getStepContent : 2665
  - goNext : 2677
  - getReactionMessage : 2699
  - handleFinish : 2742
  - retryGeneration : 2753
  - skipGeneration : 2758
  - toggleDouleur : 2764
  - canNext : 2779
- MESSAGES_INVITATION : 3240-3244
- PricingScreen : 3245-3377
- MatchsScreen : 3378-3522
- DashboardScreen : 3523-3803
- ecartTest : 3804-3808
- minSec : 3809-3809
- valeurTest : 3810-3810
- semainesEntre : 3811-3812
- AvantMaintenant : 3813-3866
- ZONES_CORPS : 3867-3878
- sansAccents : 3879-3881
- zonesDepuisMuscles : 3882-3894
- COULEURS_NIVEAU : 3895-3895
- rgbNiveau : 3896-3904
- ZONES_CARTE : 3905-3909
- chargerImage : 3910-3915
- peindreCorps : 3916-3973
- CorpsIllustre : 3974-3995
- ANCRES_ZONES : 3996-4002
- NIVEAUX_CORPS : 4003-4004
- SEUILS_FORCE : 4005-4010
- SEUILS_VOLUME : 4011-4011
- palier : 4012-4012
- PERIODES_CORPS : 4013-4014
- useSeriesCorps : 4015-4037
- niveauxEntre : 4038-4057
- lireSeries : 4058-4082
- corpsPartage : 4083-4090
- tNiveau : 4091-4092
- CarteDuCorps : 4093-4170
- PARTAGE_DUREE : 4171-4171
- lisse : 4172-4172
- entre : 4173-4174
- dessinerCartePartage : 4175-4297
- PartageProgression : 4298-4377
- HistoriqueScreen : 4378-4647
- callSubscription : 4648-4660
- AVANTAGES_PRO : 4661-4671
- SubscriptionScreen : 4672-4927
- MaSalleScreen : 4928-4960
- ProfilScreen : 4961-5419
  - handleAvatarUpload : 4982
  - openEdit : 5066
  - memes : 5072
  - saveEdit : 5076
- JOUR_MS : 5420-5420
- CIBLES : 5421-5426
- dateLocale : 5427-5427
- isoDans : 5428-5428
- joursAvant : 5429-5429
- dateLongue : 5430-5432
- phasesObjectif : 5433-5449
- etatPlan : 5450-5463
- datesDeMatch : 5464-5470
- adaptationDuJour : 5471-5484
- cleExercice : 5485-5486
- ressentisParExercice : 5487-5506
- poidsLePlusProche : 5507-5514
- appliquerRessenti : 5515-5530
- exerciceDepuisFiche : 5531-5545
- adapterSeance : 5546-5560
- FORMES : 5561-5568
- adaptationAvecForme : 5569-5575
- seanceCourte : 5576-5583
- Bloom : 5584-5587
- PLAN_DEBUT : 5588-5590
- ConstructionPlan : 5591-5653
- ObjectifScreen : 5654-5780
- MissionCard : 5781-5822
- isoDe : 5823-5823
- lireLocal : 5824-5824
- ecrireLocal : 5825-5826
- cleApresCompet : 5827-5829
- derniereCompet : 5830-5839
- choixApresCompet : 5840-5846
- blocCompensation : 5847-5855
- adaptationApresCompet : 5856-5864
- SEMAINE_CHARGEE : 5865-5865
- plusLeger : 5866-5867
- ApresCompetCard : 5868-5896
- MATERIEL_DEPANNAGE : 5897-5907
- MATERIEL_DEPANNAGE_SPORT : 5908-5916
- genererDepannage : 5917-5926
- DepannageChargement : 5927-5980
- DepannageSheet : 5981-6034
- SemaineCard : 6035-6105
- TESTS_CATALOGUE : 6106-6126
- TESTS_PAR_SPORT : 6127-6135
- COLONNES_TEST : 6136-6137
- TESTS_PAR_DISCIPLINE : 6138-6146
- testsDuSport : 6147-6147
- virgule : 6148-6148
- INTERVALLE_TEST : 6149-6151
- comparables : 6152-6157
- useTests : 6158-6169
- TestCard : 6170-6185
- TestScreen : 6186-6262
- dessinerSlide : 6263-6294
- CarrouselScreen : 6295-6365
- BottomNav : 6366-6395
- FormeDuJour : 6396-6425
- Interrupteur : 6426-6437
- progresExercices : 6438-6449
- virguleKg : 6450-6450
- RESULTATS_MISSION : 6451-6456
- BilanMissionScreen : 6457-6542
- appelerFonction : 6543-6551
- activerInvitation : 6552-6567
- lundiCourant : 6568-6573
- BilanSemaineCard : 6574-6618
- questionsAce : 6619-6619
- ACCUEIL_ACE : 6620-6621
- AceScreen : 6622-6728
- RappelsCard : 6729-6763
- JETON_STOP_RAPPELS : 6764-6765
- RappelsStopScreen : 6766-6785
- VoltraApp : 6786-7534
  - changerAbsentes : 6824
  - chargerRessentis : 6829
  - profilDeCharges : 6841
  - remplacerExercice : 6854
  - launchSeance : 6860
  - startGeneration : 6917
  - essayerInvitation : 6927
  - handleLogout : 7178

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
