Go to postgrsql and create a database name book_notes/ book-notes
  and go to schema ad run the query cmd...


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


SELECT * FROM public.books
ORDER BY id ASC 


INSERT INTO books (title, author, isbn, rating, date_read, notes, cover_id)
VALUES
(
    'Atomic Habits',
    'James Clear',
    '9780735211292',
    5,
    '2025-01-15',
    'Small habits can create remarkable changes over time. Focus on improving systems rather than only setting goals.',
    '10521270'
),
(
    'The Psychology of Money',
    'Morgan Housel',
    '9780857197689',
    5,
    '2025-02-20',
    'Financial success depends more on behavior, patience and decision making than on intelligence alone.',
    '11186867'
),
(
    'Deep Work',
    'Cal Newport',
    '9781455586691',
    4,
    '2025-03-10',
    'Concentrated work without distractions helps produce valuable results and improve skills.',
    '8374256'
),
(
    'Rich Dad Poor Dad',
    'Robert T. Kiyosaki',
    '9781612680194',
    4,
    '2025-04-05',
    'The book discusses financial education, assets, liabilities and different ways of thinking about money.',
    '12549830'
),
(
    'Ikigai',
    'Hector Garcia',
    '9780143130727',
    3,
    '2025-05-12',
    'A book about finding meaning, purpose and balance in everyday life.',
    '8275264'
),
(
    'The Alchemist',
    'Paulo Coelho',
    '9780062315007',
    5,
    '2025-06-18',
    'A story about pursuing dreams, listening to yourself and learning through the journey.',
    '14625655'
);




SELECT * FROM books;

SELECT title, author, rating
FROM books
ORDER BY rating DESC;


INSERT INTO books (title, author, rating)
VALUES ('Atomic Habits', 'James Clear', 5);

SELECT title, author, rating
FROM books
ORDER BY rating DESC;

SELECT * FROM public.books
ORDER BY id ASC 



