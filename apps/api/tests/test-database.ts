// Separate database, so tests never touch the real data
export const testDatabaseUrl =
  process.env.TEST_DATABASE_URL ??
  "postgres://shop:shop@localhost:5432/shop_test";
