// scripts/csv-to-json.mjs
import fs from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";

const IN = path.join(process.cwd(), "app", "data", "zoho_products.csv");
const OUT = path.join(process.cwd(), "app", "data", "products.local.json");

async function main() {
  try {
    // 1) Read CSV
    const csv = await fs.readFile(IN, "utf8");
    if (!csv.trim()) {
      console.error("❌ CSV is empty:", IN);
      process.exit(1);
    }

    // 2) Parse to rows (array of objects)
    const rows = parse(csv, { columns: true, skip_empty_lines: true });
    if (!rows.length) {
      console.error("❌ No rows parsed. Check your CSV headers and commas.");
      process.exit(1);
    }

    // 3) Write JSON (array)
    await fs.mkdir(path.dirname(OUT), { recursive: true });
    await fs.writeFile(OUT, JSON.stringify(rows, null, 2), "utf8");
    console.log(`✅ Wrote ${rows.length} rows -> ${OUT}`);
  } catch (err) {
    console.error("❌ Build failed:", err.message);
    process.exit(1);
  }
}

main();
