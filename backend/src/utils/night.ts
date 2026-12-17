// Fermeture nocturne des applications NJMDev (v0.56.0) : de 23 h à 5 h, heure d'Abidjan (UTC+0 toute l'année, donc 23 h à 5 h UTC).
// La Supervision, elle, reste en ligne en permanence : c'est elle qui porte les commandes pour rallumer chaque application.
// Pendant la fermeture, elle cesse de sonder les applications qui ferment la nuit : aucune fausse panne, aucun réveil.
export const CLOSES_AT = 23;
export const OPENS_AT = 5;

// Horloge remplaçable dans les tests.
export const clock = { now: (): Date => new Date() };

// NIGHT_CLOSE : oui / non. Sans valeur : actif en production seulement, jamais en développement ni dans les tests.
export function nightCloseEnabled(): boolean {
  const v = process.env.NIGHT_CLOSE?.trim().toLowerCase();
  if (v) return ["oui", "true", "1", "on"].includes(v);
  return process.env.NODE_ENV === "production" || process.env.RENDER === "true";
}

export function inNightWindow(at: Date = clock.now()): boolean {
  const h = at.getUTCHours();
  return h >= CLOSES_AT || h < OPENS_AT;
}

/** Prochaine réouverture de 5 h (UTC) après l'instant donné. */
export function nextOpening(at: Date = clock.now()): Date {
  const next = new Date(at);
  next.setUTCHours(OPENS_AT, 0, 0, 0);
  if (next <= at) next.setUTCDate(next.getUTCDate() + 1);
  return next;
}

// Applications rallumées à la main depuis la Supervision (action « night-open ») : sondées jusqu'à la prochaine réouverture de 5 h.
const reopened = new Map<string, number>();

export function markReopened(appKey: string, at: Date = clock.now()): void {
  reopened.set(appKey, nextOpening(at).getTime());
}

export function markClosedAgain(appKey: string): void {
  reopened.delete(appKey);
}

/** Vrai quand l'application est fermée à cette heure (fenêtre de nuit, application qui ferme la nuit, non rallumée à la main). */
export function isNightPaused(app: { key: string; closesAtNight?: boolean }, at: Date = clock.now()): boolean {
  if (!app.closesAtNight || !nightCloseEnabled() || !inNightWindow(at)) return false;
  return at.getTime() >= (reopened.get(app.key) ?? 0);
}
