# Brancher une appli

Préfixes de variables : `MGA`, `SITE_AUTONOVA`, `YIRI`, `MY_FAMILY`, `PROCEDIA`, `EDEN_SUP`, `DMS`.

## 1. Disponibilité (rien à toucher dans l'appli)

Adresses surveillées par défaut (`backend/src/config/apps.ts`) :

| Appli | Adresses | Intervalle |
|---|---|---|
| MGA | API `/health`, appli web | 1 min |
| Site Autonova | page d'accueil | 5 min |
| Yiri Invest | `/manifest.json`, `/app` | 1 min |
| My Family | API `/api/health`, appli web | 5 min (offre gratuite Render : l'API s'endort, la vérification la réveille ; délai de 90 s) |
| Procedia | API `/api/health`, appli web | 1 min |
| DMS (recette) | API `/api/v1/health`, appli web | 5 min (offre gratuite Render : l'API s'endort, la vérification la réveille ; délai de 90 s) |
| EDEN Supervision | API backend, gateway, application web | 1 min |

Remplacer ou compléter avec `<PREFIXE>_URLS` : liste séparée par des virgules au format `id|libellé|adresse` (une adresse contenant `health` est lue comme une route de santé). `<PREFIXE>_INTERVAL_SEC` change l'intervalle.

**Procedia (offre payante Render depuis le 2026-11-12)** : l'API tourne en Starter (0,5 processeur, 512 Mo) et ne s'endort plus ; la base `procedia-db` est une base payante (disque de 5 Go). La vérification passe donc à 1 minute, sans délai de réveil. Avant, l'offre gratuite mettait le service en veille après 15 minutes d'inactivité : chaque vérification le réveillait, d'où un intervalle de 30 minutes pour ne pas consommer les 750 h gratuites du compte. L'option `sleepsWhenIdle` du catalogue (`backend/src/config/apps.ts`) reste disponible pour une appli en offre gratuite.

**Coûts (page « Coûts »)** : les services et bases Render d'une appli sont reconnus comme pour les graphiques de ressources. Ses dépenses Claude sont rattachées par le **nom de l'espace de travail Anthropic** (il doit contenir le nom de l'appli : « MGA », « Procedia », « Yiri »…). Un autre nom se déclare avec `<PREFIXE>_CLAUDE_WORKSPACE` (noms séparés par des virgules ; le nom de l'espace doit **contenir** le nom donné, sans tenir compte de la casse, des accents ni des espaces en trop, v0.25.1).

## 2. Journaux et alertes

1. Côté supervision : `<PREFIXE>_INGEST_TOKEN` (généré par Render pour MGA, Yiri, Procedia et My Family).
2. Côté appli : `SUPERVISION_URL` (adresse du service `supervision`) et `SUPERVISION_INGEST_TOKEN` (même valeur).
3. Copier le module :
   - Node : `clients/node/supervision.ts`
     ```ts
     export const supervision = createSupervision({ url: process.env.SUPERVISION_URL, token: process.env.SUPERVISION_INGEST_TOKEN, source: "backend" });
     supervision.mirrorConsole();          // tous les console.* partent aussi ("[module] …" → source)
     supervision.captureProcessErrors();
     app.use(supervision.expressErrorLogger); // avant errorHandler
     supervision.warn("Envoi push refusé", { garage, code });
     await supervision.alert("paiements-wave", "Paiements Wave en échec", "3 échecs en 10 min");
     ```
   - Python : `clients/python/supervision_client.py`
     ```python
     logging.getLogger().addHandler(SupervisionHandler(os.getenv("SUPERVISION_URL"), os.getenv("SUPERVISION_INGEST_TOKEN"), source="webhook"))
     supervision_alert("recap-brvm", "Récap BRVM non envoyé", detail)
     ```
   Sans ces variables, les modules ne font rien : l'appli tourne comme avant. Les envois sont groupés toutes les 5 s (immédiats pour une erreur) et gardés en mémoire si la supervision est injoignable.

**Ne jamais envoyer de données sensibles** dans les messages ou le contexte : mots de passe, jetons, numéros de carte, contenu de documents. Préférer des identifiants.

## 2 bis. Tâches planifiées

