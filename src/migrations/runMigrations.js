import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { sequelize } from "../models/sequelize.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const migrationsDir = path.join(__dirname);
  const files = fs.readdirSync(migrationsDir)
    .filter(f => f.match(/^\d+_.+\.sql$/))
    .sort();
  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    // eslint-disable-next-line no-console
    console.log(`Running migration: ${file}`);
    await sequelize.query(sql);
  }
  await sequelize.close();
}
run().catch(err => { console.error(err); process.exit(1); });
