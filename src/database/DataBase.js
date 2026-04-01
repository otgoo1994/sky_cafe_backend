// // const mysql = require('mysql');
// const mysql = require("mysql2/promise");
// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   database: process.env.DB_NAME,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   connectionLimit: process.env.DB_CONNECTION_LIMIT,
//   multipleStatements: true,
//   typeCast: true,
// });

// pool.on("acquire", (connection) => {
//   console.log(`Connection ${connection.threadId} acquired`);
// });

// pool.on("enqueue", () => {
//   console.log(`Waiting for available connection slot`);
// });

// pool.on("release", (connection) => {
//   console.log(`Connection ${connection.threadId} released`);
// });

// pool.on("connection", () => {
//   console.log(`Connection pool created`);
// });

// pool.on("query", (query) => {
//   console.log(query.sql);
// });

// const getPoolConnection = async () => {
//   try {
//     const connection = await pool.getConnection();
//     return connection;
//   } catch (err) {
//     console.error("DB connection error:", err);
//     throw err;
//   }
// };

// module.exports = getPoolConnection;

const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "165.22.248.156",
  user: "skycafe",
  password: "qweQWE123!@#",
  database: "skycafe",
  port: 3306,
});

const getPoolConnection = async () => {
  try {
    const connection = await pool.getConnection();
    return connection;
  } catch (err) {
    console.error("DB connection error:", err);
    throw err;
  }
};

module.exports = getPoolConnection;
