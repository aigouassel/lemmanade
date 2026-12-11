// Tests d'intégration : charge apps/api/.env (branche Neon dev) avant tout import de src/.
process.loadEnvFile(new URL("../.env", import.meta.url));
