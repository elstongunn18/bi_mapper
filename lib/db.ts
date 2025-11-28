import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL n'est pas défini");
}

declare global {
  // eslint-disable-next-line no-var
  var pgPool: Pool | undefined;
}

export const pool: Pool =
  global.pgPool ??
  new Pool({
    connectionString,
    max: 5,
  });

if (!global.pgPool) {
  global.pgPool = pool;
}
