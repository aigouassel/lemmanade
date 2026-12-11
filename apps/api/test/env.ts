// Integration tests: load apps/api/.env (Neon dev branch) before anything from src/ is imported.
process.loadEnvFile(new URL("../.env", import.meta.url));
