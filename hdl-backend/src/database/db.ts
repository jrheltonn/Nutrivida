import { Kysely, PostgresDialect } from 'kysely'
import { Pool } from 'pg'
import type { Database } from './types.js'
import { loadEnvFile } from 'process'
import { fileURLToPath } from 'url'

loadEnvFile(fileURLToPath(new URL('../../../.env', import.meta.url)))

export const db = new Kysely<Database> ({
    dialect: new PostgresDialect({
        pool: new Pool({
            connectionString: process.env.DATABASE_URL,
        }),
    }),
})