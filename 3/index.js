import pg from "pg";

const db = new pg.Client({
  user: "postgress",
  host: "localhost",
  database: "world",
  password: "12345",
  port: 3000,
});

db.connect();

db.query("SELECT * FROM users", (err, res) => {
  if (err) {
    console.error("Error executing query", err.stack);
  } else {
    console.log("User data:", res.rows);
  }
  db.end();
});
