# Carte du code

Générée automatiquement à chaque commit : ne pas modifier à la main.
Pour lire un bloc : `sed -n 'début,finp' fichier`.

## src/App.jsx (8368 lignes)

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
- OBJECTIFS : 722-722
- NIVEAUX : 723-723
- PLANS : 724-731
- getMuscleIcon : 732-787
- getExerciceColor : 788-798
- MOTIVATION : 799-803
- getRandom : 804-808
- RestTimer : 809-869
- SEG : 870-870
- SOL : 871-873
- ik2 : 874-882
- lerp : 883-883
- lerpCible : 884-887
- resoudre : 888-893
- epauleDe : 894-896
- cibleEntre : 897-902
- calculerPose : 903-920
- DEBOUT : 921-921
- PEND : 922-922
- construireMotif : 923-967
- motifExercice : 968-985
- ExerciseAnimation : 986-1083
- poidsAnormal : 1084-1085
- ChampSerie : 1086-1101
- SeanceScreen : 1102-1710
  - formatElapsed : 1156
  - remplacerCourant : 1193
  - sendCoachMessage : 1235
  - handleSetComplete : 1292
  - validerSerie : 1302
  - handlePause : 1326
- PaymentSuccessScreen : 1711-1774
- ProgrammeGeneratingScreen : 1775-1902
- CycleCompleteScreen : 1903-2006
- WelcomeScreen : 2007-2098
- SplashScreen : 2099-2137
- LEGAL_EMAIL : 2138-2138
- LEGAL_DATE : 2139-2140
- LEGAL_SIRET : 2141-2141
- LEGAL_STATUT : 2142-2142
- LEGAL_MEDIATEUR : 2143-2143
- LEGAL_DOCS : 2144-2192
- LegalScreen : 2193-2222
- CLE_CODE_EMAIL : 2223-2223
- lireCodeEmail : 2224-2229
- garderCodeEmail : 2230-2237
- avecDelai : 2238-2243
- AuthScreen : 2244-2538
- POSTES_PAR_SPORT : 2539-2577
- DOULEURS : 2578-2586
- EQUIPEMENTS : 2587-2593
- MATERIEL_LIEU : 2594-2609
- CHARGES_MAISON : 2610-2612
- MaterielLieu : 2613-2636
- OnboardingScreen : 2637-3206
  - getStepContent : 2660
  - goNext : 2672
  - getReactionMessage : 2694
  - handleFinish : 2714
  - retryGeneration : 2725
  - skipGeneration : 2730
  - toggleDouleur : 2736
  - canNext : 2751
- MESSAGES_INVITATION : 3207-3211
- PricingScreen : 3212-3346
- MatchsScreen : 3347-3491
- DashboardScreen : 3492-3774
- ecartTest : 3775-3779
- minSec : 3780-3780
- valeurTest : 3781-3781
- semainesEntre : 3782-3783
- AvantMaintenant : 3784-3837
- ZONES_CORPS : 3838-3849
- sansAccents : 3850-3852
- zonesDepuisMuscles : 3853-3865
- COULEURS_NIVEAU : 3866-3866
- rgbNiveau : 3867-3875
- ZONES_CARTE : 3876-3880
- chargerImage : 3881-3886
- peindreCorps : 3887-3944
- CorpsIllustre : 3945-3966
- ANCRES_ZONES : 3967-3973
- NIVEAUX_CORPS : 3974-3975
- SEUILS_FORCE : 3976-3981
- SEUILS_VOLUME : 3982-3982
- palier : 3983-3983
- PERIODES_CORPS : 3984-3985
- useSeriesCorps : 3986-4008
- niveauxEntre : 4009-4028
- lireSeries : 4029-4053
- corpsPartage : 4054-4061
- tNiveau : 4062-4063
- CarteDuCorps : 4064-4141
- PARTAGE_DUREE : 4142-4142
- lisse : 4143-4143
- entre : 4144-4145
- dessinerCartePartage : 4146-4268
- PartageProgression : 4269-4348
- HistoriqueScreen : 4349-4618
- callSubscription : 4619-4631
- AVANTAGES_PRO : 4632-4642
- SubscriptionScreen : 4643-4898
- MaSalleScreen : 4899-4931
- ProfilScreen : 4932-5399
  - handleAvatarUpload : 4953
  - openEdit : 5037
  - memes : 5043
  - saveEdit : 5047
