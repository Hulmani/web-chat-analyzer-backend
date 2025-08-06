import mysql from "mysql2/promise";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

console.log("TIDB_HOST:", process.env.TIDB_HOST);
console.log("TIDB_PORT:", process.env.TIDB_PORT);
console.log("TIDB_USER:", process.env.TIDB_USER);
console.log("TIDB_DATABASE:", process.env.TIDB_DATABASE);

const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  
 ssl: {
    ca: fs.readFileSync('ca.pem') // <- downloaded from TiDB Cloud
  }
  
});

const convertToISO = (timestampStr) => {
  // Example: '9:03 PM, 7/3/2025'
  const [timePart, datePart] = timestampStr.split(",");
  const [time, meridiem] = timePart.trim().split(" ");
  const [month, day, year] = datePart.trim().split("/").map(Number);

  let [hours, minutes] = time.split(":").map(Number);

  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  // Build a Date object
  const dateObj = new Date(year, month - 1, day, hours, minutes);
  return dateObj.toISOString();
}

export const saveMessages = async (messages, analysis) => {
  const conn = await pool.getConnection();

  for (const msg of messages) {
    console.log(`Saving message from ${msg.sender} at ${msg.timestamp}:`, msg.text);
    if (typeof msg.timestamp === undefined) {
      msg.timestamp = null
    }
    await conn.execute(
      `INSERT INTO messages (sender, timestamp, text, embedding, summary)
       VALUES (?, ?, ?, ?, ?)`,
      [
        msg.sender,
        msg.timestamp,
        msg.text,
        JSON.stringify(msg.embedding),
        analysis
      ]
    );
  }

  conn.release();
};
