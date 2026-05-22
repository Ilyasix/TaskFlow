require("dotenv").config();
const mysql = require("mysql2/promise");

async function runDemo() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  console.log("Connected to MySQL for raw SQL demo");

  const [insertResult] = await connection.execute(
    "INSERT INTO task_groups (name, description) VALUES (?, ?) ON DUPLICATE KEY UPDATE description = VALUES(description)",
    ["Operations", "Operational requests and recurring tasks"]
  );
  console.log("INSERT:", insertResult);

  const [selectRows] = await connection.execute(
    "SELECT id, name, description FROM task_groups ORDER BY id ASC"
  );
  console.log("SELECT:", selectRows);

  const [updateResult] = await connection.execute(
    "UPDATE task_groups SET description = ? WHERE name = ?",
    ["Updated group description from mysql2 demo", "Operations"]
  );
  console.log("UPDATE:", updateResult);

  const [deleteResult] = await connection.execute(
    "DELETE FROM task_groups WHERE name = ?",
    ["Operations"]
  );
  console.log("DELETE:", deleteResult);

  await connection.end();
}

runDemo().catch((error) => {
  console.error("Raw SQL demo failed:", error.message);
  process.exit(1);
});
