import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "12345",
  port: 5432,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

async function checkVisisted() {
  const result = await db.query("SELECT country_code FROM visited_countries");

  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

// GET home page
app.get("/", async (req, res) => {
  const countries = await checkVisisted();
  res.render("index.ejs", { countries: countries, total: countries.length });
});

//1st, to capture the data from form
//INSERT new country
app.post("/add", async (req, res) => {
  const input = req.body["country"]; //name="country" in form (data input for example "France")

  const result = await db.query(
    //we'll make query to the database in $1 about the "France"
    "SELECT country_code FROM countries WHERE country_name = $1",
    [input]
  ); //if it's going well, we'll get ['FR']. If empty, no match from the query

  if (result.rows.length !== 0) {
    const data = result.rows[0];
    const countryCode = data.country_code;
    //you can use console.log to check the things up

    await db.query("INSERT INTO visited_countries (country_code) VALUES ($1)", [
      countryCode, //countryCode replaced the $1 value
    ]);
    res.redirect("/"); //go back to homepage
  }
});
//2nd, you can run this app -- nodemon index.js (type Germany and add). Now go to 13, but if you type the non-existant country, it will hang

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
