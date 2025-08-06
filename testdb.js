const fs = require("fs");
const mysql = require("mysql2");


console.log("TIDB_HOST:", process.env.TIDB_HOST);
console.log("TIDB_PORT:", process.env.TIDB_PORT);
console.log("TIDB_USER:", process.env.TIDB_USER);
console.log("TIDB_DATABASE:", process.env.TIDB_DATABASE);

const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  port: process.env.TIDB_PORT || 4000, // Ensure correct port
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  ssl: {
    ca: fs.readFileSync("ca.pem")
  }
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error("DB connection error:", err);
    return;
  }
  console.log("Connected to TiDB successfully!");
  connection.release();
});
