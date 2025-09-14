const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",  // change if needed
  database: "ehdb"
});

db.connect(async (err) => {
  if (err) throw err;

  const username = "Kawu";
  const plainPassword = "qwertyuiop"; // password you'll use to login
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
  db.query(sql, [username, hashedPassword], (err, result) => {
    if (err) throw err;
    console.log("✅ User inserted:", result);
    db.end();
  });
});
