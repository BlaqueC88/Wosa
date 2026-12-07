import pg from "pg";
import { env } from "../config/env.js";

const { Pool } = pg;

// Hosted database (Neon on Vercel): one connection string, SSL on
const hosted = {
	connectionString: env.DATABASE_URL,
	ssl: { rejectUnauthorized: true },
	max: process.env.VERCEL ? 3 : 10,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 10_000,
};

// Local database (Termux): separate settings, unix socket supported
const local = {
	user: env.DB_USER,
	password: env.DB_PASSWORD,
	database: env.DB_NAME,
	host: env.DB_SOCKET_DIR ?? env.DB_HOST,
	port: env.DB_PORT,
	ssl: false,
	max: 10,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 5_000,
};

export const pool = new Pool(env.DATABASE_URL ? hosted : local);

pool.on("error", (error) => {
	console.error("Unexpected PostgreSQL pool error:", error);
});
