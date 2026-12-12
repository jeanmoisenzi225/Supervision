import { describe, expect, it, vi } from "vitest";

vi.mock("../src/config/env", async (orig) => {
  const mod = (await orig()) as { env: Record<string, unknown> };
  return { env: { ...mod.env, jwtSecret: "secret-de-test", readToken: "jeton-lecture-test" } };
});
const { requireAdminOrRead } = await import("../src/middleware/auth");

function run(method: string, path: string, token: string) {
  let outcome = "";
  const req = { method, path, headers: { authorization: `Bearer ${token}` } } as never;
  const res = { status: () => ({ json: () => (outcome = "refusé") }) } as never;
  requireAdminOrRead(req, res, () => (outcome = "passe"));
  return outcome;
}

describe("jeton de lecture seule (v0.55.0)", () => {
  it("n'ouvre que GET /:clé/qualite/:rapport", () => {
    expect(run("GET", "/procedia/qualite/acteurs", "jeton-lecture-test")).toBe("passe");
    expect(run("POST", "/procedia/qualite/acteurs", "jeton-lecture-test")).toBe("refusé");
    expect(run("GET", "/procedia/actions/maintenance-on", "jeton-lecture-test")).toBe("refusé");
    expect(run("GET", "/procedia/qualite/acteurs", "autre-jeton")).toBe("refusé");
    expect(run("GET", "/procedia/qualite/acteurs", "")).toBe("refusé");
  });
});
