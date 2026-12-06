import { describe, expect, it } from "vitest";
import { requireDemoDatabaseUrl } from "./demo-seed-safety";

const demoUrl = "postgresql://demo.example/fintrack_demo?sslmode=require";

describe("destino da seed de demonstração", () => {
  it("aceita apenas o destino de demonstração explicitamente configurado", () => {
    expect(requireDemoDatabaseUrl({ DEMO_DATABASE_URL: demoUrl })).toBe(demoUrl);
    expect(() => requireDemoDatabaseUrl({ DATABASE_URL: demoUrl })).toThrow(
      "DEMO_DATABASE_URL",
    );
  });

  it("bloqueia a seed em produção mesmo com o destino de demonstração", () => {
    expect(() =>
      requireDemoDatabaseUrl({ NODE_ENV: "production", DEMO_DATABASE_URL: demoUrl }),
    ).toThrow("produção");
  });

  it.each([
    "postgresql://demo.example/production",
    "https://demo.example/fintrack_demo",
    `${demoUrl}&database=production`,
    `${demoUrl}&host=production.example`,
    "invalid",
  ])("rejeita um destino inválido (%s)", (url) => {
    expect(() => requireDemoDatabaseUrl({ DEMO_DATABASE_URL: url })).toThrow(
      "DEMO_DATABASE_URL",
    );
  });
});
