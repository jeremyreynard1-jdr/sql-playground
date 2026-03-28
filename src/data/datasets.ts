import { DatasetTheme } from './types';

export const datasets: DatasetTheme[] = [
  // ─── 1. Movies ──────────────────────────────────────────────────────
  {
    id: 'movies',
    name: 'Movies & Characters',
    icon: '\uD83C\uDFAC',
    description: 'Explore a database of animated and blockbuster films with their memorable characters.',
    color: 'purple',
    tables: [
      {
        name: 'movies',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'title', type: 'TEXT', description: 'Movie title' },
          { name: 'year', type: 'INTEGER', description: 'Release year (1990-2024)' },
          { name: 'genre', type: 'TEXT', description: 'Animation, Action, Comedy, Drama, or Sci-Fi' },
          { name: 'rating', type: 'REAL', description: 'Audience rating from 1.0 to 10.0' },
          { name: 'box_office_millions', type: 'REAL', description: 'Worldwide box office in millions of dollars' },
          { name: 'studio', type: 'TEXT', description: 'Production studio' },
        ],
      },
      {
        name: 'characters',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'name', type: 'TEXT', description: 'Character name' },
          { name: 'movie_id', type: 'INTEGER', description: 'Foreign key to movies table' },
          { name: 'role', type: 'TEXT', description: 'Hero, Villain, Sidekick, or Mentor' },
          { name: 'species', type: 'TEXT', description: 'Human, Monster, Robot, Animal, or Alien' },
        ],
      },
    ],
    seedSQL: `
CREATE TABLE movies (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  year INTEGER NOT NULL,
  genre TEXT NOT NULL,
  rating REAL NOT NULL,
  box_office_millions REAL NOT NULL,
  studio TEXT NOT NULL
);

CREATE TABLE characters (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  movie_id INTEGER NOT NULL,
  role TEXT NOT NULL,
  species TEXT NOT NULL,
  FOREIGN KEY (movie_id) REFERENCES movies(id)
);

INSERT INTO movies (id, title, year, genre, rating, box_office_millions, studio) VALUES
(1, 'Toy Story', 1995, 'Animation', 8.3, 373.6, 'Pixar'),
(2, 'The Lion King', 1994, 'Animation', 8.5, 968.5, 'Disney'),
(3, 'Monsters Inc', 2001, 'Animation', 8.1, 577.4, 'Pixar'),
(4, 'Finding Nemo', 2003, 'Animation', 8.2, 940.3, 'Pixar'),
(5, 'Shrek', 2001, 'Animation', 7.9, 484.4, 'DreamWorks'),
(6, 'Frozen', 2013, 'Animation', 7.4, 1280.8, 'Disney'),
(7, 'The Dark Knight', 2008, 'Action', 9.0, 1004.6, 'Warner Bros'),
(8, 'Avengers Endgame', 2019, 'Action', 8.4, 2797.5, 'Marvel'),
(9, 'Spirited Away', 2001, 'Animation', 8.6, 395.6, 'Disney'),
(10, 'Up', 2009, 'Animation', 8.3, 735.1, 'Pixar'),
(11, 'The Matrix', 1999, 'Sci-Fi', 8.7, 463.5, 'Warner Bros'),
(12, 'WALL-E', 2008, 'Animation', 8.4, 521.3, 'Pixar'),
(13, 'Shrek 2', 2004, 'Comedy', 7.2, 919.8, 'DreamWorks'),
(14, 'Inception', 2010, 'Sci-Fi', 8.8, 836.8, 'Warner Bros'),
(15, 'Inside Out', 2015, 'Animation', 8.1, 857.6, 'Pixar'),
(16, 'Black Panther', 2018, 'Action', 7.3, 1346.9, 'Marvel'),
(17, 'Ratatouille', 2007, 'Animation', 8.1, 623.7, 'Pixar'),
(18, 'The Incredibles', 2004, 'Animation', 8.0, 631.4, 'Pixar'),
(19, 'Kung Fu Panda', 2008, 'Animation', 7.6, 631.7, 'DreamWorks'),
(20, 'Spider-Man Into the Spider-Verse', 2018, 'Animation', 8.4, 375.5, 'Marvel');

INSERT INTO characters (id, name, movie_id, role, species) VALUES
(1, 'Woody', 1, 'Hero', 'Robot'),
(2, 'Buzz Lightyear', 1, 'Hero', 'Robot'),
(3, 'Simba', 2, 'Hero', 'Animal'),
(4, 'Scar', 2, 'Villain', 'Animal'),
(5, 'Mufasa', 2, 'Mentor', 'Animal'),
(6, 'Sulley', 3, 'Hero', 'Monster'),
(7, 'Mike Wazowski', 3, 'Sidekick', 'Monster'),
(8, 'Randall Boggs', 3, 'Villain', 'Monster'),
(9, 'Nemo', 4, 'Hero', 'Animal'),
(10, 'Marlin', 4, 'Hero', 'Animal'),
(11, 'Dory', 4, 'Sidekick', 'Animal'),
(12, 'Shrek', 5, 'Hero', 'Monster'),
(13, 'Donkey', 5, 'Sidekick', 'Animal'),
(14, 'Lord Farquaad', 5, 'Villain', 'Human'),
(15, 'Elsa', 6, 'Hero', 'Human'),
(16, 'Olaf', 6, 'Sidekick', 'Monster'),
(17, 'Batman', 7, 'Hero', 'Human'),
(18, 'The Joker', 7, 'Villain', 'Human'),
(19, 'Iron Man', 8, 'Hero', 'Human'),
(20, 'Thanos', 8, 'Villain', 'Alien'),
(21, 'Captain America', 8, 'Hero', 'Human'),
(22, 'Chihiro', 9, 'Hero', 'Human'),
(23, 'No-Face', 9, 'Villain', 'Monster'),
(24, 'Carl Fredricksen', 10, 'Hero', 'Human'),
(25, 'Russell', 10, 'Sidekick', 'Human'),
(26, 'Neo', 11, 'Hero', 'Human'),
(27, 'Agent Smith', 11, 'Villain', 'Robot'),
(28, 'Morpheus', 11, 'Mentor', 'Human'),
(29, 'WALL-E', 12, 'Hero', 'Robot'),
(30, 'EVE', 12, 'Hero', 'Robot'),
(31, 'Puss in Boots', 13, 'Hero', 'Animal'),
(32, 'Dom Cobb', 14, 'Hero', 'Human'),
(33, 'Joy', 15, 'Hero', 'Monster'),
(34, 'Sadness', 15, 'Sidekick', 'Monster'),
(35, 'T''Challa', 16, 'Hero', 'Human'),
(36, 'Killmonger', 16, 'Villain', 'Human'),
(37, 'Remy', 17, 'Hero', 'Animal'),
(38, 'Mr. Incredible', 18, 'Hero', 'Human'),
(39, 'Po', 19, 'Hero', 'Animal'),
(40, 'Miles Morales', 20, 'Hero', 'Human');
`,
  },

  // ─── 2. Sports ──────────────────────────────────────────────────────
  {
    id: 'sports',
    name: 'Sports & Matches',
    icon: '\u26BD',
    description: 'Dive into teams, tournaments, and match results from around the world.',
    color: 'green',
    tables: [
      {
        name: 'teams',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'name', type: 'TEXT', description: 'Team or athlete name' },
          { name: 'country', type: 'TEXT', description: 'Country of origin' },
          { name: 'sport', type: 'TEXT', description: 'Soccer, Basketball, Tennis, or Cricket' },
          { name: 'championships', type: 'INTEGER', description: 'Number of major titles won' },
          { name: 'founded_year', type: 'INTEGER', description: 'Year the team was established' },
        ],
      },
      {
        name: 'matches',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'team1_id', type: 'INTEGER', description: 'Foreign key to teams table (home/first team)' },
          { name: 'team2_id', type: 'INTEGER', description: 'Foreign key to teams table (away/second team)' },
          { name: 'team1_score', type: 'INTEGER', description: 'Score of team 1' },
          { name: 'team2_score', type: 'INTEGER', description: 'Score of team 2' },
          { name: 'year', type: 'INTEGER', description: 'Year the match was played' },
          { name: 'tournament', type: 'TEXT', description: 'Tournament name' },
        ],
      },
    ],
    seedSQL: `
CREATE TABLE teams (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  sport TEXT NOT NULL,
  championships INTEGER NOT NULL,
  founded_year INTEGER NOT NULL
);

CREATE TABLE matches (
  id INTEGER PRIMARY KEY,
  team1_id INTEGER NOT NULL,
  team2_id INTEGER NOT NULL,
  team1_score INTEGER NOT NULL,
  team2_score INTEGER NOT NULL,
  year INTEGER NOT NULL,
  tournament TEXT NOT NULL,
  FOREIGN KEY (team1_id) REFERENCES teams(id),
  FOREIGN KEY (team2_id) REFERENCES teams(id)
);

INSERT INTO teams (id, name, country, sport, championships, founded_year) VALUES
(1, 'Real Madrid', 'Spain', 'Soccer', 15, 1902),
(2, 'FC Barcelona', 'Spain', 'Soccer', 5, 1899),
(3, 'Manchester United', 'England', 'Soccer', 3, 1878),
(4, 'Brazil National Team', 'Brazil', 'Soccer', 5, 1914),
(5, 'Argentina National Team', 'Argentina', 'Soccer', 3, 1893),
(6, 'Los Angeles Lakers', 'USA', 'Basketball', 17, 1947),
(7, 'Chicago Bulls', 'USA', 'Basketball', 6, 1966),
(8, 'Golden State Warriors', 'USA', 'Basketball', 7, 1946),
(9, 'Boston Celtics', 'USA', 'Basketball', 18, 1946),
(10, 'Mumbai Indians', 'India', 'Cricket', 5, 2008),
(11, 'Australia Cricket Team', 'Australia', 'Cricket', 6, 1877),
(12, 'India Cricket Team', 'India', 'Cricket', 2, 1932),
(13, 'Bayern Munich', 'Germany', 'Soccer', 6, 1900),
(14, 'AC Milan', 'Italy', 'Soccer', 7, 1899),
(15, 'Miami Heat', 'USA', 'Basketball', 3, 1988);

INSERT INTO matches (id, team1_id, team2_id, team1_score, team2_score, year, tournament) VALUES
(1, 1, 2, 3, 1, 2022, 'Champions League'),
(2, 4, 5, 2, 0, 2002, 'World Cup'),
(3, 6, 7, 108, 95, 1991, 'NBA Finals'),
(4, 3, 1, 1, 3, 2013, 'Champions League'),
(5, 5, 4, 1, 0, 2022, 'World Cup'),
(6, 8, 9, 103, 90, 2022, 'NBA Finals'),
(7, 11, 12, 261, 224, 2003, 'World Cup'),
(8, 2, 3, 2, 0, 2009, 'Champions League'),
(9, 7, 8, 99, 106, 2018, 'NBA Finals'),
(10, 1, 14, 3, 2, 2007, 'Champions League'),
(11, 13, 2, 4, 0, 2013, 'Champions League'),
(12, 6, 15, 102, 96, 2020, 'NBA Finals'),
(13, 4, 5, 3, 3, 2014, 'World Cup'),
(14, 9, 6, 108, 114, 2010, 'NBA Finals'),
(15, 1, 13, 2, 1, 2018, 'Champions League'),
(16, 12, 11, 183, 140, 2011, 'World Cup'),
(17, 3, 2, 0, 2, 2011, 'Champions League'),
(18, 5, 4, 2, 2, 2018, 'World Cup'),
(19, 8, 7, 108, 85, 2017, 'NBA Finals'),
(20, 14, 1, 0, 1, 2016, 'Champions League'),
(21, 6, 9, 87, 91, 2008, 'NBA Finals'),
(22, 2, 13, 3, 0, 2015, 'Champions League'),
(23, 15, 8, 93, 104, 2019, 'NBA Finals'),
(24, 11, 12, 328, 311, 2023, 'World Cup'),
(25, 1, 3, 2, 1, 2003, 'Champions League');
`,
  },

  // ─── 3. Technology ──────────────────────────────────────────────────
  {
    id: 'technology',
    name: 'Tech Products & Reviews',
    icon: '\uD83D\uDCF1',
    description: 'Browse a catalog of tech gadgets and what people think about them.',
    color: 'blue',
    tables: [
      {
        name: 'products',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'name', type: 'TEXT', description: 'Product name' },
          { name: 'brand', type: 'TEXT', description: 'Apple, Samsung, Google, Sony, or Microsoft' },
          { name: 'year', type: 'INTEGER', description: 'Release year (2010-2024)' },
          { name: 'price', type: 'REAL', description: 'Price in US dollars' },
          { name: 'category', type: 'TEXT', description: 'Phone, Laptop, Tablet, Watch, or Console' },
        ],
      },
      {
        name: 'reviews',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'product_id', type: 'INTEGER', description: 'Foreign key to products table' },
          { name: 'reviewer_name', type: 'TEXT', description: 'Name of the reviewer' },
          { name: 'rating', type: 'INTEGER', description: 'Rating from 1 to 5' },
          { name: 'comment', type: 'TEXT', description: 'Short review text' },
        ],
      },
    ],
    seedSQL: `
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  year INTEGER NOT NULL,
  price REAL NOT NULL,
  category TEXT NOT NULL
);

CREATE TABLE reviews (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL,
  reviewer_name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (id, name, brand, year, price, category) VALUES
(1, 'iPhone 15 Pro', 'Apple', 2023, 999.99, 'Phone'),
(2, 'Galaxy S24 Ultra', 'Samsung', 2024, 1299.99, 'Phone'),
(3, 'Pixel 8', 'Google', 2023, 699.99, 'Phone'),
(4, 'MacBook Pro 16', 'Apple', 2023, 2499.99, 'Laptop'),
(5, 'Surface Laptop 5', 'Microsoft', 2022, 1299.99, 'Laptop'),
(6, 'Galaxy Book3 Pro', 'Samsung', 2023, 1449.99, 'Laptop'),
(7, 'iPad Pro 12.9', 'Apple', 2022, 1099.99, 'Tablet'),
(8, 'Galaxy Tab S9', 'Samsung', 2023, 849.99, 'Tablet'),
(9, 'Pixel Tablet', 'Google', 2023, 499.99, 'Tablet'),
(10, 'Apple Watch Ultra 2', 'Apple', 2023, 799.99, 'Watch'),
(11, 'Galaxy Watch 6', 'Samsung', 2023, 329.99, 'Watch'),
(12, 'Pixel Watch 2', 'Google', 2023, 349.99, 'Watch'),
(13, 'PlayStation 5', 'Sony', 2020, 499.99, 'Console'),
(14, 'Xbox Series X', 'Microsoft', 2020, 499.99, 'Console'),
(15, 'Nintendo Switch OLED', 'Sony', 2021, 349.99, 'Console'),
(16, 'MacBook Air M2', 'Apple', 2022, 1199.99, 'Laptop'),
(17, 'Surface Pro 9', 'Microsoft', 2022, 999.99, 'Tablet'),
(18, 'iPhone 14', 'Apple', 2022, 799.99, 'Phone'),
(19, 'Galaxy Z Flip 5', 'Samsung', 2023, 999.99, 'Phone'),
(20, 'Sony WH-1000XM5', 'Sony', 2022, 399.99, 'Watch');

INSERT INTO reviews (id, product_id, reviewer_name, rating, comment) VALUES
(1, 1, 'Alice Chen', 5, 'Best iPhone camera ever, titanium feels premium'),
(2, 1, 'Bob Martinez', 4, 'Great phone but the price keeps going up'),
(3, 2, 'Carol White', 5, 'The S Pen is a game changer for note-taking'),
(4, 2, 'Dave Kim', 4, 'Excellent display but battery could be better'),
(5, 3, 'Emma Garcia', 5, 'Clean Android experience and amazing photos'),
(6, 3, 'Frank Lee', 3, 'Good but missing some features of the Pro model'),
(7, 4, 'Grace Liu', 5, 'M3 chip is blazing fast for video editing'),
(8, 4, 'Henry Park', 5, 'Best laptop I have ever owned hands down'),
(9, 5, 'Iris Jones', 3, 'Nice design but runs a bit warm under load'),
(10, 6, 'Jack Brown', 4, 'Great AMOLED display for the price'),
(11, 7, 'Katie Yang', 5, 'Replaced my laptop entirely with this tablet'),
(12, 7, 'Leo Nguyen', 4, 'Amazing screen but iPadOS still has limitations'),
(13, 8, 'Mia Adams', 4, 'Best Android tablet on the market'),
(14, 9, 'Noah Singh', 3, 'Decent tablet but the dock is underwhelming'),
(15, 10, 'Olivia Patel', 5, 'Survived a week of hiking and diving'),
(16, 10, 'Paul Wilson', 4, 'Battery life is impressive for a smartwatch'),
(17, 11, 'Quinn Taylor', 4, 'Sleek design and great health tracking'),
(18, 12, 'Rachel Davis', 3, 'Nice Fitbit integration but limited apps'),
(19, 13, 'Sam Cooper', 5, 'The SSD loading speeds are incredible'),
(20, 13, 'Tina Evans', 5, 'Best gaming console of this generation'),
(21, 14, 'Uma Shah', 4, 'Game Pass makes this amazing value'),
(22, 14, 'Victor Reyes', 4, 'Powerful hardware but needs more exclusives'),
(23, 15, 'Wendy Clark', 5, 'Perfect for family game nights'),
(24, 15, 'Xavier Diaz', 4, 'OLED screen upgrade is totally worth it'),
(25, 16, 'Yuki Tanaka', 5, 'Impossibly thin and the battery lasts all day'),
(26, 16, 'Zara Ali', 4, 'Fanless design is perfect for quiet work'),
(27, 17, 'Amy Foster', 3, 'Great hardware held back by Windows on ARM'),
(28, 18, 'Ben Russo', 4, 'Still a solid phone a year after launch'),
(29, 18, 'Chloe Lam', 3, 'Not enough upgrades from the iPhone 13'),
(30, 19, 'Derek Okafor', 5, 'The flip form factor is so fun to use'),
(31, 19, 'Elena Volkov', 4, 'Love the design but worried about the crease'),
(32, 20, 'Finn O''Brien', 5, 'Best noise cancellation on the market'),
(33, 20, 'Gina Rossi', 4, 'Incredible sound quality and very comfortable'),
(34, 4, 'Hannah Xu', 4, 'Expensive but the screen is gorgeous'),
(35, 13, 'Ian Murphy', 4, 'Hard to find in stock but worth the wait');
`,
  },

  // ─── 4. Food ────────────────────────────────────────────────────────
  {
    id: 'food',
    name: 'Restaurants & Menus',
    icon: '\uD83C\uDF55',
    description: 'Explore restaurants around the world and their delicious menu items.',
    color: 'orange',
    tables: [
      {
        name: 'restaurants',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'name', type: 'TEXT', description: 'Restaurant name' },
          { name: 'cuisine', type: 'TEXT', description: 'Italian, Japanese, Mexican, Indian, or American' },
          { name: 'city', type: 'TEXT', description: 'City location' },
          { name: 'rating', type: 'REAL', description: 'Rating from 1.0 to 5.0' },
          { name: 'price_range', type: 'TEXT', description: '$, $$, or $$$' },
        ],
      },
      {
        name: 'menu_items',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'restaurant_id', type: 'INTEGER', description: 'Foreign key to restaurants table' },
          { name: 'item_name', type: 'TEXT', description: 'Name of the dish or drink' },
          { name: 'price', type: 'REAL', description: 'Price in US dollars' },
          { name: 'category', type: 'TEXT', description: 'Appetizer, Main, Dessert, or Drink' },
        ],
      },
    ],
    seedSQL: `
CREATE TABLE restaurants (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  cuisine TEXT NOT NULL,
  city TEXT NOT NULL,
  rating REAL NOT NULL,
  price_range TEXT NOT NULL
);

CREATE TABLE menu_items (
  id INTEGER PRIMARY KEY,
  restaurant_id INTEGER NOT NULL,
  item_name TEXT NOT NULL,
  price REAL NOT NULL,
  category TEXT NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

INSERT INTO restaurants (id, name, cuisine, city, rating, price_range) VALUES
(1, 'Bella Notte', 'Italian', 'New York', 4.5, '$$$'),
(2, 'Sakura House', 'Japanese', 'Tokyo', 4.8, '$$'),
(3, 'El Fuego', 'Mexican', 'Los Angeles', 4.2, '$'),
(4, 'Taj Spice', 'Indian', 'London', 4.6, '$$'),
(5, 'The Burger Joint', 'American', 'New York', 4.0, '$'),
(6, 'Trattoria Roma', 'Italian', 'Paris', 4.3, '$$$'),
(7, 'Ramen Lab', 'Japanese', 'New York', 4.4, '$$'),
(8, 'Casa Oaxaca', 'Mexican', 'London', 3.9, '$$'),
(9, 'Mumbai Street Kitchen', 'Indian', 'New York', 4.1, '$'),
(10, 'Smokey BBQ Pit', 'American', 'Los Angeles', 4.3, '$$'),
(11, 'Sushi Master', 'Japanese', 'Paris', 4.7, '$$$'),
(12, 'Nonna''s Kitchen', 'Italian', 'London', 4.4, '$$'),
(13, 'Taco Libre', 'Mexican', 'New York', 3.8, '$'),
(14, 'Curry Palace', 'Indian', 'Tokyo', 4.0, '$$'),
(15, 'Diner Deluxe', 'American', 'Paris', 3.7, '$');

INSERT INTO menu_items (id, restaurant_id, item_name, price, category) VALUES
(1, 1, 'Truffle Risotto', 28.50, 'Main'),
(2, 1, 'Bruschetta Trio', 14.00, 'Appetizer'),
(3, 1, 'Tiramisu', 12.00, 'Dessert'),
(4, 2, 'Omakase Sushi Set', 45.00, 'Main'),
(5, 2, 'Edamame', 5.50, 'Appetizer'),
(6, 2, 'Matcha Ice Cream', 7.00, 'Dessert'),
(7, 2, 'Sake Flight', 18.00, 'Drink'),
(8, 3, 'Street Tacos', 8.99, 'Main'),
(9, 3, 'Guacamole and Chips', 6.50, 'Appetizer'),
(10, 3, 'Churros', 5.00, 'Dessert'),
(11, 3, 'Horchata', 3.50, 'Drink'),
(12, 4, 'Butter Chicken', 16.99, 'Main'),
(13, 4, 'Samosa Platter', 8.50, 'Appetizer'),
(14, 4, 'Gulab Jamun', 6.00, 'Dessert'),
(15, 4, 'Mango Lassi', 4.50, 'Drink'),
(16, 5, 'Classic Cheeseburger', 11.99, 'Main'),
(17, 5, 'Onion Rings', 6.50, 'Appetizer'),
(18, 5, 'Milkshake', 5.99, 'Drink'),
(19, 6, 'Lobster Linguine', 34.00, 'Main'),
(20, 6, 'Caprese Salad', 15.00, 'Appetizer'),
(21, 6, 'Panna Cotta', 11.00, 'Dessert'),
(22, 7, 'Tonkotsu Ramen', 16.00, 'Main'),
(23, 7, 'Gyoza', 9.00, 'Appetizer'),
(24, 7, 'Green Tea Latte', 5.50, 'Drink'),
(25, 8, 'Burrito Bowl', 13.50, 'Main'),
(26, 8, 'Nachos Supreme', 10.00, 'Appetizer'),
(27, 8, 'Tres Leches Cake', 7.50, 'Dessert'),
(28, 9, 'Chicken Tikka Masala', 12.99, 'Main'),
(29, 9, 'Pakora Basket', 6.00, 'Appetizer'),
(30, 9, 'Chai Tea', 3.00, 'Drink'),
(31, 10, 'Brisket Plate', 19.99, 'Main'),
(32, 10, 'Coleslaw', 4.50, 'Appetizer'),
(33, 10, 'Pecan Pie', 8.00, 'Dessert'),
(34, 11, 'Chef''s Special Nigiri', 52.00, 'Main'),
(35, 11, 'Miso Soup', 6.00, 'Appetizer'),
(36, 12, 'Margherita Pizza', 14.50, 'Main'),
(37, 12, 'Minestrone Soup', 8.00, 'Appetizer'),
(38, 13, 'Fish Tacos', 9.99, 'Main'),
(39, 14, 'Lamb Biryani', 15.50, 'Main'),
(40, 15, 'Pancake Stack', 10.99, 'Main');
`,
  },

  // ─── 5. Music ───────────────────────────────────────────────────────
  {
    id: 'music',
    name: 'Artists & Songs',
    icon: '\uD83C\uDFB5',
    description: 'Query a music database of artists, albums, and streaming numbers.',
    color: 'pink',
    tables: [
      {
        name: 'artists',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'name', type: 'TEXT', description: 'Artist or band name' },
          { name: 'genre', type: 'TEXT', description: 'Pop, Rock, Hip-Hop, R&B, Country, or Electronic' },
          { name: 'country', type: 'TEXT', description: 'Country of origin' },
          { name: 'debut_year', type: 'INTEGER', description: 'Year they debuted' },
          { name: 'monthly_listeners_millions', type: 'REAL', description: 'Monthly listeners in millions' },
        ],
      },
      {
        name: 'songs',
        columns: [
          { name: 'id', type: 'INTEGER', description: 'Primary key' },
          { name: 'title', type: 'TEXT', description: 'Song title' },
          { name: 'artist_id', type: 'INTEGER', description: 'Foreign key to artists table' },
          { name: 'year', type: 'INTEGER', description: 'Release year' },
          { name: 'streams_millions', type: 'REAL', description: 'Total streams in millions' },
          { name: 'album', type: 'TEXT', description: 'Album name' },
        ],
      },
    ],
    seedSQL: `
CREATE TABLE artists (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  genre TEXT NOT NULL,
  country TEXT NOT NULL,
  debut_year INTEGER NOT NULL,
  monthly_listeners_millions REAL NOT NULL
);

CREATE TABLE songs (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  artist_id INTEGER NOT NULL,
  year INTEGER NOT NULL,
  streams_millions REAL NOT NULL,
  album TEXT NOT NULL,
  FOREIGN KEY (artist_id) REFERENCES artists(id)
);

INSERT INTO artists (id, name, genre, country, debut_year, monthly_listeners_millions) VALUES
(1, 'Taylor Swift', 'Pop', 'USA', 2006, 82.4),
(2, 'Drake', 'Hip-Hop', 'Canada', 2006, 73.1),
(3, 'Bad Bunny', 'Hip-Hop', 'Puerto Rico', 2016, 62.5),
(4, 'The Weeknd', 'R&B', 'Canada', 2010, 75.8),
(5, 'BTS', 'Pop', 'South Korea', 2013, 42.3),
(6, 'Ed Sheeran', 'Pop', 'England', 2011, 68.9),
(7, 'Billie Eilish', 'Pop', 'USA', 2015, 55.2),
(8, 'Kendrick Lamar', 'Hip-Hop', 'USA', 2004, 48.6),
(9, 'Dua Lipa', 'Pop', 'England', 2015, 58.3),
(10, 'Arctic Monkeys', 'Rock', 'England', 2002, 38.7),
(11, 'Morgan Wallen', 'Country', 'USA', 2016, 52.1),
(12, 'Calvin Harris', 'Electronic', 'Scotland', 2007, 33.5),
(13, 'Adele', 'Pop', 'England', 2008, 45.9),
(14, 'Post Malone', 'Hip-Hop', 'USA', 2015, 51.7),
(15, 'Coldplay', 'Rock', 'England', 1996, 57.2);

INSERT INTO songs (id, title, artist_id, year, streams_millions, album) VALUES
(1, 'Anti-Hero', 1, 2022, 1823.5, 'Midnights'),
(2, 'Cruel Summer', 1, 2019, 2450.3, 'Lover'),
(3, 'Shake It Off', 1, 2014, 3100.7, ' 1989'),
(4, 'God''s Plan', 2, 2018, 2810.4, 'Scorpion'),
(5, 'One Dance', 2, 2016, 2900.1, 'Views'),
(6, 'Hotline Bling', 2, 2015, 2180.6, 'Views'),
(7, 'Dakiti', 3, 2020, 2100.3, 'El Ultimo Tour Del Mundo'),
(8, 'Titi Me Pregunto', 3, 2022, 1750.8, 'Un Verano Sin Ti'),
(9, 'Blinding Lights', 4, 2020, 3850.2, 'After Hours'),
(10, 'Starboy', 4, 2016, 2700.4, 'Starboy'),
(11, 'Save Your Tears', 4, 2020, 2200.9, 'After Hours'),
(12, 'Dynamite', 5, 2020, 1680.5, 'BE'),
(13, 'Butter', 5, 2021, 1520.3, 'Butter'),
(14, 'Shape of You', 6, 2017, 3600.8, 'Divide'),
(15, 'Perfect', 6, 2017, 2950.6, 'Divide'),
(16, 'Bad Guy', 7, 2019, 2450.1, 'When We All Fall Asleep Where Do We Go'),
(17, 'Lovely', 7, 2018, 2100.7, 'Lovely'),
(18, 'HUMBLE', 8, 2017, 2100.4, 'DAMN'),
(19, 'Money Trees', 8, 2012, 1420.3, 'Good Kid M.A.A.D City'),
(20, 'Levitating', 9, 2020, 2600.5, 'Future Nostalgia'),
(21, 'Don''t Start Now', 9, 2019, 2350.8, 'Future Nostalgia'),
(22, 'Do I Wanna Know', 10, 2013, 1850.6, 'AM'),
(23, 'R U Mine', 10, 2012, 1200.4, 'AM'),
(24, 'Last Night', 11, 2023, 1650.9, 'One Thing at a Time'),
(25, 'Whiskey Glasses', 11, 2018, 1100.2, 'If I Know Me'),
(26, 'Summer', 12, 2014, 1380.5, 'Motion'),
(27, 'Feel So Close', 12, 2011, 1150.3, '18 Months'),
(28, 'Someone Like You', 13, 2011, 2800.7, '21'),
(29, 'Rolling in the Deep', 13, 2010, 3050.4, '21'),
(30, 'Easy On Me', 13, 2021, 1900.6, '30'),
(31, 'Rockstar', 14, 2017, 2600.3, 'Beerbongs and Bentleys'),
(32, 'Sunflower', 14, 2018, 2950.8, 'Hollywood''s Bleeding'),
(33, 'Yellow', 15, 2000, 1750.2, 'Parachutes'),
(34, 'Fix You', 15, 2005, 2100.9, 'X&Y'),
(35, 'Viva la Vida', 15, 2008, 2350.5, 'Viva la Vida');
`,
  },
];
