const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "ehdb"
});

// Connect and create users table
db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL");

  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `;

  db.query(sql, (err, result) => {
    if (err) throw err;
    console.log("✅ Users table created successfully!");
    db.end();
  });
});
