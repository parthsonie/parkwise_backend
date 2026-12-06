const mysql = require("mysql2");

const db = mysql.createPool({
  connectionLimit: 10,
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Root@12345",
  database: process.env.DB_NAME || "parkwise",
  allowPublicKeyRetrieval: true
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("DB Connection Failed:", err.message || err.code || err);
    return;
  }
  console.log("DB Connected!");
  connection.release();
});

module.exports = db;