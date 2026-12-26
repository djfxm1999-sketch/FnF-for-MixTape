import fs from 'node:fs'; import path from 'node:path';
for (const f of ['.env.local', '.env']) if (fs.existsSync(f)) try { process.loadEnvFile(f); } catch { /* unreadable env file */ }
const { start } = await import('./server/app'); await start(path.resolve('.'));
