import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config/env", async (orig) => {
  const mod = (await orig()) as { env: Record<string, unknown> };
  return { env: { ...mod.env, jwtSecret: "secret-de-test", readToken: "jeton-lecture-test" } };
});
const { readTokenAccess, requireAdmin } = await import("../src/middleware/auth");

function run(method: string, path: string, token: string) {
  let outcome = "";
  const req = { method, originalUrl: path, headers: { authorization: `Bearer ${token}` } } as never;
  const res = { status: () => ({ json: () => (outcome = "refusé") }) } as never;
  readTokenAccess(req, res, () => requireAdmin(req, res, () => (outcome = "passe")));
  return outcome;
}

describe("jeton de lecture seule (v0.55.0)", () => {
  it("n'ouvre que GET /:clé/qualite/:rapport", () => {
    expect(run("GET", "/api/apps/procedia/qualite/acteurs?steps=0", "jeton-lecture-test")).toBe("passe");
    expect(run("POST", "/api/apps/procedia/qualite/acteurs?steps=0", "jeton-lecture-test")).toBe("refusé");
    expect(run("GET", "/api/apps/procedia/actions/maintenance-on", "jeton-lecture-test")).toBe("refusé");
    expect(run("GET", "/api/apps/procedia/qualite/acteurs?steps=0", "autre-jeton")).toBe("refusé");
    expect(run("GET", "/api/apps/procedia/qualite/acteurs?steps=0", "")).toBe("refusé");
  });
});
