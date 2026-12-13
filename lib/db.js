import postgres from "postgres";

let sqlClient;

function getSqlClient() {
  if (!process.env.POSTGRES_URL) {
    throw new Error("Missing POSTGRES_URL in environment variables.");
  }

  if (!sqlClient) {
    sqlClient = postgres(process.env.POSTGRES_URL, {
      ssl: "require",
      max: 1,
    });
  }

  return sqlClient;
}

export function sql(strings, ...values) {
  return getSqlClient()(strings, ...values);
}