Envelopper chaque tâche avec le module Node, au moment de la programmer :

```ts
const run = supervision.job("rappels-veille", { label: "Rappels de RDV de la veille", cron: "0 20 * * *" }, runDayBeforeReminderCheck);
cron.schedule("0 20 * * *", () => run().catch(console.error), { timezone: "UTC" });
```

- `cron` : le même horaire que le planificateur, 5 champs, **UTC**. `graceMinutes` (15 par défaut) : délai avant d'alerter.
- La fonction enveloppée garde le même comportement (résultat, erreur). Un résultat numérique devient « N élément(s) traité(s) » ; `summarize` permet un message sur mesure.
- La tâche apparaît dans l'onglet Tâches dès sa première exécution.

## 3. Actions super administrateur

L'appli expose trois routes sous `/api/supervision`, **signées** par la Supervision : en-têtes `X-Supervision-Timestamp` (millisecondes) et `X-Supervision-Signature` = HMAC-SHA256(clé, `horodatage.MÉTHODE.chemin.corps`), chemin relatif à `/supervision` (ex. `/actions/deconnecter`), corps JSON compact (vide pour un GET). Refus si la signature est fausse ou l'horodatage à plus de 5 minutes.

**Clé** : `SUPERVISION_ADMIN_TOKEN` côté appli et `<PREFIXE>_ADMIN_TOKEN` côté supervision si l'on veut l'imposer ; sinon (cas normal) elle est **dérivée du jeton d'envoi des journaux** déjà partagé (HMAC-SHA256(jeton, "supervision-admin")) : rien à saisir.

| Route | Réponse |
|---|---|
| `GET /supervision/actions` | `{ actions: [{ id, label, description?, danger?, params?: [{ name, label, type?, required? }] }] }` |
| `GET /supervision/summary` | `{ metrics: [{ label, value, hint? }] }` |
| `POST /supervision/actions/:id` corps `{ params, by }` | `{ ok, message?, data? }` |

Aides prêtes à l'emploi : `supervisionAdminRouter(express.Router, { ingestToken, actions, summary })` à monter sur `/api/supervision` (Node, après `express.json()`) et `supervision_fastapi_router(actions, summary)` (Python/FastAPI). Une action qui lève une erreur renvoie 422 avec son message (refus lisible). Une valeur à montrer une seule fois (code, mot de passe temporaire) va dans `data.display` : jamais dans `message`, qui est tracé.

Côté supervision : adresse d'administration connue par défaut pour MGA, Yiri, Procedia et My Family (`<PREFIXE>_ADMIN_URL` pour la remplacer).

Chaque action est confirmée dans l'interface et tracée (qui, quand, paramètres, résultat). Une action marquée `danger` affiche un avertissement.

## 3 ter. État en direct (rapport `runtime`)

Option `reports` de `supervisionAdminRouter` : `reports: { runtime: async () => ({ startedAt, uptimeSec, rssMb, heapUsedMb, externalMb, loopLagMaxMs }) }`. La Supervision l'interroge toutes les 15 secondes (ses relevés alimentent la page « En direct », les courbes de mémoire et les alertes de redémarrage ou de saturation). Une appli en offre gratuite qui s'endort (My Family) est interrogée au rythme de ses vérifications, soit toutes les 5 minutes.

## 3 quater. Taille réelle de la base (rapport `database`)

Option `reports` : `reports: { database: async () => ({ at, diskBytes, liveBytes, reusableBytes, documents: { count, storedBytes, tableBytes } }) }`. `diskBytes` : place occupée sur le disque ; `liveBytes` : données encore utiles ; `reusableBytes` : la différence (place libérée par des suppressions, que PostgreSQL réutilise sans la rendre au disque). La Supervision l'interroge toutes les 5 minutes (`modules/resources/realsize.ts`) et en trace la courbe dans Ressources. Avec `?days=N` (1 à 90), le rapport ajoute `deletions: [{ at, count, manual, auto }]` : les suppressions de documents regroupées par 10 minutes, dont la Supervision fait des repères « −N » sur la courbe. Aucune donnée de client dans ce rapport. Procedia le fournit depuis la v0.64.0.

