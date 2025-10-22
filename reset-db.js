import fs from "fs";

try {
  fs.copyFileSync("db_backup.json", "db.json");
  console.log("✅ Base de données réinitialisée avec succès !");
} catch (err) {
  console.error("❌ Erreur lors du reset :", err.message);
}