const path = require("path");
const express = require("express");
const db = require("./db");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res, next) => {
  const sortOptions = {
    recent: "date_read DESC NULLS LAST, created_at DESC",
    rating: "rating DESC, date_read DESC NULLS LAST",
    title: "title ASC",
  };
  const sort = Object.prototype.hasOwnProperty.call(sortOptions, req.query.sort)
    ? req.query.sort
    : "recent";

  try {
    const result = await db.query(
      `SELECT * FROM books ORDER BY ${sortOptions[sort]}`
    );
    res.render("index", { books: result.rows, sort });
  } catch (error) {
    next(error);
  }
});

app.get("/books/add", (req, res) => {
  res.render("add");
});

app.post("/books", async (req, res, next) => {
  const { title, author, isbn, cover_id, rating, date_read, notes } = req.body;
  const numericRating = Number(rating);

  if (!title || !title.trim() || !Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    return res.status(400).send("A title and a rating from 1 to 5 are required.");
  }

  try {
    await db.query(
      `INSERT INTO books (title, author, isbn, cover_id, rating, date_read, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        title.trim(),
        author || null,
        isbn || null,
        cover_id || null,
        numericRating,
        date_read || null,
        notes || null,
      ]
    );
    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

app.get("/books/:id/edit", async (req, res, next) => {
  try {
    const result = await db.query("SELECT * FROM books WHERE id = $1", [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).send("Book not found.");
    }

    res.render("edit", { book: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

app.post("/books/:id/update", async (req, res, next) => {
  const { title, author, isbn, cover_id, rating, date_read, notes } = req.body;
  const numericRating = Number(rating);

  if (!title || !title.trim() || !Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    return res.status(400).send("A title and a rating from 1 to 5 are required.");
  }

  try {
    const result = await db.query(
      `UPDATE books
       SET title = $1, author = $2, isbn = $3, cover_id = $4,
           rating = $5, date_read = $6, notes = $7
       WHERE id = $8`,
      [
        title.trim(),
        author || null,
        isbn || null,
        cover_id || null,
        numericRating,
        date_read || null,
        notes || null,
        req.params.id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).send("Book not found.");
    }

    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

app.post("/books/:id/delete", async (req, res, next) => {
  try {
    await db.query("DELETE FROM books WHERE id = $1", [req.params.id]);
    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).send("Page not found.");
});

app.use((error, req, res, next) => {
  console.error("Request failed:", error.message);
  if (res.headersSent) {
    return next(error);
  }
  res.status(500).send("Something went wrong. Check the server console for details.");
});

async function start() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author TEXT,
        isbn TEXT,
        cover_id TEXT,
        rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
        date_read DATE,
        notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    app.listen(port, () => {
      console.log(`Book Notes is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Could not start Book Notes:", error.message);
    console.error(
      "Check that PostgreSQL is running, the .env values are correct, and the configured database exists."
    );
    await db.end();
    process.exitCode = 1;
  }
}

start();
