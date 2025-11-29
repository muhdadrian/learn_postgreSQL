import express from "express";
import bodyParser from "body-parser";
import pg from "pg"; //1st, npm i pg and import it here.

const app = express();
const port = 3000;

//2nd, use the pg above to here:
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "12345",
  port: 5432,
});

db.connect(); //3rd, connect the db

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

//4th, set up the route
// GET home page
app.get("/", async (req, res) => {
  const result = await db.query("SELECT country_code FROM visited_countries"); //SELECT <COLUMN> FROM <TABLE>
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  console.log(result.rows); //it's a good idea to see the structure of the data
  res.render("index.ejs", { countries: countries, total: countries.length });
  db.end();
});

//5th, go to next folder for solution2, as this will not work yet

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
