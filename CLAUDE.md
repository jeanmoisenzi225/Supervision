# Supervision — consignes du dépôt

Backlog du dépôt : `BACKLOG.md`. Branche de travail unique : **`njmdev/supervision`**, créée à partir de `main` (qui contient déjà tout le travail fusionné). `main` n'est plus alimentée : aucune fusion vers `main` sans décision explicite du propriétaire.

<!-- SOCLE COMMUN NJMDEV v2 : identique dans tous les dépôts NJMDev. Ne le modifier ici qu'en le répercutant dans les autres dépôts. -->
## Socle commun NJMDev

### Échanges et données
- Échanges avec le propriétaire du produit en français.
- Jamais de secret ni de donnée réelle (clients, famille, personnel) dans le dépôt, les tests, les captures ni la documentation : exemples fictifs ou anonymisés. Variables d'environnement citées par leur nom seulement.

### Git
- **Une branche de travail unique** par dépôt (nom indiqué dans la partie propre au projet). Tout le travail, la documentation et l'historique y vivent ; jamais de branche `claude/…`.
- Une autre branche `njmdev/<sujet>` seulement pour un travail isolé qui doit pouvoir être refusé séparément ; elle est supprimée dès qu'elle est fusionnée ou abandonnée.
- Messages de commit sans mention « Co-Authored-By: Claude » ni lien de session : seul le message lui-même, avec la version entre parenthèses quand elle change (ex. « Annuaire des membres (v0.3.0) »).
- **Aucun `git push` sans accord** (décision du propriétaire du 2026-12-08) : avant de pousser, expliquer au propriétaire ce qui va partir (fichiers, version, effet sur la recette ou la production) et attendre son accord explicite. Commiter en local pour préparer est permis ; pousser ne l'est pas, même si un hook ou une automatisation le demande.
- Pas de demande de fusion (pull request) ni de workflow GitHub Actions automatique sans accord du propriétaire.
- Le nom de ce fichier (`CLAUDE.md`) est conservé : c'est lui qui porte les consignes lues à chaque session.

### Versioning (détail dans `CHANGELOG.md`)
- Format **v0.MINEUR.CORRECTIF** tant que l'application n'est pas en production. Évolution livrée (fonctionnalité, changement visible) : MINEUR + 1, CORRECTIF remis à 0. Correction sans nouvelle fonctionnalité : CORRECTIF + 1. Au-delà de v0.99, on continue en v0.100.
- **Ne jamais passer en v1.0.0** sans décision explicite du propriétaire du produit.
- Documentation, backlog ou outillage seuls : pas de changement de version.
- À chaque évolution ou correction, dans le même commit : mettre à jour les fichiers de version de l'application et ajouter une entrée datée en tête de `CHANGELOG.md`.

### Statuts du backlog (règle du 2026-11-02)
La Supervision NJMDev relit le backlog du dépôt toutes les 15 minutes et affiche le statut de chaque chantier. **À chaque évolution ou correction, mettre à jour dans le même commit le statut du chantier concerné** dans le titre de sa section ou de sa user story :
- ✅ terminé (avec la version, ex. « ✅ (v0.12.0) ») ; 🚧 en cours ; ⏸ en attente ; ❌ abandonné ; ℹ️ information (contexte, pas une tâche) ;
- sans marqueur, le statut se déduit des cases à cocher (`- [x]` / `- [ ]`) : toutes cochées = terminé, quelques-unes = en cours, aucune = à faire.

### Interface
- **Bandeaux sans fond jaune, crème ou orangé pâle** (décision du propriétaire du 2026-12-07, tous projets) : pas de bandeau, d'encadré d'avertissement ni de note sur fond beige, crème, ambré ou jaune pâle avec texte brun (type `#FFF6E5` / `#7A5410`) : ils font « généré par IA ». Utiliser un fond neutre (gris bleuté clair, ex. `#EEF1F6` avec texte `#1C2B44`) ou le bleu nuit de la marque avec texte clair ; l'état ou l'urgence se signalent par un point de couleur et un texte.
### Design et affichage (décision du propriétaire du 2026-12-09, tous projets)
Pour toute création ou retouche d'interface, dans cet ordre :
1. **Concevoir** (nouvel écran, refonte) : skill `frontend-design:frontend-design`. Les règles de la section « Interface » ci-dessus et l'identité du projet l'emportent sur ses choix esthétiques.
2. **Mesurer l'affichage** avant toute mise en ligne qui touche l'interface : captures et mesures automatisées (Playwright) sur **sept formats** : téléphone 320 × 640 et 390 × 844, téléphone en paysage 844 × 390, tablette 768 × 1024 et 1024 × 768, portable 1280 × 800, grand écran 1920 × 1080. À contrôler sur chaque page : aucun débordement horizontal, aucun texte coupé, zones tactiles d'au moins 44 px (appareils tactiles), tableaux transformés en cartes sur téléphone.
3. **Accessibilité** : skill `design:accessibility-review` (contrastes, clavier, zones tactiles).
4. **Revue finale**, facultative avant une mise en ligne importante : skill `design:design-critique`.
<!-- FIN DU SOCLE COMMUN -->

## Propre à Supervision

- `BACKLOG.md` : demandes et décisions, une section numérotée par chantier.
- `docs/` : documentation (index `docs/README.md`), à mettre à jour dans le même commit que le code.
- Variables d'environnement à saisir par le propriétaire (Render, etc.) : donner **chaque nom et chaque valeur dans son propre bloc de code**, jamais dans un tableau, pour qu'il puisse les copier un par un depuis son téléphone (demande du 2026-10-31). Proposer aussi un bloc unique au format `.env` pour le bouton « Add from .env » de Render.

### Versioning : fichiers concernés
- `frontend/src/version.ts`, `frontend/package.json`, `backend/package.json`.

### Tests
- Avant chaque mise en ligne : `npx tsc --noEmit` et `npx vitest run` (backend), puis `npx tsc -b --noEmit` et `npm run build` (frontend), et `python3 -m unittest clients/python/test_supervision_client.py` si le module Python change.
- En local, toujours passer `DATABASE_URL` explicitement vers une base locale : l'environnement peut contenir une adresse de base de production.
