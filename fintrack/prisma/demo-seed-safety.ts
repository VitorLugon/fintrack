export function requireDemoDatabaseUrl(
  env: Readonly<Record<string, string | undefined>>,
): string {
  if (env.NODE_ENV === "production") {
    throw new Error("A seed de demonstração é permitida apenas fora de produção.");
  }

  const connectionString = env.DEMO_DATABASE_URL;
  const url = connectionString ? URL.parse(connectionString) : null;
  if (
    !connectionString ||
    !url ||
    !["postgres:", "postgresql:"].includes(url.protocol) ||
    !url.hostname ||
    url.pathname !== "/fintrack_demo" ||
    [...url.searchParams.keys()].some((key) =>
      ["database", "dbname", "host", "port"].includes(key.toLowerCase()),
    )
  ) {
    throw new Error(
      "Defina DEMO_DATABASE_URL para o banco PostgreSQL descartável fintrack_demo.",
    );
  }

  return connectionString;
}