## 3 bis. Clients de l'appli

Option `tenants` de `supervisionAdminRouter` (Node) ou de `supervision_fastapi_router` (Python) : `{ label, list, detail }`.

- `GET /supervision/tenants` → `{ label: "Garages", items: [{ id, name, subtitle?, badges?, fields?: [{ label, value }] }] }`
- `GET /supervision/reports/:name?…` (option `reports`) : rapports en lecture seule propres à l'appli ; Procedia expose `imports` (historique des imports : `{ totals, running, items, next }`).
- `GET /supervision/tenants/:id` → `{ name, subtitle?, sections: [{ title, items: [{ label, value }] }] }` (404 si inconnu)

**Règle** : caractéristiques, contacts professionnels, comptages et dates seulement. Jamais de montants (chiffre d'affaires, encaissements, factures), ni contenu de dossier, ni données des clients du client.

## 4. Render

Seule saisie : `RENDER_API_KEY` sur le service `supervision` (Render › Account Settings › API Keys › Create API Key). Donne l'état du dernier déploiement et les boutons Redémarrer (services web) / Redéployer.

Les services de chaque appli sont **reconnus automatiquement** dans la liste des services du compte (gardée 10 minutes en mémoire) :

| Appli | Reconnu par son nom | ou par son adresse |
|---|---|---|
| MGA | `garage-…`, `mga-…` | adresses surveillées, `garage-frontend-a7uv.onrender.com` |
| Site Autonova | contient `autonova` | adresse surveillée |
| Yiri Invest | contient `brvm` ou `yiri` | adresse surveillée |
| My Family | contient `family` | adresse surveillée |
| Procedia | `procedia-…` | adresses surveillées |\n| EDEN Supervision | `eden-sup-…` | adresses surveillées |

Le service `supervision` n'est rattaché à aucune appli. Pour imposer une liste précise : `<PREFIXE>_RENDER_SERVICES` (identifiants `srv-…` séparés par des virgules), prioritaire sur la reconnaissance automatique.

« Coupure du service » suspend tous les services reconnus pour l'appli (onglet Administration) : vérifier la liste affichée avant de confirmer. Les services de test de Procedia (`procedia-test-*`) ne sont pas rattachés à Procedia (v0.53.4) ; un service déjà coupé est ignoré, et la carte n'affiche « coupé » que lorsque tous les services le sont.

Pour EDEN Supervision : définir `SUPERVISION_URL=https://supervision-20zi.onrender.com` et `SUPERVISION_INGEST_TOKEN` sur le backend EDEN avec la valeur de `EDEN_SUP_INGEST_TOKEN` du service `supervision`. Les journaux applicatifs sont envoyés à la Supervision NJMDev ; la supervision EDEN reste indépendante et continue de superviser les équipements de ses clients.\n\nLa clé API Render donne accès à tout le compte Render : elle ne se saisit que dans l'onglet Environment du service `supervision`, jamais ailleurs.

## 5. DMS (Dermopharm Management System)

DMS est branché depuis la v0.57.0 de la Supervision (v0.131.0 de DMS).

- **Disponibilité** : API `https://dms-recette-api.onrender.com/api/v1/health` et appli web, toutes les 5 minutes.
- **Administration** : routes signées `/api/v1/supervision/actions`, `/summary` et `/actions/:id`, protocole décrit en 3 (adresse `DMS_ADMIN_URL` pour la remplacer). Elles sont ouvertes la nuit, pour pouvoir rallumer DMS.
- **Actions** : « Rallumer jusqu'à 5 h » et « Refermer maintenant » (fermeture nocturne de 23 h à 5 h). Résumé : version, comptes actifs, lots en cours, lots libérés, état de la fermeture ; aucune donnée sensible.
- **Journaux et alertes** : à brancher en saisissant la même valeur dans `DMS_INGEST_TOKEN` (service `supervision`) et `SUPERVISION_INGEST_TOKEN` (service `dms-recette-api`), avec `SUPERVISION_URL` côté DMS. Sans ces variables, DMS fonctionne comme avant et les routes d'administration refusent tout appel.
- Les journaux d'erreur et d'avertissement de l'API sont envoyés avec la source « api ».
