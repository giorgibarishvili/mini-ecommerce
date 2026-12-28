import { runner } from "node-pg-migrate";
import { Client } from "pg";
import { testDatabaseUrl } from "./test-database.js";

// Create the test database if it does not exist
async function createTestDatabase() {
  const url = new URL(testDatabaseUrl);
  const databaseName = url.pathname.slice(1);
  url.pathname = "/postgres";

  const client = new Client({ connectionString: url.toString() });
  await client.connect();

  try {
    const result = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [databaseName],
    );

    if (result.rowCount === 0) {
      await client.query(
        `CREATE DATABASE ${client.escapeIdentifier(databaseName)}`,
      );
    }
  } finally {
    await client.end();
  }
}

// Runs once before all tests
export default async function setup() {
  await createTestDatabase();
  await runner({
    databaseUrl: testDatabaseUrl,
    dir: "migrations",
    direction: "up",
    migrationsTable: "pgmigrations",
    log: () => {},
  });
}
