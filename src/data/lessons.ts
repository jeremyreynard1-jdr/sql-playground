import { Lesson, Challenge } from './types';

export type { Challenge, Lesson };

export const lessons: Lesson[] = [
  // ─── Lesson 1: SELECT * FROM ─────────────────────────────────────────
  {
    id: 1,
    title: 'See Everything',
    concept: 'SELECT * FROM',
    explanation:
      'The simplest way to look at data in a table is SELECT * FROM table_name. The asterisk (*) is a wildcard that means "all columns." This returns every row and every column in the table so you can see everything at once.',
    syntax: 'SELECT * FROM table_name;',
    challenges: [
      {
        id: '1-1',
        prompt: {
          movies: 'Let\'s see what movies we have! Show all the data in the movies table.',
          sports: 'Time to scout the competition! Show all the data in the teams table.',
          technology: 'What gadgets are in stock? Show all the data in the products table.',
          food: 'Let\'s browse every restaurant in town! Show all the data in the restaurants table.',
          music: 'Who\'s on stage? Show all the data in the artists table.',
        },
        hints: [
          'Use SELECT * to grab every column.',
          'The table name goes after FROM.',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM movies;',
          sports: 'SELECT * FROM teams;',
          technology: 'SELECT * FROM products;',
          food: 'SELECT * FROM restaurants;',
          music: 'SELECT * FROM artists;',
        },
        validationMode: 'result-match',
      },
      {
        id: '1-2',
        prompt: {
          movies: 'Now let\'s meet the characters! Show everything in the characters table.',
          sports: 'Let\'s look at the match history! Show everything in the matches table.',
          technology: 'What are people saying? Show everything in the reviews table.',
          food: 'What\'s on the menu? Show everything in the menu_items table.',
          music: 'Let\'s hear the hits! Show everything in the songs table.',
        },
        hints: [
          'Same pattern as before: SELECT * FROM ...',
          'Use the name of the second table this time.',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM characters;',
          sports: 'SELECT * FROM matches;',
          technology: 'SELECT * FROM reviews;',
          food: 'SELECT * FROM menu_items;',
          music: 'SELECT * FROM songs;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 2: SELECT Specific Columns ───────────────────────────────
  {
    id: 2,
    title: 'Pick Your Columns',
    concept: 'SELECT specific columns',
    explanation:
      'You don\'t always need every column. Instead of *, list just the columns you want separated by commas. This keeps your results clean and focused: SELECT column1, column2 FROM table_name.',
    syntax: 'SELECT column1, column2 FROM table_name;',
    challenges: [
      {
        id: '2-1',
        prompt: {
          movies: 'Show just the title and year for every movie.',
          sports: 'Show just the name and founded_year for every team.',
          technology: 'Show just the name and year for every product.',
          food: 'Show just the name and city for every restaurant.',
          music: 'Show just the name and debut_year for every artist.',
        },
        hints: [
          'Replace * with the column names you want, separated by commas.',
          'You only need two columns this time.',
        ],
        expectedQueries: {
          movies: 'SELECT title, year FROM movies;',
          sports: 'SELECT name, founded_year FROM teams;',
          technology: 'SELECT name, year FROM products;',
          food: 'SELECT name, city FROM restaurants;',
          music: 'SELECT name, debut_year FROM artists;',
        },
        validationMode: 'result-match',
      },
      {
        id: '2-2',
        prompt: {
          movies: 'I\'m curious about budgets. Show each movie\'s title and box_office_millions.',
          sports: 'How decorated are these teams? Show each team\'s name and championships.',
          technology: 'How much do things cost? Show each product\'s name and price.',
          food: 'What kind of food is out there? Show each restaurant\'s name and cuisine.',
          music: 'How popular are these artists? Show each artist\'s name and monthly_listeners_millions.',
        },
        hints: [
          'List two columns after SELECT.',
          'Check the table schema if you\'re unsure of the exact column name.',
        ],
        expectedQueries: {
          movies: 'SELECT title, box_office_millions FROM movies;',
          sports: 'SELECT name, championships FROM teams;',
          technology: 'SELECT name, price FROM products;',
          food: 'SELECT name, cuisine FROM restaurants;',
          music: 'SELECT name, monthly_listeners_millions FROM artists;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 3: WHERE Clause ──────────────────────────────────────────
  {
    id: 3,
    title: 'Filter Your Data',
    concept: 'WHERE clause',
    explanation:
      'The WHERE clause lets you filter rows so you only see what matches a condition. You can use = for exact matches, > and < for comparisons, >= and <= for inclusive ranges, and != to exclude values.',
    syntax: 'SELECT * FROM table_name WHERE condition;',
    challenges: [
      {
        id: '3-1',
        prompt: {
          movies: 'Find all the Animation movies. Filter where genre equals \'Animation\'.',
          sports: 'Which teams play Soccer? Filter where sport equals \'Soccer\'.',
          technology: 'Show only the Laptops. Filter where category equals \'Laptop\'.',
          food: 'I\'m craving Italian! Filter restaurants where cuisine equals \'Italian\'.',
          music: 'Show me the Pop artists. Filter where genre equals \'Pop\'.',
        },
        hints: [
          'Add a WHERE clause after FROM.',
          'Text values need to be wrapped in single quotes: \'value\'.',
        ],
        expectedQueries: {
          movies: "SELECT * FROM movies WHERE genre = 'Animation';",
          sports: "SELECT * FROM teams WHERE sport = 'Soccer';",
          technology: "SELECT * FROM products WHERE category = 'Laptop';",
          food: "SELECT * FROM restaurants WHERE cuisine = 'Italian';",
          music: "SELECT * FROM artists WHERE genre = 'Pop';",
        },
        validationMode: 'result-match',
      },
      {
        id: '3-2',
        prompt: {
          movies: 'Which movies came out after 2015? Filter by year > 2015.',
          sports: 'Find the dynasty teams! Which teams have more than 5 championships?',
          technology: 'Show me the premium products that cost more than 1000.',
          food: 'Only the best! Find restaurants with a rating above 4.',
          music: 'Who\'s blowing up? Find artists with more than 50 monthly_listeners_millions.',
        },
        hints: [
          'Use > for "greater than" comparisons.',
          'Numbers don\'t need quotes around them.',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM movies WHERE year > 2015;',
          sports: 'SELECT * FROM teams WHERE championships > 5;',
          technology: 'SELECT * FROM products WHERE price > 1000;',
          food: 'SELECT * FROM restaurants WHERE rating > 4;',
          music: 'SELECT * FROM artists WHERE monthly_listeners_millions > 50;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 4: AND / OR ──────────────────────────────────────────────
  {
    id: 4,
    title: 'Combine Conditions',
    concept: 'AND / OR operators',
    explanation:
      'You can combine multiple conditions in your WHERE clause. AND means both conditions must be true. OR means at least one must be true. This lets you build powerful, precise filters.',
    syntax: 'SELECT * FROM table_name WHERE condition1 AND condition2;',
    challenges: [
      {
        id: '4-1',
        prompt: {
          movies: 'Find Action movies that made more than 500 million at the box office.',
          sports: 'Find Soccer teams that have won more than 3 championships.',
          technology: 'Find Laptops that cost less than 1500.',
          food: 'Find Italian restaurants with a rating above 4.',
          music: 'Find Pop artists who debuted after 2010.',
        },
        hints: [
          'Use AND to require both conditions at once.',
          'Put each condition on either side of AND.',
        ],
        expectedQueries: {
          movies: "SELECT * FROM movies WHERE genre = 'Action' AND box_office_millions > 500;",
          sports: "SELECT * FROM teams WHERE sport = 'Soccer' AND championships > 3;",
          technology: "SELECT * FROM products WHERE category = 'Laptop' AND price < 1500;",
          food: "SELECT * FROM restaurants WHERE cuisine = 'Italian' AND rating > 4;",
          music: "SELECT * FROM artists WHERE genre = 'Pop' AND debut_year > 2010;",
        },
        validationMode: 'result-match',
      },
      {
        id: '4-2',
        prompt: {
          movies: 'Show movies that are either Comedy or Animation.',
          sports: 'Show teams that play either Basketball or Soccer.',
          technology: 'Show products that are either a Phone or a Tablet.',
          food: 'Show restaurants that serve either Japanese or Mexican food.',
          music: 'Show artists whose genre is either Rock or Hip-Hop.',
        },
        hints: [
          'Use OR between two conditions.',
          'Each condition needs the full comparison: column = \'value\'.',
        ],
        expectedQueries: {
          movies: "SELECT * FROM movies WHERE genre = 'Comedy' OR genre = 'Animation';",
          sports: "SELECT * FROM teams WHERE sport = 'Basketball' OR sport = 'Soccer';",
          technology: "SELECT * FROM products WHERE category = 'Phone' OR category = 'Tablet';",
          food: "SELECT * FROM restaurants WHERE cuisine = 'Japanese' OR cuisine = 'Mexican';",
          music: "SELECT * FROM artists WHERE genre = 'Rock' OR genre = 'Hip-Hop';",
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 5: ORDER BY ──────────────────────────────────────────────
  {
    id: 5,
    title: 'Sort Your Results',
    concept: 'ORDER BY',
    explanation:
      'ORDER BY sorts your results by a column. By default it sorts in ascending order (smallest to largest, A to Z). Add DESC to flip it to descending order (largest to smallest, Z to A).',
    syntax: 'SELECT * FROM table_name ORDER BY column DESC;',
    challenges: [
      {
        id: '5-1',
        prompt: {
          movies: 'Show all movies sorted by rating from highest to lowest.',
          sports: 'Rank all teams by championships from most to fewest.',
          technology: 'Show all products sorted from most expensive to cheapest.',
          food: 'Rank restaurants by rating from best to worst.',
          music: 'Rank artists by monthly_listeners_millions from highest to lowest.',
        },
        hints: [
          'Add ORDER BY column_name at the end of your query.',
          'Use DESC for descending (highest first).',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM movies ORDER BY rating DESC;',
          sports: 'SELECT * FROM teams ORDER BY championships DESC;',
          technology: 'SELECT * FROM products ORDER BY price DESC;',
          food: 'SELECT * FROM restaurants ORDER BY rating DESC;',
          music: 'SELECT * FROM artists ORDER BY monthly_listeners_millions DESC;',
        },
        validationMode: 'result-match',
      },
      {
        id: '5-2',
        prompt: {
          movies: 'Show each movie\'s title and year, sorted from oldest to newest.',
          sports: 'Show each team\'s name and founded_year, sorted from earliest to latest.',
          technology: 'Show each product\'s name and year, sorted from oldest to newest.',
          food: 'Show each restaurant\'s name and rating, sorted from lowest to highest rating.',
          music: 'Show each artist\'s name and debut_year, sorted from earliest to latest.',
        },
        hints: [
          'Select specific columns and add ORDER BY at the end.',
          'ASC is the default sort order (ascending), so you can just omit it.',
        ],
        expectedQueries: {
          movies: 'SELECT title, year FROM movies ORDER BY year ASC;',
          sports: 'SELECT name, founded_year FROM teams ORDER BY founded_year ASC;',
          technology: 'SELECT name, year FROM products ORDER BY year ASC;',
          food: 'SELECT name, rating FROM restaurants ORDER BY rating ASC;',
          music: 'SELECT name, debut_year FROM artists ORDER BY debut_year ASC;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 6: LIMIT ─────────────────────────────────────────────────
  {
    id: 6,
    title: 'Just the Top Results',
    concept: 'LIMIT',
    explanation:
      'LIMIT restricts how many rows are returned. It\'s especially powerful when combined with ORDER BY: sort the data, then take just the top N results. Think of it as a "Top 5" or "Top 10" list maker.',
    syntax: 'SELECT * FROM table_name ORDER BY column DESC LIMIT n;',
    challenges: [
      {
        id: '6-1',
        prompt: {
          movies: 'What are the top 5 highest-rated movies?',
          sports: 'Which 5 teams have the most championships?',
          technology: 'What are the 5 most expensive products?',
          food: 'What are the top 5 highest-rated restaurants?',
          music: 'Who are the 5 most-listened-to artists?',
        },
        hints: [
          'First ORDER BY the right column DESC, then add LIMIT 5.',
          'LIMIT always goes at the very end of the query.',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM movies ORDER BY rating DESC LIMIT 5;',
          sports: 'SELECT * FROM teams ORDER BY championships DESC LIMIT 5;',
          technology: 'SELECT * FROM products ORDER BY price DESC LIMIT 5;',
          food: 'SELECT * FROM restaurants ORDER BY rating DESC LIMIT 5;',
          music: 'SELECT * FROM artists ORDER BY monthly_listeners_millions DESC LIMIT 5;',
        },
        validationMode: 'result-match',
      },
      {
        id: '6-2',
        prompt: {
          movies: 'Show the 3 most recent movies (by year).',
          sports: 'Show the 3 most recently founded teams.',
          technology: 'Show the 3 newest products (by year).',
          food: 'Show the 3 restaurants with the lowest price_range.',
          music: 'Show the 3 artists who debuted most recently.',
        },
        hints: [
          'ORDER BY the date/year column in DESC order for "most recent."',
          'Then LIMIT 3 to grab only the top three.',
        ],
        expectedQueries: {
          movies: 'SELECT * FROM movies ORDER BY year DESC LIMIT 3;',
          sports: 'SELECT * FROM teams ORDER BY founded_year DESC LIMIT 3;',
          technology: 'SELECT * FROM products ORDER BY year DESC LIMIT 3;',
          food: 'SELECT * FROM restaurants ORDER BY price_range ASC LIMIT 3;',
          music: 'SELECT * FROM artists ORDER BY debut_year DESC LIMIT 3;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 7: COUNT, SUM, AVG ───────────────────────────────────────
  {
    id: 7,
    title: 'Crunch the Numbers',
    concept: 'Aggregate functions: COUNT, SUM, AVG',
    explanation:
      'Aggregate functions calculate a single value from many rows. COUNT(*) counts how many rows there are. AVG(column) computes the average. SUM(column) adds everything up. They collapse your table into one summary row.',
    syntax: 'SELECT COUNT(*) FROM table_name;',
    challenges: [
      {
        id: '7-1',
        prompt: {
          movies: 'How many movies are in the database? Count them all.',
          sports: 'How many teams are in the database? Count them all.',
          technology: 'How many products are in the database? Count them all.',
          food: 'How many restaurants are in the database? Count them all.',
          music: 'How many artists are in the database? Count them all.',
        },
        hints: [
          'Use COUNT(*) to count every row.',
          'No WHERE clause needed here, just count everything.',
        ],
        expectedQueries: {
          movies: 'SELECT COUNT(*) FROM movies;',
          sports: 'SELECT COUNT(*) FROM teams;',
          technology: 'SELECT COUNT(*) FROM products;',
          food: 'SELECT COUNT(*) FROM restaurants;',
          music: 'SELECT COUNT(*) FROM artists;',
        },
        validationMode: 'result-match',
      },
      {
        id: '7-2',
        prompt: {
          movies: 'What\'s the average rating across all movies?',
          sports: 'What\'s the average number of championships per team?',
          technology: 'What\'s the average price of all products?',
          food: 'What\'s the average restaurant rating?',
          music: 'What\'s the average monthly_listeners_millions across all artists?',
        },
        hints: [
          'Use AVG(column_name) in your SELECT.',
          'Replace * with the AVG function.',
        ],
        expectedQueries: {
          movies: 'SELECT AVG(rating) FROM movies;',
          sports: 'SELECT AVG(championships) FROM teams;',
          technology: 'SELECT AVG(price) FROM products;',
          food: 'SELECT AVG(rating) FROM restaurants;',
          music: 'SELECT AVG(monthly_listeners_millions) FROM artists;',
        },
        validationMode: 'result-match',
      },
      {
        id: '7-3',
        prompt: {
          movies: 'What\'s the total box office earnings of all movies combined?',
          sports: 'What\'s the total number of championships won across all teams?',
          technology: 'What\'s the total value if you bought one of every product?',
          food: 'What\'s the total of all restaurant ratings added together?',
          music: 'What\'s the total monthly_listeners_millions across all artists?',
        },
        hints: [
          'Use SUM(column_name) to add up a column.',
          'SUM works just like AVG but adds instead of averaging.',
        ],
        expectedQueries: {
          movies: 'SELECT SUM(box_office_millions) FROM movies;',
          sports: 'SELECT SUM(championships) FROM teams;',
          technology: 'SELECT SUM(price) FROM products;',
          food: 'SELECT SUM(rating) FROM restaurants;',
          music: 'SELECT SUM(monthly_listeners_millions) FROM artists;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 8: GROUP BY ──────────────────────────────────────────────
  {
    id: 8,
    title: 'Group and Summarize',
    concept: 'GROUP BY',
    explanation:
      'GROUP BY collects rows that share a value into groups, then lets you run aggregate functions on each group separately. For example, you can count how many movies exist per genre or find the average price per category.',
    syntax: 'SELECT column, COUNT(*) FROM table_name GROUP BY column;',
    challenges: [
      {
        id: '8-1',
        prompt: {
          movies: 'How many movies are there in each genre? Group and count them.',
          sports: 'How many teams play each sport? Group and count them.',
          technology: 'How many products are in each category? Group and count them.',
          food: 'How many restaurants serve each cuisine? Group and count them.',
          music: 'How many artists are in each genre? Group and count them.',
        },
        hints: [
          'SELECT the category column and COUNT(*), then GROUP BY that column.',
          'The column you GROUP BY should also appear in your SELECT.',
        ],
        expectedQueries: {
          movies: 'SELECT genre, COUNT(*) FROM movies GROUP BY genre;',
          sports: 'SELECT sport, COUNT(*) FROM teams GROUP BY sport;',
          technology: 'SELECT category, COUNT(*) FROM products GROUP BY category;',
          food: 'SELECT cuisine, COUNT(*) FROM restaurants GROUP BY cuisine;',
          music: 'SELECT genre, COUNT(*) FROM artists GROUP BY genre;',
        },
        validationMode: 'result-match',
      },
      {
        id: '8-2',
        prompt: {
          movies: 'What\'s the average rating for each genre?',
          sports: 'What\'s the average number of championships per sport?',
          technology: 'What\'s the average price in each category?',
          food: 'What\'s the average rating for each cuisine?',
          music: 'What\'s the average monthly_listeners_millions per genre?',
        },
        hints: [
          'Use AVG(column) alongside your group column.',
          'GROUP BY the category, SELECT the category and the AVG.',
        ],
        expectedQueries: {
          movies: 'SELECT genre, AVG(rating) FROM movies GROUP BY genre;',
          sports: 'SELECT sport, AVG(championships) FROM teams GROUP BY sport;',
          technology: 'SELECT category, AVG(price) FROM products GROUP BY category;',
          food: 'SELECT cuisine, AVG(rating) FROM restaurants GROUP BY cuisine;',
          music: 'SELECT genre, AVG(monthly_listeners_millions) FROM artists GROUP BY genre;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 9: HAVING ────────────────────────────────────────────────
  {
    id: 9,
    title: 'Filter Your Groups',
    concept: 'HAVING',
    explanation:
      'HAVING is like WHERE, but it filters groups instead of individual rows. Use it after GROUP BY to keep only the groups that meet a condition. For example, show only genres that have more than 3 movies.',
    syntax:
      'SELECT column, COUNT(*) FROM table_name GROUP BY column HAVING COUNT(*) > n;',
    challenges: [
      {
        id: '9-1',
        prompt: {
          movies: 'Which genres have more than 2 movies? Show the genre and count.',
          sports: 'Which sports have more than 2 teams? Show the sport and count.',
          technology: 'Which categories have more than 2 products? Show the category and count.',
          food: 'Which cuisines have more than 2 restaurants? Show the cuisine and count.',
          music: 'Which genres have more than 2 artists? Show the genre and count.',
        },
        hints: [
          'First GROUP BY, then add HAVING with your condition.',
          'HAVING works on the aggregated result (like COUNT(*) > 2).',
        ],
        expectedQueries: {
          movies:
            'SELECT genre, COUNT(*) FROM movies GROUP BY genre HAVING COUNT(*) > 2;',
          sports:
            'SELECT sport, COUNT(*) FROM teams GROUP BY sport HAVING COUNT(*) > 2;',
          technology:
            'SELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 2;',
          food:
            'SELECT cuisine, COUNT(*) FROM restaurants GROUP BY cuisine HAVING COUNT(*) > 2;',
          music:
            'SELECT genre, COUNT(*) FROM artists GROUP BY genre HAVING COUNT(*) > 2;',
        },
        validationMode: 'result-match',
      },
      {
        id: '9-2',
        prompt: {
          movies: 'Which genres have an average rating above 7.5? Show the genre and its average rating.',
          sports: 'Which sports have an average of more than 3 championships per team? Show the sport and average.',
          technology: 'Which categories have an average price above 500? Show the category and average price.',
          food: 'Which cuisines have an average rating above 4? Show the cuisine and average rating.',
          music: 'Which genres average more than 40 monthly_listeners_millions? Show the genre and average.',
        },
        hints: [
          'Use HAVING with AVG() instead of COUNT().',
          'You can use AVG(column) in both SELECT and HAVING.',
        ],
        expectedQueries: {
          movies:
            'SELECT genre, AVG(rating) FROM movies GROUP BY genre HAVING AVG(rating) > 7.5;',
          sports:
            'SELECT sport, AVG(championships) FROM teams GROUP BY sport HAVING AVG(championships) > 3;',
          technology:
            'SELECT category, AVG(price) FROM products GROUP BY category HAVING AVG(price) > 500;',
          food:
            'SELECT cuisine, AVG(rating) FROM restaurants GROUP BY cuisine HAVING AVG(rating) > 4;',
          music:
            'SELECT genre, AVG(monthly_listeners_millions) FROM artists GROUP BY genre HAVING AVG(monthly_listeners_millions) > 40;',
        },
        validationMode: 'result-match',
      },
    ],
  },

  // ─── Lesson 10: JOIN ─────────────────────────────────────────────────
  {
    id: 10,
    title: 'Connect Your Tables',
    concept: 'JOIN',
    explanation:
      'JOIN combines rows from two tables based on a related column, usually a foreign key. This is how you connect data that lives in separate tables. For example, you can see each movie alongside its characters or each product with its reviews.',
    syntax:
      'SELECT * FROM table1 JOIN table2 ON table1.id = table2.foreign_key;',
    challenges: [
      {
        id: '10-1',
        prompt: {
          movies: 'Join the movies and characters tables so you can see which characters belong to which movie.',
          sports: 'Join the teams and matches tables using team1_id so you can see which team played as team 1 in each match.',
          technology: 'Join the products and reviews tables to see which reviews belong to which product.',
          food: 'Join the restaurants and menu_items tables to see which items belong to which restaurant.',
          music: 'Join the artists and songs tables to see which songs belong to which artist.',
        },
        hints: [
          'Use JOIN ... ON to connect the two tables.',
          'Match the primary key (id) of one table to the foreign key in the other.',
        ],
        expectedQueries: {
          movies:
            'SELECT * FROM movies JOIN characters ON movies.id = characters.movie_id;',
          sports:
            'SELECT * FROM teams JOIN matches ON teams.id = matches.team1_id;',
          technology:
            'SELECT * FROM products JOIN reviews ON products.id = reviews.product_id;',
          food:
            'SELECT * FROM restaurants JOIN menu_items ON restaurants.id = menu_items.restaurant_id;',
          music:
            'SELECT * FROM artists JOIN songs ON artists.id = songs.artist_id;',
        },
        validationMode: 'result-match',
      },
      {
        id: '10-2',
        prompt: {
          movies: 'Join movies and characters, but only show characters from Animation movies.',
          sports: 'Join teams and matches (on team1_id), but only show matches from the year 2023.',
          technology: 'Join products and reviews, but only show reviews for products in the Laptop category.',
          food: 'Join restaurants and menu_items, but only show items from Italian restaurants.',
          music: 'Join artists and songs, but only show songs by Pop artists.',
        },
        hints: [
          'After your JOIN ... ON, add a WHERE clause to filter.',
          'You can reference columns from either table in the WHERE clause.',
        ],
        expectedQueries: {
          movies:
            "SELECT * FROM movies JOIN characters ON movies.id = characters.movie_id WHERE movies.genre = 'Animation';",
          sports:
            'SELECT * FROM teams JOIN matches ON teams.id = matches.team1_id WHERE matches.year = 2023;',
          technology:
            "SELECT * FROM products JOIN reviews ON products.id = reviews.product_id WHERE products.category = 'Laptop';",
          food:
            "SELECT * FROM restaurants JOIN menu_items ON restaurants.id = menu_items.restaurant_id WHERE restaurants.cuisine = 'Italian';",
          music:
            "SELECT * FROM artists JOIN songs ON artists.id = songs.artist_id WHERE artists.genre = 'Pop';",
        },
        validationMode: 'result-match',
      },
      {
        id: '10-3',
        prompt: {
          movies: 'For each movie, count how many characters it has. Show the movie title and the count.',
          sports: 'For each team (as team1), count how many matches they played. Show the team name and the count.',
          technology: 'For each product, count how many reviews it has. Show the product name and the count.',
          food: 'For each restaurant, count how many menu items it has. Show the restaurant name and the count.',
          music: 'For each artist, count how many songs they have. Show the artist name and the count.',
        },
        hints: [
          'JOIN the tables, then GROUP BY the name or title column.',
          'Use COUNT(*) to count related rows in each group.',
        ],
        expectedQueries: {
          movies:
            'SELECT movies.title, COUNT(*) FROM movies JOIN characters ON movies.id = characters.movie_id GROUP BY movies.title;',
          sports:
            'SELECT teams.name, COUNT(*) FROM teams JOIN matches ON teams.id = matches.team1_id GROUP BY teams.name;',
          technology:
            'SELECT products.name, COUNT(*) FROM products JOIN reviews ON products.id = reviews.product_id GROUP BY products.name;',
          food:
            'SELECT restaurants.name, COUNT(*) FROM restaurants JOIN menu_items ON restaurants.id = menu_items.restaurant_id GROUP BY restaurants.name;',
          music:
            'SELECT artists.name, COUNT(*) FROM artists JOIN songs ON artists.id = songs.artist_id GROUP BY artists.name;',
        },
        validationMode: 'result-match',
      },
    ],
  },
];
