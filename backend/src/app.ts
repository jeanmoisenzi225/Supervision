import cors from "cors";
import fs from "fs";
import path from "path";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { readTokenAccess } from "./middleware/auth";
import { actionsRouter } from "./modules/actions/actions.routes";
import { runtimeRouter } from "./modules/runtime/runtime.routes";
import { timelineRouter } from "./modules/timeline/timeline.routes";
import { alertsRouter } from "./modules/alerts/alerts.routes";
import { authRouter } from "./modules/auth/auth.routes";
import { billingRouter } from "./modules/billing/billing.routes";
import { ingestRouter, logsRouter } from "./modules/logs/logs.routes";
import { monitorRouter } from "./modules/monitor/monitor.routes";
import { objectivesRouter } from "./modules/objectives/objectives.routes";
import { replayRouter } from "./modules/replay/replay.routes";
import { pushRouter } from "./modules/push/push.routes";
import { signRouter } from "./modules/billing/signature.routes";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(helmet({ contentSecurityPolicy: false }));

  // Envoi des journaux : appelé de serveur à serveur par les applis
  // supervisées, authentifié par leur jeton, donc ouvert à toute origine.
  app.use("/api/ingest", cors({ origin: "*", credentials: false }), express.json({ limit: "1mb" }), ingestRouter);

  app.use(
    cors({
      origin(origin, callback) {
        callback(null, !origin || env.corsOrigins.includes(origin));
      },
    })
  );
  app.use("/api/sign", express.json({ limit: "400kb" }));
  app.use(express.json({ limit: "200kb" }));
  app.use("/api", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  // Page de signature : publique (lien personnel + code), donc montée avant les routeurs qui exigent la connexion sur tout /api.
  app.use("/api/sign", signRouter);
  app.use("/api/auth", authRouter);
  // Jeton de lecture seule (v0.55.1) : reconnu avant les routeurs qui exigent la connexion, pour les seuls rapports de suivi.
  app.use("/api", readTokenAccess);
  app.use("/api", monitorRouter);
  app.use("/api/alerts", alertsRouter);
  app.use("/api/logs", logsRouter);
  app.use("/api/apps", runtimeRouter);
  app.use("/api/apps", timelineRouter);
  app.use("/api/apps", actionsRouter);
  app.use("/api/push", pushRouter);
  app.use("/api/billing", billingRouter);
  app.use("/api/objectives", objectivesRouter);
  app.use("/api/replay", replayRouter);

  app.use("/api", (_req, res) => res.status(404).json({ error: "Route inconnue" }));

  // Interface (frontend/dist) servie par ce même service : une seule adresse
  // à retenir, et rien à recopier entre deux services dans Render.
  const webDir = path.resolve(__dirname, "../../frontend/dist");
  if (fs.existsSync(path.join(webDir, "index.html"))) {
    app.use((_req, res, next) => {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      next();
    });
    app.use(
      express.static(webDir, {
        index: false,
        setHeaders(res, file) {
          // Fichiers à noms fixes : toujours revérifiés, pour que chaque
          // déploiement apparaisse dès la prochaine ouverture.
          if (!file.includes(`${path.sep}assets${path.sep}`)) res.setHeader("Cache-Control", "no-cache");
        },
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(webDir, "index.html"));
    });
  }

  app.use(errorHandler);
  return app;
}
