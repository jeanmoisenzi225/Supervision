# Backlog — Supervision

**Vision (2026-10-31)** : la Supervision est la base de NJMDev, l'épicentre du développement ; à terme, elle deviendra une brique de NJMDev. Nom et dépôt inchangés pour l'instant.

## 1. Mise en ligne

- [x] Créer le dépôt GitHub `Supervision` (privé) et y pousser ce code (2026-10-30).
- [x] Simplifier la mise en ligne : un seul service, clés de notification générées par le serveur (v0.1.1, 2026-10-31, demande du propriétaire : impossible de copier-coller chaque clé).
- [ ] Créer le projet Render depuis `render.yaml` (seules saisies : `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
- [ ] Installer l'appli sur le téléphone et activer les notifications.
- [x] Boutons Redémarrer / Redéployer : services reconnus automatiquement (v0.2.0) ; seule saisie `RENDER_API_KEY`.

## 2. Branchement des applis (journaux et alertes)

Une section par appli, dans son propre dépôt, avec sa propre version :
- [x] **MGA** v0.87.0 (2026-10-31) : module copié, `mirrorConsole` + `captureProcessErrors`, erreurs 500 avec modèle de route, requêtes lentes. À saisir sur `garage-backend` : `SUPERVISION_URL`, `SUPERVISION_INGEST_TOKEN`.
- [x] **MGA** v0.88.0 : 8 tâches planifiées signalées (rappels de RDV, rappels d'entretien, actualités, RDV manqués, récap hebdomadaire, purges du site) — Supervision v0.9.0, demande du 2026-11-01.
- [ ] **MGA** suite : alertes métier (paiement en échec, push en erreur).
- [x] **Yiri Invest** 0.47.0 (2026-10-31) : `SupervisionHandler` sur le logger racine et `uvicorn.error`, numéros et contenus masqués. À saisir sur le service Yiri : `SUPERVISION_URL`, `SUPERVISION_INGEST_TOKEN`.
- [ ] **Yiri Invest** suite : alertes métier dédiées (récap ou BOC non parti à l'heure).
- [x] **Procedia** : disponibilité surveillée (v0.1.4, 2026-10-31).
- [x] **Procedia** v0.15.0 (2026-11-01) : module Node, `mirrorConsole` + `captureProcessErrors`, erreurs 500 et 5xx prévues avec modèle de route (jamais l'objet d'erreur : données de clients). À saisir sur `procedia-backend` : `SUPERVISION_URL`, `SUPERVISION_INGEST_TOKEN`.
- [x] **My Family** : disponibilité, journaux et alertes, résumé d'administration (v0.42.0, 2026-11-19).
- [x] **EDEN Supervision** (2026-11-08) : disponibilité API, gateway et interface web ; reconnaissance des services Render `eden-sup-*` ; collecte des journaux backend Python via le module commun. EDEN SUP conserve sa mission de supervision métier pour EDEN Telecom, NJMDev Supervision supervise l’application EDEN comme service du parc.
- [ ] **Site Autonova** : surveillé par son adresse ; échec de construction à remonter par MGA (publication du site).

## 3. Actions super administrateur par appli

Protocole `/supervision` décrit dans `docs/integration.md`. Liste à valider avec le propriétaire du produit ; premières idées :
- MGA : chiffres clés (garages, utilisateurs, RDV du jour, paiements du jour), relancer la publication du site, envoyer une notification de test, déconnecter un utilisateur, désactiver un compte.
- Yiri Invest : abonnés en attente / actifs, relancer le récap du jour, renvoyer le BOC, mettre en pause les alertes news.
- Procedia : missions et utilisateurs, réinitialiser un mot de passe.

Fait (v0.10.0, 2026-11-02, « toute tâche d'admin pour l'ensemble des applis du parc applicatif ») : MGA v0.89.0 (8 actions), Procedia v0.16.0 (3 actions), Yiri 0.48.0 (7 actions), protocole signé sans variable à saisir. Site Autonova : reconstruction depuis MGA et boutons Render. My Family : à brancher dès sa mise en ligne.

Fait (v0.11.0, 2026-11-02, « avoir les garages et leurs spécificités, trop en surface pour toutes les applis ») : onglet Clients — garages de MGA v0.90.0, comptes et vue d'ensemble de Procedia v0.17.0, abonnés de Yiri 0.49.0 ; sans données confidentielles.

## 4. Sécurité de l'accès

- [x] Double authentification (code TOTP) pour le super administrateur (v0.3.0, 2026-10-31).
- [ ] Journal des connexions à la supervision.

## 4 bis. Coupure de la supervision, diagnostic, coupure du service ✅ (v0.4.0, v0.5.0)

Demandé le 2026-10-31 : « pouvoir couper la sup sur une ou plusieurs applis, et faire une compute complète de service via une commande, par application ». Première lecture (v0.4.0) : coupure de la supervision par appli (journaux conservés) et diagnostic complet par appli avec « Tout relancer ». Précision du propriétaire le même jour : « je voulais dire coupure et non compute » → **coupure complète du service** par appli, c'est-à-dire suspension de tous ses services Render, avec remise en service (v0.5.0). Les fonctions de la v0.4.0 restent en place.

## 4 ter. Graphiques de ressources et incidents Claude ✅ (v0.6.0)

Demandé le 2026-11-01 : « des graphiques permettant un meilleur monitoring : utilisation de la mémoire, capacités des bases, clé Claude coupée par manque de crédit ». Mesures Render (mémoire, processeur, trafic, disque, connexions, expiration des bases gratuites), alertes de ressources, crédit et clé Claude reconnus dans les journaux.

- [x] Dépenses Claude par jour, par modèle et par espace de travail, alerte de budget (v0.7.0, 2026-11-01, « pourquoi ne pas les faire directement ? »). À saisir : `ANTHROPIC_ADMIN_KEY`, et facultatif `CLAUDE_MONTHLY_BUDGET_USD`.
- [x] Disque persistant des services (v0.7.0).

- [x] Offre Hobby de Render (2026-11-01) : taille des bases et des tables, historique relevé par la Supervision, temps de réponse des vérifications (v0.8.0). Passer l'espace de travail Render en offre supérieure rendrait aussi disponibles le temps de réponse Render, l'historique du disque et les connexions des bases.

## 4 quater. Backlog de chaque appli ✅ (v0.12.0)

Demandé le 2026-11-02 : « rajoute à l'outil de sup des rubriques par application qui reprennent tout le backlog ; à chaque évol, la tâche change de statut dans le backlog ». Page « Backlog » : une rubrique par appli, lue dans son dépôt GitHub toutes les 15 minutes, statuts et historique des changements.

- [x] Lecture des backlogs MGA, Procedia, Yiri (ROADMAP), My Family, Supervision.
- [x] Historique des changements de statut.
- [x] `GITHUB_TOKEN` saisi sur Render (2026-11-02).

## 5. Idées pour la suite

- Battements de cœur des tâches planifiées (« le récap de 17 h doit arriver chaque jour ouvré ») : alerte si absent.
- Lecture des journaux de plateforme Render (construction, plantages) en complément.
- Erreurs côté navigateur (écrans blancs des applis web).
- Alerte e-mail ou WhatsApp en plus des notifications push.
- Seuil de lenteur (temps de réponse anormal) et certificats HTTPS proches de l'expiration.
- Page d'état publique facultative.

## 6. Fiabilité de la disponibilité EDEN 🚧

- [x] Retirer le contrôle Gateway suspendu de la disponibilité EDEN ; conserver l'API backend et l'application web.
- [x] Fermer automatiquement les alertes de panne associées aux contrôles supprimés, en conservant les résultats historiques.
- [ ] Exécuter les tests, déployer et confirmer le statut « Opérationnel » dans le tableau de bord.

## 7. Historique des imports de Procedia ✅ (v0.13.0, v0.13.1)

- Demande (propriétaire, 2026-11-10) : voir dans la Supervision tout l'historique des imports, succès, échecs et causes.
- Fait : route `GET /api/apps/:key/imports` et onglet « Imports » (Procedia). Vérifié par le propriétaire le 2026-11-11.

## 8. Imports de Procedia : comparaison par client ✅ (v0.14.0, v0.16.2)

- Constat (propriétaire, 2026-11-11) : 291 procédures pour BNI dans Procedia, 139 imports dans la Supervision. Les 139 sont des fichiers (un fichier peut créer plusieurs procédures), tous clients confondus, suivis seulement depuis le 2026-11-10 ; les procédures saisies ou dupliquées ne sont pas des imports.
- Fait : onglet « Imports » avec procédures créées, date de début du suivi, tableau par client (procédures dans l'outil, dont importées, autres, imports suivis) et filtre par client. Procedia v0.57.0 en ligne le 2026-11-12.

## 9. NJMDev : menu général et modules ✅ (v0.15.0)

- Demande (propriétaire, 2026-11-11) : l'application globale s'appelle **NJMDev**, avec le logo NJMDev. À l'entrée, un menu général ; module disponible : **NJM Supervision** (l'outil actuel) ; **NJM Website** grisé pour l'instant.
- Fait : nom et logo NJMDev (repris du dépôt MGA, `frontend/public/brand/`), menu général `/`, module sous `/supervision`, redirection des anciennes adresses.
- [ ] NJM Website : à définir.

## 10. Actualisation par glissement 🚧 (v0.16.0)

- Demande (propriétaire, 2026-11-12) : un geste pour actualiser la Supervision en glissant du haut vers le bas. Cas déclencheur : après l'agrandissement de la base de Procedia (1 → 5 Go), la Supervision affichait toujours 1 Go (mémoires tampons de 2 et 10 minutes).
- Fait : geste « tirer pour actualiser » sur toutes les pages ; l'actualisation manuelle contourne les mémoires tampons du serveur (en-tête `X-Refresh`). Vérifié avec un navigateur à écran tactile émulé (glissement court sans effet, glissement long : un rechargement avec l'en-tête).
- [ ] Vérification par le propriétaire sur téléphone, puis passage en ✅.

## 11. Procedia en offre payante Render ✅ (v0.16.5)

- Constat (2026-11-12) : API `procedia-backend` en Starter, base `procedia-db` payante (5 Go). Vérification passée de 30 minutes à 1 minute, mentions de l'offre gratuite retirées, tableau des offres d'hébergement ajouté à `docs/deploiement.md`.
- [ ] Ménage : base de test `supervision-staging-db` (gratuite) expire le 2026-12-09.

## 12. Coûts par application ✅ (v0.17.0, renommée « Coûts » en v0.18.0)

- Demande (propriétaire, 2026-11-12) : intégrer la facturation par application. Render n'expose pas sa facturation par l'API : estimation d'après les offres et les tarifs publics (relevés le 2026-11-12), plus les dépenses Claude du mois par espace de travail.
- [ ] Vérifier le rattachement des espaces de travail Claude (nom contenant le nom de l'appli) dès que la clé Admin Anthropic est lue ; sinon `<APPLI>_CLAUDE_WORKSPACE`.
- [ ] Idée : historique mensuel des coûts, alerte de budget par appli, montants en francs CFA.

## 13. Module Facturation NJMDev 🚧 (en production depuis v0.18.0 ; module « NJM Facturation » du menu NJMDev depuis v0.20.0)

Cadre confirmé : entreprise individuelle en Côte d’Ivoire, au nom propre de l’exploitant, avec NJMDev comme nom commercial. Devise par défaut XOF, devises internationales possibles. Régime fiscal et régime de TVA à confirmer ; émission officielle soumise aux exigences DGI/FNE applicables. Le propriétaire réside actuellement en France : la situation transfrontalière devra être validée avant émission.

Objectif : intégrer à Supervision un espace privé de gestion commerciale et de facturation pour l'activité NJMDev, sans dépendre d'une structure juridique qui n'est pas encore constituée.

- [ ] Paramètres commerciaux (marque, logo, coordonnées de contact et de paiement), distincts de l'identité juridique du vendeur.
- [ ] Configuration juridique différée : nom légal de l’exploitant, entreprise individuelle, adresse en Côte d’Ivoire, RCCM, NCC, régime fiscal, régime TVA et mentions DGI/FNE ; bloquer l'émission officielle tant que les données requises ne sont pas validées.
- [x] Gestion des clients et adresses ; archivage plutôt que suppression des clients déjà utilisés (v0.13.0).
- [x] Création et gestion des brouillons, lignes, quantités, prix HT, remises et taux de TVA multiples (v0.13.0).
- [x] Calculs monétaires exacts côté serveur, totaux HT, TVA et TTC (v0.13.0).
- [x] Aperçu A4 des brouillons et export PDF via impression du navigateur (v0.15.0) ; document explicitement marqué BROUILLON.
- [x] Génération PDF côté serveur à la demande pour les brouillons enregistrés, téléchargement direct sans archivage ni stockage externe (v0.16.0).
- [ ] Archivage durable des PDF : hors périmètre actuel, à reconsidérer uniquement si une conservation des documents émis est décidée.
- [x] Cadrage pays Côte d’Ivoire, entreprise individuelle, devise XOF par défaut et prise en charge XOF/EUR/USD dans les brouillons (v0.14.0).
- [ ] Profil légal ivoirien : identité de l’exploitant, nom commercial, adresse, RCCM, NCC, régime fiscal et régime TVA (à compléter après immatriculation).
- [ ] Qualification du parcours FNE auprès de la DGI avant activation de l’émission.
- [ ] Numérotation chronologique continue et atomique à l'émission ; instantané des identités vendeur/client ; facture émise non modifiable.
- [x] Facture prévisionnelle d'après les coûts (client ↔ applis, import des coûts d'hébergement et Claude au taux saisi, lignes modifiables, lignes libres, PDF « PRÉVISIONNELLE »), v0.19.0 (2026-11-12).
- [ ] Facture définitive après la facture de Render : à bâtir sur la prévisionnelle (même client, mêmes lignes, montants réels), une fois le profil légal prêt.
- [ ] Historique, suivi des paiements et journal des événements.
- [ ] Envoi e-mail traçable (phase ultérieure).
- [ ] Préparer l'intégration à une plateforme agréée pour la facturation électronique ; ne pas assimiler un PDF envoyé par e-mail à une facture électronique conforme.
- [ ] Tests : calculs multi-TVA, concurrence de numérotation, immutabilité, autorisations et PDF.
- [ ] Documentation, migrations et déploiement vérifiés.

## 14. Incident Procedia : arrêts « mémoire saturée » 🚧 (2026-11-13)

- Constat (Render, 2026-11-13) : l'API `procedia-backend` (Starter, 512 Mo) est tuée par manque de mémoire (événements « oomKilled », 512 Mi) : 11/11 vers 10 h 04, 12/11 vers 16 h 49, 13/11 vers 09 h 32, 09 h 40, 09 h 47 et 10 h 06 (UTC). Chaque arrêt coupe les imports en cours ; le client relance, la boucle recommence. Mémoire normale ~190 Mo, avec des paliers de +40 à +190 Mo en quelques secondes pour 1 à 11 requêtes par minute, en partie jamais rendus.
- Décisions du propriétaire (2026-11-13) : **pas** de passage à 3 ou 4 imports simultanés ; plan de correction **mis de côté pour l'instant**.
- [x] (livrée le 2026-11-13, Procedia v0.59.0 ; détail dans le backlog de Procedia, chantier 96) Correction Procedia (v0.59.0, à livrer avec la règle de mise en ligne de Procedia : `jobs` = 0, client prévenu, feu vert) : limite de deux imports à la fois et un gros document (> 10 Mo environ) seul ; moins de copies en mémoire par import (décodage unique, libération dès l'envoi à Claude) ; journal de la mémoire au début et à la fin de chaque import et alerte vers 400 Mo ; vérification de la lecture du document d'origine.
- [x] Alerte Supervision sur les événements Render « mémoire saturée » (`/services/{id}/events`, type `server_failed`), qui arrivent 15 à 30 minutes après l'arrêt (v0.26.0).
- [ ] Si les arrêts continuent après la correction : API de Procedia en offre Standard (2 Go, +18 $ par mois).
- **Éclairage du 2026-11-13 (après les captures du propriétaire)** : tous les imports interrompus (Supervision › Procedia › Imports) le sont par « redémarrage du service », aucun par Claude ni par un document illisible ; le même fichier revient dans chaque arrêt : « 23.28 Procédure Opérationnelle de Gestion des Risques Environnementaux et Sociaux liés aux Prêts à l'habitat.pdf » (BNI, 23- FONDS NATIONAUX), **16 Mo** (taille donnée par le propriétaire), lancé deux par deux (écran d'import : `CONCURRENCY = 2`, lots de 20 fichiers) avec **nouvelle tentative automatique 4 secondes après une interruption** (`ImportForm.tsx`), ce qui entretient la boucle. Une simulation de l'enchaînement (corps JSON de 28 Mo au plus lu en texte, objet, requête vers Claude, décodage, chiffrement, paramètre de la base) donne un pic d'environ **12 fois la taille du fichier** (≈ 200 Mo pour 16 Mo), conforme aux paliers mesurés (+115 à +189 Mo). Un seul import de ce type tient (190 + 200 < 512 Mo), deux en parallèle non.
- Conséquence pour la correction : limiter par **poids** (≈ 12 × la taille du fichier, budget ≈ 250 Mo : un PDF de 16 Mo passe seul, deux petits fichiers passent ensemble), supprimer la relance automatique après redémarrage, réduire les copies (décodage unique), afficher la taille du document dans la Supervision.
- **Mesure locale du 2026-11-13** (API Procedia v0.58.0 construite et lancée en local, base de 800 procédures, faux service Claude, PDF de 16 Mo ; banc de mesure supprimé, rien poussé) : mémoire au repos 102 Mo ; réception d'un import (202) : pic 188 Mo ; **fin d'import (chiffrement + enregistrement du document) : pic 372 Mo** ; **lecture du document d'origine (`GET /processes/:id/source`, ouverture du panneau « document d'origine ») : +210 à +270 Mo pour une seule lecture (pic 316 puis 370 Mo), 563 Mo pour trois lectures simultanées** ; page d'une procédure, liste de la mission et analyse : sans surcoût notable. Le document de 16 Mo est donc copié plusieurs fois en mémoire à chaque lecture (lecture complète de la ligne, décodage, déchiffrement, envoi) et la mémoire n'est rendue que lentement. Conclusion : le déclencheur n'est pas seulement l'import, mais aussi l'**ouverture du document d'origine** (et un import même seul atteint ≈ 370 Mo en fin de traitement). Explique qu'un fichier importé seul fasse tomber le service.
- Correction à ajouter au plan : lecture du document d'origine en flux (déchiffrement par blocs, sans tout charger) ou avec une limite d'une lecture à la fois, en plus de la limite d'imports par poids.
- Cause exacte du pic de mémoire (Render) : **non identifiée côté Render** (Render ne donne ni l'adresse appelée ni la mémoire par fonction) ; à établir par le journal de mémoire ci-dessus.
- [x] Taille du document de chaque import affichée dans la Supervision (v0.27.0 ; Procedia v0.60.0 conserve la taille avec la tâche d'import, migration ; imports plus anciens sans taille).
- [x] Page Ressources : pics conservés (pas fin + maximum) et arrêts Render tracés sur les graphiques mémoire et processeur (v0.28.0). Constat : Render ne montre jamais la saturation dans ses courbes (pic mesuré 403 Mo malgré les arrêts à 512 Mo) ; seuls les événements d'arrêt la révèlent.
- [x] Supervision en temps réel, étape 1 : onglet « En direct » (mémoire réelle toutes les 15 s) et détection de redémarrage à la seconde près (v0.29.0 ; Procedia v0.61.0).
- [x] Journaux Render dans la page Journaux, toutes les 15 secondes (v0.30.0).
- [x] Chronologie des incidents par appli, avec disponibilité (v0.31.0).
- [x] Alertes de tendance, bande passante, instances, imports en cours en direct (v0.32.0).
- [ ] Reste : relevé en direct (`reports/runtime`) pour les autres applis (MGA, Yiri, My Family, EDEN, Autonova) : chaque appli doit exposer le rapport.

## 15. Étude du cache de prompts Claude ✅ (2026-11-13)

- Demande (propriétaire) : « on a reçu cette info [taux de cache 12 %, jusqu'à 36 $ par mois], peux-tu faire une étude ? » Étude dans `docs/etude-cache-claude.md`.
- Conclusion : la notification vient surtout des renvois en boucle du même PDF pendant l'incident mémoire de Procedia (corrigés en v0.59.0 à v0.60.0) ; cacher les documents d'import serait contre-productif ; la consigne et le schéma de Procedia ne rapportent qu'≈ 2 $ par mois ; l'agent BRVM, suspendu depuis le 03/11, n'est pas concerné.
- [ ] Afficher le taux de cache par appli sur la page Claude (rapport d'usage de l'API Admin), à décider avec le propriétaire.
- ❌ Agent BRVM : sans objet, service Render `Agent-brvm` suspendu depuis le 03/11 et WhatsApp coupé (v0.39.0 du 17/09) ; la notification vient donc uniquement de Procedia.

## 16. Affichage sur iPhone Duo ℹ️ (2026-11-13)

- Référence complète des écrans intérieur et extérieur dans `docs/iphone-duo.md` (sources Apple et WebKit).
- [ ] Mesurer sur l'appareil (iOS 27.2.1, application installée) les marges de sécurité et la zone donnée à la page : Réglages › Affichage › Mesurer l'écran (`/ecran`), captures dans l'application puis dans Safari.
- [ ] Colonne laissée à droite (rail de la barre d'état) : aucune solution web connue ; Apple étudie un affichage bord à bord simplifié. À réexaminer après la mesure.

## 17. Objectifs de la semaine sur la page d'accueil (2026-11-16) ✅ (v0.36.0)

- Demande (propriétaire) : sur la page d'accueil de la Supervision NJMDev, sous les modules, une section **« Objectifs de la semaine »**. On y ajoute **autant d'objectifs que l'on veut** et on **les valide au fur et à mesure** quand ils sont atteints.
- Exemple d'usage donné (semaine du 16 novembre 2026) : faire la facturation de Procedia et envoyer la facture d'Autonova ; stabiliser Procedia ; faire un retour sur l'ensemble des imports effectués par les consultants (incohérences, doublons).
- À cadrer avec le propriétaire avant de développer :
  - [x] Ajout, modification, suppression, validation par case à cocher (décochage possible), saisie rapide au clavier et au doigt (iPhone, iPhone Duo).
  - [x] Notion de semaine : objectifs rattachés à la semaine en cours (lundi à dimanche) ; ce qui n'est pas validé en fin de semaine : reporté à la semaine suivante ou archivé (décidé le 2026-11-16 : reporté sur la semaine suivante).
  - [x] Historique des semaines précédentes consultable, avec la progression (objectifs validés / total).
  - [x] Stockage dans la base de la Supervision (table dédiée, migration) ; accès réservé au propriétaire ; aucune donnée client dans les objectifs.
  - [x] Barre de progression de la semaine sur la page d'accueil.
  - [x] Documentation (`docs/architecture.md`) et version (v0.36.0) mises à jour.
  - Non repris dans cette première version : lien d'un objectif vers un chantier du backlog (option).

## 18. Messagerie e-mail intégrée à NJMDev (2026-11-16)

- Demande (propriétaire) : intégrer **notre propre messagerie e-mail** dans l'application, pour ne plus avoir besoin de créer une adresse Gmail (ou autre) et **envoyer les devis, factures, etc. directement depuis l'application**.
- À cadrer avec le propriétaire avant de développer :
  - [ ] Périmètre de la première version : **envoi seul** depuis l'application (devis, factures, relances) ; la **réception** et la lecture des réponses (boîte de réception) seront une étape suivante, à décider.
  - [ ] Adresse d'expéditeur : un **nom de domaine à NJMDev** est nécessaire (adresse du type `facturation@<domaine>`) ; choix du domaine, et des adresses (facturation, contact, une par client ?).
  - [ ] Moyen d'envoi : service d'envoi d'e-mails transactionnels par API ou SMTP (à comparer : coût, plan gratuit, délivrabilité, région), plutôt qu'un serveur de messagerie à héberger soi-même ; configuration du domaine (SPF, DKIM, DMARC) pour que les messages n'arrivent pas en courrier indésirable.
  - [ ] Envoi depuis le module Facturation : bouton « Envoyer » sur un devis ou une facture, objet et message modifiables (modèles), PDF en pièce jointe, destinataire repris de la fiche client, copie à NJMDev.
  - [ ] Journal des envois : date, destinataire, objet, pièce jointe, état (envoyé, remis, rejeté) rattaché à la facture ou au devis ; relance si échec.
  - [ ] Sécurité : clé du service d'envoi en variable d'environnement (jamais dans le dépôt), envoi réservé au super administrateur, limite d'envois, aucun envoi automatique sans validation.
  - [ ] Réception (étape suivante) : boîte de réception dans l'application, réponses rattachées au client et à la facture.
  - [ ] Documentation (`docs/`), version et statut à mettre à jour avec le développement.

## 19. Supervision de Procedia : documents supprimés, retour de la mémoire, cibles par personne, incohérences (2026-11-16) 🚧 (v0.37.0 prête, en attente de Procedia v0.63.0)

- Demande (propriétaire) : superviser **le nombre de documents supprimés au fur et à mesure**, **visualiser la descente de la mémoire**, **remonter le nombre de procédures actuelles passées en procédure cible par chaque personne**, par catégorie et par client, et **remonter les éventuelles incohérences**.
- Déjà en place : la mémoire réelle de l'API est tracée toutes les 15 secondes (onglet « En direct », v0.27.0) ; le journal d'audit de Procedia consigne déjà `document.supprime` (toutes les procédures issues du document sont validées ou supprimées), `document.purge` (suppression automatique après 30 jours ouvrés), `procedure.cible-creee` (avec l'auteur) et `import.reussi` / `import.echec`. Il suffit donc de les exposer par de nouveaux rapports signés de Procedia (même protocole que `reports/imports` et `reports/runtime`) : l'historique existant est récupérable, rien ne démarre à zéro.
- [x] **Documents** : rapport `reports/documents` de Procedia (suppressions par jour, manuelles ou automatiques, avec la cause ; documents encore conservés, taille totale, échéances à venir) ; Supervision : courbe cumulée et liste des dernières suppressions par client.
- [x] **Mémoire** : sur l'onglet « En direct », marquer sur la courbe les imports (début et fin), les suppressions de documents et les redémarrages ; mesurer le **retour au repos** après chaque import (durée pour redescendre sous le niveau de base) et le niveau de base dans le temps pour déceler une dérive ; alerte si la mémoire ne redescend pas.
- [x] **Procédures cibles** : rapport `reports/cibles` de Procedia (procédures actuelles, validées, cibles créées et validées) ventilé **par personne, par client et par catégorie**, d'après `procedure.cible-creee` et les procédures cibles (`baselineId`) ; Supervision : tableau croisé et progression (cibles créées sur actuelles validées).
- [x] **Incohérences** : rapport `reports/incoherences` de Procedia, par client et par catégorie : documents importés plusieurs fois (même nom ou même contenu), même fichier dans deux catégories, numéro du fichier qui ne correspond pas à la catégorie, procédures de même nom dans une catégorie, cibles dont l'actuelle a disparu ou n'est pas validée, brouillons dont le document expire bientôt, étapes sans suite ou inaccessibles, acteurs inutilisés ou en double. Supervision : liste triée par gravité avec compteur par client et catégorie, alerte à l'apparition d'un nouveau type d'incohérence.
- [x] Respect des règles de confidentialité : pas de contenu de procédure dans les rapports (noms de fichiers, catégories et compteurs seulement) ; pas de secret dans la documentation.
- [ ] Mise en ligne : la partie Procedia (nouvelles routes de rapport, sans changer les écrans) suit le rituel de poussée de Procedia (aucun import en cours, accord du propriétaire) ; la partie Supervision se déploie ensuite.
- Lien : l'audit BNI du 2026-11-14 (chantier 98 de Procedia) a identifié les incohérences à détecter (doublons d'import, mauvaise catégorie, étapes sans suite).
- Livré dans la v0.37.0 : onglet « Qualité » (documents, cibles par personne, incohérences), retour de la mémoire au repos et alerte sur l'onglet « En direct ». Reste : mise en ligne de Procedia v0.63.0 (rapports), puis de cette version.

## 20. Refonte visuelle de la Supervision (2026-11-16) 🚧 (v0.38.0 à v0.41.0)

- Demande (propriétaire) : une refonte moins « générique », très axée tech et belle ; logos de chaque projet ; garder le brief et les animations. Maquette complète validée le 2026-11-16 (accueil « brief + constellation », rejeu, carte des coûts, rivière de Procedia, assistant Malick / Malicka, palette de recherche).
- Décision : l'en-tête ne reste pas figé : **par niveaux** (chaque rangée se retire l'une après l'autre en descendant et revient par niveau en remontant, v0.38.1) ; thème clair ou sombre au choix.
- [x] Lot 1 (v0.38.0) : couleurs et thème clair / sombre, en-tête non figé, accueil (brief, objectifs, constellation reliée aux vraies données), logos.
- [x] Lot 2 (v0.39.0) : tableau de bord (liste ou constellation, grille 24 h), rejeu des 6 dernières heures avec les vraies mesures, recherche Ctrl ou ⌘ + K, diagnostic replié.
- [x] Lot 2 bis (v0.40.0) : brief enrichi (documents, dernier import, incohérences de Procedia), fiche d'appli avec logo ; les onglets gardent leur disposition avec les nouvelles couleurs.
- [x] Lot 3 (v0.40.0) : titres harmonisés, alertes avec liseré, coûts en carte à cases, réglages avec choix du thème. Journaux (déjà en direct), Backlog et Claude : titres et couleurs.
- [x] Lot 4 (v0.40.0) : Facturation : titres et couleurs. Reste, avec le chantier 18 : envoi par e-mail, éditeur de lignes en direct et aperçu A4 refaits comme la maquette.
- [x] Palette de recherche (Ctrl ou ⌘ + K) sur toutes les pages (v0.39.0).
- [ ] Brief enrichi : narration d'après les événements, rejeu et rivière de Procedia (rapports du chantier 19).
- [ ] Malick et Malicka (chantier 97 de Procedia) : service de réponse à définir.
- [ ] Logo de My Family (pastille « MF » en attendant).

### Maquette et application : ce qui est réel (2026-11-16)

- **Déjà réel (v0.38.0)** : titre du brief, alertes ouvertes, disponibilité sur 24 h, objectifs de la semaine, modules, constellation, thème clair / sombre, en-tête par niveaux. Les autres pages n'ont pris que les couleurs.
- **Maquette seulement, données déjà disponibles** : rejeu des 6 dernières heures (relevés, alertes, redémarrages et mises en ligne Render déjà enregistrés, voir l'onglet Chronologie), carte des coûts et de la mémoire (coûts et ressources déjà relevés), palette de recherche, flux de journaux en direct, diagnostic replié, brief narratif sur imports / mémoire / documents (rapports de Procedia v0.63.0).
- **Maquette seulement, données à créer** : rivière de Procedia (manque le total des procédures supprimées et les saisies manuelles), trafic par heure (requêtes), trafic sortant par appli (relevé Render à ajouter), Malick et Malicka (chantier 97 de Procedia).
- **L'application réelle est plus complète que la maquette** sur : onglets Imports et Qualité de Procedia, facturation, réglages de sécurité, actions d'administration. À ne pas appauvrir.
- Données de la maquette **inventées** : chiffres de l'assistant, journaux, montants de facture, dépenses Claude, noms de comptes.
- Ordre proposé pour le lot 2 : rejeu avec les vraies données, palette de recherche, diagnostic replié ; rivière et assistant plus tard.
- [x] Accueil épuré (v0.41.0, 2026-11-16) : constellation, brief, rejeu et objectifs seulement ; infos d'une appli dans une fenêtre à fond transparent ouverte depuis son logo (celles de Procedia y comprises) ; constellation plus grande et lumineuse ; thème rangé dans « Paramètres ».

## 21. Documents de prestation : demande de règlement et convention (2026-11-20) ✅ (v0.48.0)

- [x] Demande de règlement (pas une facture) et convention de constatation des travaux, PDF et Word, intégrés à NJM Facturation (onglet Prestations).
- [x] Prestataire en personne physique, sans identifiant administratif inventé.
- [x] Relecture juridique (France et Côte d'Ivoire) avant signature ou paiement : points « ⚠ Validation » de la convention.
- [x] Import des coûts et intitulés des composants des applis, comme la facture prévisionnelle (v0.46.0).
- [x] Documents finaux sans zones surlignées ni blancs : champs absents supprimés, clauses de la convention dans le formulaire (v0.47.0).
- [x] Signature électronique « maison » à deux signataires, sans e-mail : lien et code à transmettre soi-même, page de certificat, PDF signé (v0.48.0).
- [ ] Éventuel passage à un prestataire de signature agréé si une valeur probante renforcée est nécessaire ; envoi du lien par e-mail avec la messagerie du chantier 18.

## 22. Nouveau projet : outil de signature électronique et de GED (2026-11-22) ⏸ (étude livrée, décision en attente)

Idée du propriétaire, née de la signature des documents de prestation (v0.48.0) : un produit à part, signature électronique + GED. Étude complète dans [`docs/etude-signature-electronique-ged.md`](docs/etude-signature-electronique-ged.md).

- [x] Étude : périmètre, cadre juridique (eIDAS, France, Côte d'Ivoire, OHADA, données personnelles, archivage probant), niveaux de signature, marché, options, architecture, risques, feuille de route (2026-11-22).
- [ ] Décider : usage interne NJMDev ou produit vendu à des tiers ; zone visée ; niveau d'enjeu ; budget (questions de la section 11 de l'étude).
- [ ] Phase 0 : consultation juridique (France, Côte d'Ivoire, OHADA), devis de deux partenaires de signature, entretiens d'utilisateurs, structure juridique.
- [x] Annexe A de l'étude : état des connaissances sur l'agrément d'un prestataire en Côte d'Ivoire et questions à poser à l'ARTCI et à l'ANSSI (2026-11-22).
- [ ] Lever les points non vérifiés : régime ivoirien après la réforme de 2025, déclaration ou autorisation des données (ARTCI), durées légales de conservation, actes exclus de la forme électronique.
- [x] Annexe C de l'étude : offre en API et parcours « le client charge son PDF et place les zones de signature » (2026-11-23).
- [ ] Si le projet est lancé, ordre de réalisation proposé : (1) page autonome (charger le PDF, placer les zones, créer la demande, sans comptes) ; (2) comptes et clés d'accès par client, données séparées ; (3) API et rappel automatique à l'application du client ; (4) envoi des liens par e-mail ou SMS.

## 23. Conformité des applications NJMDev (données personnelles, FNE, clients bancaires) (2026-11-22) ⏸ (constat fait, actions à décider)

Constat dans l'annexe B de [`docs/etude-signature-electronique-ged.md`](docs/etude-signature-electronique-ged.md) : pas de certification légale générale pour My Autonova ni Procedia, mais des obligations selon la fonction.

- [x] Constat des obligations : données personnelles (ARTCI), facture normalisée électronique (DGI), exigences contractuelles des clients bancaires (2026-11-22).
- [ ] My Autonova : vérifier avec la DGI si l'appli doit s'interfacer avec la FNE (si elle émet des factures).
- [ ] Données personnelles : déclaration ou autorisation ARTCI avec le client, autorisation de transfert hors Côte d'Ivoire (Certinum), contrat de sous-traitance.
- [ ] Procedia : dossier de sécurité (chiffrement, sauvegardes, journal d'audit, accès) pour répondre aux questionnaires des banques ; ISO 27001 seulement si un client l'exige.
- [ ] Faire valider ces points par un juriste ivoirien.

## 24. Alerte d'activité sur Procedia (2026-11-25) 🚧 (v0.54.0 prête, Procedia v0.67.0 à mettre en ligne)

Demande (propriétaire) : être prévenu automatiquement dès qu'il y a une activité quelconque sur Procedia (des utilisateurs s'en servent sans donner signe de vie ni avoir réglé), avec la possibilité de désactiver l'alerte à tout moment.

- [x] Procedia v0.67.0 : dernière action des comptes (`lastSeenAt`) et champ `activity.users` dans le rapport `runtime`.
- [x] Supervision v0.54.0 : alerte par compte actif (notification), refermée après 30 minutes d'inactivité, carte de bascule dans l'onglet Administration.
- [ ] Mise en ligne de Procedia v0.67.0 selon le rituel (aucun import en cours, client prévenu, feu vert du propriétaire).
- [ ] À décider si besoin : exclure d'autres comptes (le compte de maintenance NJMDev l'est déjà), regrouper plusieurs personnes en une seule notification.

## 26. Brancher DMS à la Supervision (2026-12-18) ✅ (v0.57.0)

Demande du propriétaire : DMS (Dermopharm Management System) est supervisé comme les autres applications.

- [x] Catalogue : sondes de l'API et de l'appli web, adresse d'administration, services Render `dms-…`, fermeture nocturne.
- [x] Logo et place dans la constellation.
- [x] Jeton `DMS_INGEST_TOKEN` déclaré dans `render.yaml` (généré par Render).
- [x] Documentation (`docs/integration.md`, section 5).
- [ ] Saisir `SUPERVISION_URL` et `SUPERVISION_INGEST_TOKEN` sur `dms-recette-api` (même valeur que `DMS_INGEST_TOKEN`) : envoi des journaux, alertes et commandes signées, à faire par le propriétaire dans Render.

## 25. Fermeture nocturne de 23 h à 5 h, heure d'Abidjan (2026-12-18) ✅ (v0.56.0)

Demande du propriétaire : les applications se ferment chaque nuit de 23 h à 5 h. La Supervision et le site My Autonova restent en ligne ; la Supervision porte les commandes pour rallumer chaque application.

- [x] Catalogue : `closesAtNight` pour MGA, My Family et Procedia ; pas pour le site My Autonova, Yiri Invest ni EDEN.
- [x] Sondes (santé, `runtime`, taille réelle, tâches attendues) en pause la nuit pour ces applications : pas de fausse panne, pas de réveil des services.
- [x] Commandes « Rallumer jusqu'à 5 h » et « Refermer maintenant » dans Actions, pour chaque application concernée ; l'application rallumée est de nouveau sondée jusqu'à 5 h.
- [x] La Supervision elle-même n'est jamais fermée.
- [x] Réglage `NIGHT_CLOSE` : actif par défaut en production seulement.
- [x] Documentation.

## 11. Accès en lecture seule pour l'analyse des procédures (2026-12-12) 🚧 (v0.55.0 prête, mise en ligne et variable à créer)

- [x] Jeton de lecture seule `SUPERVISION_READ_TOKEN` limité aux rapports de suivi ; rapport relayé « acteurs » (Procedia v0.70.0).
- [ ] Mise en ligne de Procedia v0.70.0 puis de la Supervision v0.55.0 ; création de la variable sur Render ; jeton transmis à l'assistant par le formulaire sécurisé.
