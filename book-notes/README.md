# 📚 Book Notes & Reviews

A full-stack web application that helps users maintain a personal digital library of books they have read. Users can add books, write notes and reviews, give ratings, track reading dates, and organize their reading collection.

## 🚀 Features

- **Add Books:** Add book titles, authors, ISBN numbers, and cover IDs.
- **Personal Reviews:** Write and save notes about each book.
- **Book Ratings:** Rate books from 1 to 5 stars.
- **Reading History:** Record the date you finished reading a book.
- **Update & Delete:** Edit or remove existing book entries.
- **Book Sorting:** Sort books by rating, title, or recently read.
- **Book Covers:** Display book cover images using the Open Library Covers API.
- **Database Integration:** Store book information in PostgreSQL.
- **Responsive Design:** Clean and user-friendly interface for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Node.js | Backend runtime |
| Express.js | Server and routing |
| EJS | Dynamic page rendering |
| PostgreSQL | Database management |
| Axios | API requests |
| Open Library API | Book cover information |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
Book-Notes/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── add.ejs
│   └── edit.ejs
│
├── index.js
├── db.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Saarthak-2000/FULL-STACK-WEB-DEVELOPMENT.git
```

### 2. Navigate to the Project Folder

Open the Book Notes project folder in your terminal.

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure PostgreSQL

- Install and open PostgreSQL.
- Create a database named `book_notes`.
- Execute the following SQL query to create the books table:

```sql
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    isbn VARCHAR(20),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    date_read DATE,
    notes TEXT,
    cover_id VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=book_notes
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
```

Replace `your_postgresql_password` with your own PostgreSQL password.

### 6. Run the Application

Start the development server:

```bash
npm run dev
```

Or run:

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:3000
```

## 📖 How It Works

1. Open the application in your browser.
2. Add a book with its title, author, rating, and reading date.
3. Write personal notes or reviews about the book.
4. View all saved books in your personal library.
5. Edit or delete book records whenever required.
6. Sort your collection by rating, title, or reading date.

## 🌐 API Integration

This project uses the **Open Library Covers API** to display book cover images.

API documentation:

https://openlibrary.org/dev/docs/api/covers

## 🔒 Environment & Security

- Database credentials are stored in the `.env` file.
- The `.env` file is excluded from Git using `.gitignore`.
- `node_modules/` is excluded from version control.
- Parameterized SQL queries should be used to help prevent SQL injection.

## 🎯 Project Objective

The main objective of this project is to develop a practical full-stack web application that combines backend development, database management, API integration, and frontend design to provide users with an organized platform for managing their personal reading history.

## 👨‍💻 Author

**Kaartik Arya**

GitHub: [Saarthak-2000](https://github.com/Saarthak-2000)

---

⭐ If you find this project useful, feel free to explore the repository!