- JOUR_MS : 5400-5400
- CIBLES : 5401-5406
- dateLocale : 5407-5407
- isoDans : 5408-5408
- joursAvant : 5409-5409
- dateLongue : 5410-5412
- phasesObjectif : 5413-5429
- etatPlan : 5430-5443
- datesDeMatch : 5444-5450
- adaptationDuJour : 5451-5464
- cleExercice : 5465-5466
- ressentisParExercice : 5467-5486
- poidsLePlusProche : 5487-5494
- appliquerRessenti : 5495-5510
- exerciceDepuisFiche : 5511-5525
- adapterSeance : 5526-5540
- FORMES : 5541-5548
- adaptationAvecForme : 5549-5555
- seanceCourte : 5556-5563
- Bloom : 5564-5568
- PRISE_ADV : 5569-5569
- COURSE : 5570-5576
- DRIBBLE : 5577-5577
- GARDE : 5578-5578
- DIRECT_A : 5579-5579
- SPORTS_GESTES : 5580-5696
- J : 5697-5697
- NAGE : 5698-5704
- foulee : 5705-5706
- FLECHE : 5707-5707
- GARDE_BASSE : 5708-5941
- poseGeste : 5942-5954
- contour : 5955-5961
- FORMES_CORPS : 5962-5977
- TETE : 5978-5978
- CHEVEUX : 5979-5979
- CHAUSSURE : 5980-5980
- PIED : 5981-5982
- PEAUX : 5983-5983
- GRIS_TISSU : 5984-5984
- TENUES : 5985-6012
- CorpsGeste : 6013-6112
- GesteAnime : 6113-6249
- SPORT_DU_GESTE : 6250-6253
- OBJECTIF_DU_GESTE : 6254-6267
- tuileSport : 6268-6268
- trouverGeste : 6269-6273
- basculerGeste : 6274-6278
- fondGeste : 6279-6281
- gainsChoisis : 6282-6284
- GalerieSports : 6285-6308
- ChoixSport : 6309-6322
- ChoixGeste : 6323-6343
- PartageGestes : 6344-6358
- ApercuGeste : 6359-6385
- GesteCard : 6386-6402
- PLAN_DEBUT : 6403-6405
- ConstructionPlan : 6406-6468
- ObjectifScreen : 6469-6595
- MissionCard : 6596-6637
- isoDe : 6638-6638
- lireLocal : 6639-6639
- ecrireLocal : 6640-6641
- cleApresCompet : 6642-6644
- derniereCompet : 6645-6654
- choixApresCompet : 6655-6661
- blocCompensation : 6662-6670
- adaptationApresCompet : 6671-6679
- SEMAINE_CHARGEE : 6680-6680
- plusLeger : 6681-6682
- ApresCompetCard : 6683-6711
- MATERIEL_DEPANNAGE : 6712-6722
- MATERIEL_DEPANNAGE_SPORT : 6723-6731
- genererDepannage : 6732-6741
- DepannageChargement : 6742-6795
- DepannageSheet : 6796-6849
- SemaineCard : 6850-6920
- TESTS_CATALOGUE : 6921-6941
- TESTS_PAR_SPORT : 6942-6950
- COLONNES_TEST : 6951-6952
- TESTS_PAR_DISCIPLINE : 6953-6961
- testsDuSport : 6962-6962
- virgule : 6963-6963
- INTERVALLE_TEST : 6964-6966
- comparables : 6967-6972
- useTests : 6973-6984
- TestCard : 6985-7000
- TestScreen : 7001-7077
- dessinerSlide : 7078-7109
- CarrouselScreen : 7110-7180
- BottomNav : 7181-7210
- FormeDuJour : 7211-7240
- Interrupteur : 7241-7252
- progresExercices : 7253-7264
- virguleKg : 7265-7265
- RESULTATS_MISSION : 7266-7271
- BilanMissionScreen : 7272-7357
- appelerFonction : 7358-7366
- activerInvitation : 7367-7382
- lundiCourant : 7383-7388
- BilanSemaineCard : 7389-7433
- questionsAce : 7434-7434
- ACCUEIL_ACE : 7435-7436
- AceScreen : 7437-7543
- RappelsCard : 7544-7578
- JETON_STOP_RAPPELS : 7579-7580
- RappelsStopScreen : 7581-7600
- VoltraApp : 7601-8368
  - changerAbsentes : 7639
  - chargerRessentis : 7644
  - profilDeCharges : 7656
  - remplacerExercice : 7669
  - launchSeance : 7675
  - startGeneration : 7732
  - essayerInvitation : 7742
  - handleLogout : 8003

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
