import {defineConfig} from 'drizzle-kit';

if (!process.env.DATABASE_URL) {
    throw new Error("Database_Url not set properly")
}

export default defineConfig({
    out: './drizzle',
    schema: './src/lib/db/schema.ts',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    migrations: {
        table: "__drizzle_migration",
        schema: "public"
    },
    verbose: true,

});
