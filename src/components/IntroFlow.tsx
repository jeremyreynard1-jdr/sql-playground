'use client';

import { useState, ReactNode } from 'react';
import { DatasetTheme } from '@/data/types';
import { ChevronRight, ChevronLeft, Database, Table2, Search, Zap, ArrowRight } from 'lucide-react';

interface IntroFlowProps {
  dataset: DatasetTheme;
  onComplete: () => void;
}

// Per-theme content for personalization
interface ThemeData {
  dataQuestion: string;
  tableExampleHeaders: string[];
  tableExampleRows: string[][];
  rowNoun: string;
  colDescription: string;
  queryEnglish: string;
  querySQL: { keywords: string[]; tables: string[]; conditions: string[] };
  questionExamples: string[];
  selectFrom: { english: string; sql: string; explanation: string };
  where: { english: string; sql: string; explanation: string };
  whereAdvanced: { english: string; sql: string; explanation: string };
  limit: { english: string; sql: string; explanation: string };
  groupBy: { english: string; sql: string; explanation: string };
  aggExamples: { count: string; avg: string; sum: string; minmax: string };
  join: { english: string; sql: string; explanation: string; table1: string; table2: string; joinKey: string };
  joinWhy: string;
}

const themeContent: Record<string, ThemeData> = {
  movies: {
    dataQuestion: 'What kind of data do you think a movie studio tracks?',
    tableExampleHeaders: ['title', 'year', 'genre', 'rating'],
    tableExampleRows: [
      ['Monsters Inc', '2001', 'Animation', '8.1'],
      ['The Dark Knight', '2008', 'Action', '9.0'],
      ['Finding Nemo', '2003', 'Animation', '8.2'],
    ],
    rowNoun: 'movie',
    colDescription: 'title, year, genre',
    queryEnglish: 'Show me all animated movies that rated above 8.0',
    querySQL: {
      keywords: ['SELECT', '*', 'FROM', 'WHERE', 'AND'],
      tables: ['movies'],
      conditions: ["genre = 'Animation'", 'rating > 8.0'],
    },
    questionExamples: [
      'Which Pixar movie made the most at the box office?',
      'How many action movies are in the database?',
      'What\'s the average rating of animated films?',
    ],
    selectFrom: {
      english: 'Show me all the movies',
      sql: 'SELECT *\nFROM movies;',
      explanation: 'SELECT tells the database which columns you want (* means all). FROM tells it which table to look in.',
    },
    where: {
      english: 'Show me only Animation movies',
      sql: "SELECT *\nFROM movies\nWHERE genre = 'Animation';",
      explanation: 'WHERE filters your results — only rows matching the condition are returned.',
    },
    whereAdvanced: {
      english: 'Show me Animation movies OR movies rated above 9.0',
      sql: "SELECT *\nFROM movies\nWHERE genre = 'Animation'\nOR rating > 9.0;",
      explanation: 'You can combine conditions with AND (both must be true) or OR (either can be true).',
    },
    limit: {
      english: 'Show me the top 5 highest-rated movies',
      sql: 'SELECT *\nFROM movies\nORDER BY rating DESC\nLIMIT 5;',
      explanation: 'LIMIT restricts how many rows come back. LIMIT 5 gives you 5 rows, LIMIT 10 gives you 10.',
    },
    groupBy: {
      english: 'How many movies are there per genre?',
      sql: 'SELECT genre, COUNT(*)\nFROM movies\nGROUP BY genre;',
      explanation: 'GROUP BY groups rows with the same value, then you can count, sum, or average each group.',
    },
    aggExamples: {
      count: 'e.g., number of movies per genre',
      avg: 'e.g., average rating per genre',
      sum: 'e.g., total box office per genre',
      minmax: 'e.g., highest vs lowest rating per genre',
    },
    join: {
      english: 'Show me characters alongside their movie titles',
      sql: 'SELECT movies.title, characters.name,\n       characters.role\nFROM movies\nJOIN characters\n  ON movies.id = characters.movie_id;',
      explanation: 'JOIN connects two tables using a shared key. In the movies table, id refers to each movie. In the characters table, movie_id points back to which movie that character belongs to. The ON clause matches movies.id = characters.movie_id.',
      table1: 'movies', table2: 'characters', joinKey: 'movie_id',
    },
    joinWhy: 'One movie can have many characters. If everything were in one big table, you\'d see the same movie title, year, and rating repeated for every single character. That\'s messy! So we keep them separate and link them with a movie_id. JOIN pulls that linked data back together based on the identifier they have in common.',
  },
  sports: {
    dataQuestion: 'What kind of data do you think a sports league tracks?',
    tableExampleHeaders: ['name', 'country', 'sport', 'championships'],
    tableExampleRows: [
      ['Real Madrid', 'Spain', 'Soccer', '15'],
      ['LA Lakers', 'USA', 'Basketball', '17'],
      ['Mumbai Indians', 'India', 'Cricket', '5'],
    ],
    rowNoun: 'team',
    colDescription: 'name, country, sport',
    queryEnglish: 'Show me all soccer teams with more than 5 championships',
    querySQL: {
      keywords: ['SELECT', '*', 'FROM', 'WHERE', 'AND'],
      tables: ['teams'],
      conditions: ["sport = 'Soccer'", 'championships > 5'],
    },
    questionExamples: [
      'Which team has won the most championships?',
      'How many basketball teams are there?',
      'What was the highest-scoring match in the World Cup?',
    ],
    selectFrom: {
      english: 'Show me all the teams',
      sql: 'SELECT *\nFROM teams;',
      explanation: 'SELECT tells the database which columns you want (* means all). FROM tells it which table to look in.',
    },
    where: {
      english: 'Show me only Soccer teams',
      sql: "SELECT *\nFROM teams\nWHERE sport = 'Soccer';",
      explanation: 'WHERE filters your results — only rows matching the condition are returned.',
    },
    whereAdvanced: {
      english: 'Show me Soccer teams OR teams with more than 10 championships',
      sql: "SELECT *\nFROM teams\nWHERE sport = 'Soccer'\nOR championships > 10;",
      explanation: 'You can combine conditions with AND (both must be true) or OR (either can be true).',
    },
    limit: {
      english: 'Show me the top 5 teams by championships',
      sql: 'SELECT *\nFROM teams\nORDER BY championships DESC\nLIMIT 5;',
      explanation: 'LIMIT restricts how many rows come back. LIMIT 5 gives you 5 rows, LIMIT 10 gives you 10.',
    },
    groupBy: {
      english: 'How many teams play each sport?',
      sql: 'SELECT sport, COUNT(*)\nFROM teams\nGROUP BY sport;',
      explanation: 'GROUP BY groups rows with the same value, then you can count, sum, or average each group.',
    },
    aggExamples: {
      count: 'e.g., number of teams per sport',
      avg: 'e.g., average championships per sport',
      sum: 'e.g., total championships per sport',
      minmax: 'e.g., most vs fewest championships per sport',
    },
    join: {
      english: 'Show me match scores alongside team names',
      sql: 'SELECT teams.name, matches.team1_score,\n       matches.year, matches.tournament\nFROM teams\nJOIN matches\n  ON teams.id = matches.team1_id;',
      explanation: 'JOIN connects two tables using a shared key. In the teams table, id refers to each team. In the matches table, team1_id points back to which team played. The ON clause matches teams.id = matches.team1_id.',
      table1: 'teams', table2: 'matches', joinKey: 'team1_id',
    },
    joinWhy: 'One team can play many matches. If everything were in one big table, you\'d see the same team name, country, and sport repeated for every match they played. So we keep them separate and link them with a team_id. JOIN pulls that linked data back together based on the identifier they have in common.',
  },
  technology: {
    dataQuestion: 'What kind of data do you think a tech company tracks about its products?',
    tableExampleHeaders: ['name', 'brand', 'year', 'price'],
    tableExampleRows: [
      ['iPhone 15', 'Apple', '2023', '999'],
      ['Galaxy S24', 'Samsung', '2024', '799'],
      ['Pixel 8', 'Google', '2023', '699'],
    ],
    rowNoun: 'product',
    colDescription: 'name, brand, year',
    queryEnglish: 'Show me all Apple products that cost more than $500',
    querySQL: {
      keywords: ['SELECT', '*', 'FROM', 'WHERE', 'AND'],
      tables: ['products'],
      conditions: ["brand = 'Apple'", 'price > 500'],
    },
    questionExamples: [
      'Which is the most expensive product in the catalog?',
      'How many phones were released in 2024?',
      'What\'s the average review rating for Samsung products?',
    ],
    selectFrom: {
      english: 'Show me all the products',
      sql: 'SELECT *\nFROM products;',
      explanation: 'SELECT tells the database which columns you want (* means all). FROM tells it which table to look in.',
    },
    where: {
      english: 'Show me only Apple products',
      sql: "SELECT *\nFROM products\nWHERE brand = 'Apple';",
      explanation: 'WHERE filters your results — only rows matching the condition are returned.',
    },
    whereAdvanced: {
      english: 'Show me Apple products OR products under $500',
      sql: "SELECT *\nFROM products\nWHERE brand = 'Apple'\nOR price < 500;",
      explanation: 'You can combine conditions with AND (both must be true) or OR (either can be true).',
    },
    limit: {
      english: 'Show me the 5 most expensive products',
      sql: 'SELECT *\nFROM products\nORDER BY price DESC\nLIMIT 5;',
      explanation: 'LIMIT restricts how many rows come back. LIMIT 5 gives you 5 rows, LIMIT 10 gives you 10.',
    },
    groupBy: {
      english: 'How many products does each brand have?',
      sql: 'SELECT brand, COUNT(*)\nFROM products\nGROUP BY brand;',
      explanation: 'GROUP BY groups rows with the same value, then you can count, sum, or average each group.',
    },
    aggExamples: {
      count: 'e.g., number of products per category',
      avg: 'e.g., average price per category',
      sum: 'e.g., total price per category',
      minmax: 'e.g., cheapest vs most expensive per category',
    },
    join: {
      english: 'Show me product names alongside their reviews',
      sql: 'SELECT products.name, reviews.rating,\n       reviews.comment\nFROM products\nJOIN reviews\n  ON products.id = reviews.product_id;',
      explanation: 'JOIN connects two tables using a shared key. In the products table, id refers to each product. In the reviews table, product_id points back to which product was reviewed. The ON clause matches products.id = reviews.product_id.',
      table1: 'products', table2: 'reviews', joinKey: 'product_id',
    },
    joinWhy: 'One product can have many reviews. If everything were in one big table, you\'d see the same product name, brand, and price repeated for every single review. So we keep them separate and link them with a product_id. JOIN pulls that linked data back together based on the identifier they have in common.',
  },
  food: {
    dataQuestion: 'What kind of data do you think a restaurant review site tracks?',
    tableExampleHeaders: ['name', 'cuisine', 'city', 'rating'],
    tableExampleRows: [
      ['Sakura Sushi', 'Japanese', 'Tokyo', '4.8'],
      ['Bella Napoli', 'Italian', 'New York', '4.5'],
      ['Spice Route', 'Indian', 'London', '4.3'],
    ],
    rowNoun: 'restaurant',
    colDescription: 'name, cuisine, city',
    queryEnglish: 'Show me all Japanese restaurants rated above 4.5',
    querySQL: {
      keywords: ['SELECT', '*', 'FROM', 'WHERE', 'AND'],
      tables: ['restaurants'],
      conditions: ["cuisine = 'Japanese'", 'rating > 4.5'],
    },
    questionExamples: [
      'Which restaurant has the highest rating?',
      'How many Italian restaurants are in the database?',
      'What\'s the most expensive item on any menu?',
    ],
    selectFrom: {
      english: 'Show me all the restaurants',
      sql: 'SELECT *\nFROM restaurants;',
      explanation: 'SELECT tells the database which columns you want (* means all). FROM tells it which table to look in.',
    },
    where: {
      english: 'Show me only Italian restaurants',
      sql: "SELECT *\nFROM restaurants\nWHERE cuisine = 'Italian';",
      explanation: 'WHERE filters your results — only rows matching the condition are returned.',
    },
    whereAdvanced: {
      english: 'Show me Italian restaurants OR restaurants rated above 4.5',
      sql: "SELECT *\nFROM restaurants\nWHERE cuisine = 'Italian'\nOR rating > 4.5;",
      explanation: 'You can combine conditions with AND (both must be true) or OR (either can be true).',
    },
    limit: {
      english: 'Show me the top 5 highest-rated restaurants',
      sql: 'SELECT *\nFROM restaurants\nORDER BY rating DESC\nLIMIT 5;',
      explanation: 'LIMIT restricts how many rows come back. LIMIT 5 gives you 5 rows, LIMIT 10 gives you 10.',
    },
    groupBy: {
      english: 'How many restaurants serve each cuisine?',
      sql: 'SELECT cuisine, COUNT(*)\nFROM restaurants\nGROUP BY cuisine;',
      explanation: 'GROUP BY groups rows with the same value, then you can count, sum, or average each group.',
    },
    aggExamples: {
      count: 'e.g., number of restaurants per cuisine',
      avg: 'e.g., average rating per cuisine',
      sum: 'e.g., total ratings per cuisine',
      minmax: 'e.g., best vs worst rating per cuisine',
    },
    join: {
      english: 'Show me menu items alongside their restaurant names',
      sql: 'SELECT restaurants.name,\n       menu_items.item_name,\n       menu_items.price\nFROM restaurants\nJOIN menu_items\n  ON restaurants.id\n     = menu_items.restaurant_id;',
      explanation: 'JOIN connects two tables using a shared key. In the restaurants table, id refers to each restaurant. In the menu_items table, restaurant_id points back to which restaurant serves that item. The ON clause matches restaurants.id = menu_items.restaurant_id.',
      table1: 'restaurants', table2: 'menu_items', joinKey: 'restaurant_id',
    },
    joinWhy: 'One restaurant can have many menu items. If everything were in one big table, you\'d see the same restaurant name, city, and cuisine repeated for every dish. So we keep them separate and link them with a restaurant_id. JOIN pulls that linked data back together based on the identifier they have in common.',
  },
  music: {
    dataQuestion: 'What kind of data do you think a music streaming platform tracks?',
    tableExampleHeaders: ['name', 'genre', 'country', 'monthly_listeners_millions'],
    tableExampleRows: [
      ['Taylor Swift', 'Pop', 'USA', '82'],
      ['Drake', 'Hip-Hop', 'Canada', '75'],
      ['BTS', 'Pop', 'South Korea', '40'],
    ],
    rowNoun: 'artist',
    colDescription: 'name, genre, country',
    queryEnglish: 'Show me all Pop artists with over 50 million monthly listeners',
    querySQL: {
      keywords: ['SELECT', '*', 'FROM', 'WHERE', 'AND'],
      tables: ['artists'],
      conditions: ["genre = 'Pop'", 'monthly_listeners_millions > 50'],
    },
    questionExamples: [
      'Which artist has the most monthly listeners?',
      'How many Hip-Hop artists are in the database?',
      'What song has the most streams?',
    ],
    selectFrom: {
      english: 'Show me all the artists',
      sql: 'SELECT *\nFROM artists;',
      explanation: 'SELECT tells the database which columns you want (* means all). FROM tells it which table to look in.',
    },
    where: {
      english: 'Show me only Pop artists',
      sql: "SELECT *\nFROM artists\nWHERE genre = 'Pop';",
      explanation: 'WHERE filters your results — only rows matching the condition are returned.',
    },
    whereAdvanced: {
      english: 'Show me Pop artists OR artists from the USA',
      sql: "SELECT *\nFROM artists\nWHERE genre = 'Pop'\nOR country = 'USA';",
      explanation: 'You can combine conditions with AND (both must be true) or OR (either can be true).',
    },
    limit: {
      english: 'Show me the 5 most popular artists',
      sql: 'SELECT *\nFROM artists\nORDER BY monthly_listeners_millions DESC\nLIMIT 5;',
      explanation: 'LIMIT restricts how many rows come back. LIMIT 5 gives you 5 rows, LIMIT 10 gives you 10.',
    },
    groupBy: {
      english: 'How many artists are in each genre?',
      sql: 'SELECT genre, COUNT(*)\nFROM artists\nGROUP BY genre;',
      explanation: 'GROUP BY groups rows with the same value, then you can count, sum, or average each group.',
    },
    aggExamples: {
      count: 'e.g., number of artists per genre',
      avg: 'e.g., average listeners per genre',
      sum: 'e.g., total listeners per genre',
      minmax: 'e.g., most vs fewest listeners per genre',
    },
    join: {
      english: 'Show me songs alongside their artist names',
      sql: 'SELECT artists.name, songs.title,\n       songs.streams_millions\nFROM artists\nJOIN songs\n  ON artists.id = songs.artist_id;',
      explanation: 'JOIN connects two tables using a shared key. In the artists table, id refers to each artist. In the songs table, artist_id points back to which artist wrote that song. The ON clause matches artists.id = songs.artist_id.',
      table1: 'artists', table2: 'songs', joinKey: 'artist_id',
    },
    joinWhy: 'One artist can have many songs. If everything were in one big table, you\'d see the same artist name, genre, and country repeated for every single song. So we keep them separate and link them with an artist_id. JOIN pulls that linked data back together based on the identifier they have in common.',
  },
};

// Color-coded SQL display component
function SqlCode({ code, className }: { code: string; className?: string }) {
  const elements: ReactNode[] = [];
  const pattern = /(\b(?:SELECT|FROM|WHERE|AND|OR|ORDER\s+BY|DESC|ASC|LIMIT|JOIN|ON|GROUP\s+BY|HAVING)\b|\b(?:COUNT|AVG|SUM|MIN|MAX)\b|\*|'[^']*')/g;

  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(code)) !== null) {
    if (match.index > lastIndex) {
      elements.push(<span key={`t${lastIndex}`} className="text-gray-300">{code.slice(lastIndex, match.index)}</span>);
    }

    const text = match[0];
    if (/^(SELECT|FROM|WHERE|AND|OR|ORDER\s+BY|DESC|ASC|LIMIT|JOIN|ON|GROUP\s+BY|HAVING)$/i.test(text)) {
      elements.push(<span key={`k${match.index}`} className="text-blue-400">{text}</span>);
    } else if (/^(COUNT|AVG|SUM|MIN|MAX)$/i.test(text)) {
      elements.push(<span key={`f${match.index}`} className="text-orange-300">{text}</span>);
    } else if (text === '*') {
      elements.push(<span key={`s${match.index}`} className="text-orange-300">{text}</span>);
    } else if (text.startsWith("'")) {
      elements.push(<span key={`v${match.index}`} className="text-emerald-300">{text}</span>);
    }

    lastIndex = match.index + text.length;
  }

  if (lastIndex < code.length) {
    elements.push(<span key={`e${lastIndex}`} className="text-gray-300">{code.slice(lastIndex)}</span>);
  }

  return (
    <pre className={`bg-gray-900 rounded-lg p-3 font-mono text-sm whitespace-pre-wrap ${className || ''}`}>
      {elements}
    </pre>
  );
}

function SQLBlock({ keywords, tables, conditions }: { keywords: string[]; tables: string[]; conditions: string[] }) {
  return (
    <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm leading-relaxed">
      <div>
        <span className="text-blue-400">{keywords[0]}</span>{' '}
        <span className="text-orange-300">{keywords[1]}</span>{' '}
        <span className="text-blue-400">{keywords[2]}</span>{' '}
        <span className="text-green-300">{tables[0]}</span>
      </div>
      <div>
        <span className="text-blue-400">{keywords[3]}</span>{' '}
        <span className="text-gray-300">{conditions[0]}</span>
      </div>
      <div>
        <span className="text-blue-400">{keywords[4]}</span>{' '}
        <span className="text-gray-300">{conditions[1]}</span>
      </div>
    </div>
  );
}

export default function IntroFlow({ dataset, onComplete }: IntroFlowProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const t = themeContent[dataset.id] || themeContent.movies;

  const slides = [
    {
      icon: dataset.icon,
      title: `Welcome! You picked ${dataset.name}`,
      content: (
        <div className="space-y-4">
          <p className="text-lg text-gray-300 leading-relaxed">
            Great choice! You&apos;re about to learn <strong className="text-white">SQL</strong> — one of the most powerful and practical skills in tech — using <strong className="text-indigo-300">{dataset.name.toLowerCase()}</strong> data.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Before we start writing code, let&apos;s quickly cover the fundamentals. This will take about 3–5 minutes.
          </p>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 mt-4">
            <p className="text-gray-300 font-medium">{t.dataQuestion}</p>
            <p className="text-gray-500 text-sm mt-2">
              Things like names, dates, categories, ratings, numbers... That&apos;s all <strong className="text-gray-300">data</strong>, and it needs somewhere to live.
            </p>
          </div>
        </div>
      ),
    },
    {
      icon: '🗄️',
      title: 'What is a Database?',
      content: (
        <div className="space-y-5">
          <p className="text-gray-300 leading-relaxed">
            A <strong className="text-white">database</strong> is simply an organized collection of data — stored in <strong className="text-indigo-300">tables</strong>, kind of like a spreadsheet but way more powerful.
          </p>
          <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-3">
              <Database size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold text-gray-300">Think of it this way:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-700/30">
                <p className="font-medium text-indigo-300 mb-1">A library</p>
                <p className="text-gray-500">has bookshelves organized by genre</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-700/30">
                <p className="font-medium text-indigo-300 mb-1">A database</p>
                <p className="text-gray-500">has tables organized by topic</p>
              </div>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Every app you use — Instagram, Spotify, Netflix, DoorDash — stores its data in databases. Your {dataset.name.toLowerCase()} data will live in a database with <strong className="text-gray-200">{dataset.tables.length} tables</strong>: <span className="text-indigo-300 font-mono text-sm">{dataset.tables.map((t) => t.name).join(', ')}</span>.
          </p>
        </div>
      ),
    },
    {
      icon: '📊',
      title: 'What is a Table?',
      content: (
        <div className="space-y-5">
          <p className="text-gray-300 leading-relaxed">
            A <strong className="text-white">table</strong> is where the actual data lives. It looks just like a spreadsheet — here&apos;s a peek at your <span className="text-indigo-300 font-mono">{dataset.tables[0].name}</span> table:
          </p>
          <div className="overflow-x-auto rounded-lg border border-indigo-700/40">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-indigo-900/30">
                  {t.tableExampleHeaders.map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left font-semibold text-indigo-300 border-b border-indigo-800/50">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.tableExampleRows.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-gray-900/50' : 'bg-gray-800/30'}>
                    {row.map((val, j) => (
                      <td key={j} className={`px-4 py-2 text-gray-300 ${i < t.tableExampleRows.length - 1 ? 'border-b border-gray-800' : ''}`}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-6 text-sm">
            <div className="flex items-start gap-2">
              <Table2 size={14} className="text-indigo-400 mt-1 shrink-0" />
              <p className="text-gray-400"><strong className="text-gray-200">Columns</strong> are the categories ({t.colDescription})</p>
            </div>
            <div className="flex items-start gap-2">
              <ArrowRight size={14} className="text-indigo-400 mt-1 shrink-0" />
              <p className="text-gray-400"><strong className="text-gray-200">Rows</strong> are the individual records (each {t.rowNoun})</p>
            </div>
          </div>
          <div className="bg-indigo-950/20 rounded-lg p-3 border border-indigo-800/30 text-sm text-gray-400">
            <strong className="text-gray-200">Key insight:</strong> Knowing what columns a table has is the first step to writing any query — before writing SQL, always check what data is available.
          </div>
        </div>
      ),
    },
    {
      icon: '💬',
      title: 'What is SQL & Querying?',
      content: (
        <div className="space-y-5">
          <p className="text-gray-300 leading-relaxed">
            <strong className="text-white">SQL</strong> stands for <strong className="text-indigo-300">Structured Query Language</strong>. Now that you know what it stands for, feel free to forget it — nobody actually remembers. What matters is what it does: it&apos;s the language you use to talk to a database.
          </p>
          <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-3">
              <Search size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold text-gray-300">What&apos;s a query?</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              A <strong className="text-white">query</strong> is simply a question you ask a database. You type it in SQL, and the database gives you back an answer — a set of matching rows.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-lg">🗣️</span>
                <div>
                  <p className="text-gray-200 italic">&ldquo;{t.queryEnglish}&rdquo;</p>
                  <p className="text-gray-500 text-sm mt-1">That&apos;s a question. In SQL, we&apos;d write it like this:</p>
                </div>
              </div>
              <SQLBlock {...t.querySQL} />
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed text-sm">
            <strong className="text-gray-200">Querying = asking the database a question and getting data back.</strong> That&apos;s all it is. Every time you search for something on a website, a query runs behind the scenes.
          </p>
          <div className="bg-indigo-950/20 rounded-lg p-3 border border-indigo-800/30 text-sm text-gray-400">
            <strong className="text-gray-200">Note:</strong> SQL statements usually end with a <span className="font-mono text-indigo-300">;</span> (semicolon) — it tells the database where one query stops and the next begins.
          </div>
        </div>
      ),
    },
    // --- SQL Concept slides ---
    {
      icon: '📋',
      title: 'SELECT...FROM...WHERE',
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Every SQL query starts with <span className="text-blue-400 font-semibold">SELECT</span> (what columns) and <span className="text-blue-400 font-semibold">FROM</span> (which table). Add <span className="text-blue-400 font-semibold">WHERE</span> to filter.
          </p>
          <div className="space-y-3">
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Step 1 — Get everything</p>
              <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.selectFrom.english}&rdquo;</p>
              <SqlCode code={t.selectFrom.sql} />
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Step 2 — Add a filter</p>
              <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.where.english}&rdquo;</p>
              <SqlCode code={t.where.sql} />
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Step 3 — Combine conditions</p>
              <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.whereAdvanced.english}&rdquo;</p>
              <SqlCode code={t.whereAdvanced.sql} />
              <p className="text-gray-500 text-xs mt-2">{t.whereAdvanced.explanation}</p>
            </div>
          </div>
          <div className="bg-indigo-950/20 rounded-lg p-3 border border-indigo-800/30 text-sm space-y-2">
            <p className="text-gray-400">
              <strong className="text-gray-200">Comparing values:</strong> For numbers, use <span className="text-blue-400 font-mono">&gt;</span> (greater than), <span className="text-blue-400 font-mono">&lt;</span> (less than), or <span className="text-blue-400 font-mono">=</span> (equal to).
            </p>
            <p className="text-gray-400">
              <strong className="text-gray-200">Case-sensitive:</strong> Anything in <span className="text-emerald-300 font-mono">&apos;single quotes&apos;</span> is a text value, and text values are case-sensitive. <span className="text-emerald-300 font-mono">&apos;Italian&apos;</span> is not the same as <span className="text-emerald-300 font-mono">&apos;italian&apos;</span> — make sure your text matches the data exactly.
            </p>
          </div>
        </div>
      ),
    },
    {
      icon: '🔢',
      title: 'LIMIT — Show Only a Few Results',
      content: (
        <div className="space-y-5">
          <p className="text-gray-300 leading-relaxed">
            <span className="text-blue-400 font-semibold">LIMIT</span> restricts how many rows you get back. Just put a number after it — <span className="font-mono text-indigo-300">LIMIT 5</span> gives you 5 rows, <span className="font-mono text-indigo-300">LIMIT 10</span> gives you 10, and so on. It&apos;s also great for previewing data — when exploring a new table, try <span className="font-mono text-indigo-300">SELECT * FROM table LIMIT 10;</span> to quickly see what&apos;s in it.
          </p>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.limit.english}&rdquo;</p>
            <SqlCode code={t.limit.sql} className="p-4" />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{t.limit.explanation}</p>
          <div className="bg-indigo-950/20 rounded-lg p-4 border border-indigo-800/30 text-sm space-y-2">
            <p className="text-gray-200 font-semibold">ORDER BY — Sort Your Results</p>
            <p className="text-gray-400"><span className="font-mono text-blue-400">ORDER BY column_name DESC</span> sorts your results from highest to lowest (or Z to A). Use <span className="font-mono text-emerald-400">ASC</span> instead for lowest to highest (or A to Z).</p>
            <p className="text-gray-400">Pair <span className="font-mono text-blue-400">ORDER BY</span> with <span className="font-mono text-blue-400">LIMIT</span> to answer questions like &ldquo;What are the top 5 highest-rated?&rdquo; or &ldquo;Show me the 3 newest.&rdquo;</p>
          </div>
        </div>
      ),
    },
    {
      icon: '📊',
      title: 'GROUP BY — Summarize Data',
      content: (
        <div className="space-y-5">
          <p className="text-gray-300 leading-relaxed">
            <span className="text-blue-400 font-semibold">GROUP BY</span> is like sorting your music library by genre and then counting how many songs are in each genre. It groups matching rows together, then lets you count, average, or total each group.
          </p>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.groupBy.english}&rdquo;</p>
            <SqlCode code={t.groupBy.sql} className="p-4" />
          </div>
          <div className="bg-indigo-950/20 rounded-lg p-4 border border-indigo-800/30">
            <p className="text-sm font-semibold text-gray-200 mb-3">Aggregation functions:</p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2">
                <span className="font-mono text-orange-300 shrink-0 w-24">COUNT(*)</span>
                <span className="text-gray-400">— how many rows per group <span className="text-gray-500 italic">({t.aggExamples.count})</span></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-orange-300 shrink-0 w-24">AVG()</span>
                <span className="text-gray-400">— average of a numeric column <span className="text-gray-500 italic">({t.aggExamples.avg})</span></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-orange-300 shrink-0 w-24">SUM()</span>
                <span className="text-gray-400">— total of a numeric column <span className="text-gray-500 italic">({t.aggExamples.sum})</span></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-orange-300 shrink-0 w-24">MIN()/MAX()</span>
                <span className="text-gray-400">— smallest / largest value <span className="text-gray-500 italic">({t.aggExamples.minmax})</span></span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      icon: '🔗',
      title: 'JOIN — Connect Tables',
      content: (
        <div className="space-y-5">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className="text-sm font-semibold text-gray-200 mb-2">Why are there two tables?</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.joinWhy} <span className="text-blue-400 font-semibold">JOIN</span> pulls that linked data back together.
            </p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className="text-sm text-gray-400 mb-2">🗣️ &ldquo;{t.join.english}&rdquo;</p>
            <SqlCode code={t.join.sql} className="p-4" />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{t.join.explanation}</p>
          <div className="bg-amber-950/20 rounded-lg p-3 border border-amber-800/30 text-sm text-gray-400">
            <strong className="text-amber-300">Tip: table.column</strong> — When joining tables, prefix columns with the table name (e.g., <code className="text-blue-300">{t.join.table1}.id</code> vs <code className="text-blue-300">{t.join.table2}.{t.join.joinKey}</code>) so the database knows which table you mean.
          </div>
          <div className="bg-indigo-950/20 rounded-lg p-3 border border-indigo-800/30 text-sm text-gray-400">
            <strong className="text-gray-200">Heads up:</strong> JOINs are more advanced SQL. There are actually different types of JOINs (LEFT JOIN, RIGHT JOIN, etc.) — for now, we&apos;ll stick with the basic JOIN. You can explore the others later!
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/30 text-sm text-gray-400">
            <strong className="text-gray-200">Don&apos;t worry</strong> — you&apos;ll practice all of these step by step. The interactive lessons will guide you through each concept.
          </div>
        </div>
      ),
    },
    // --- End SQL concept slides ---
    {
      icon: '🎉',
      title: "You're Ready!",
      content: (
        <div className="space-y-5">
          <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-amber-400" />
              <span className="text-sm font-semibold text-gray-300">Good news:</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 shrink-0">✓</span>
                <p className="text-gray-300">SQL reads almost like English — it&apos;s designed to be human-readable</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 shrink-0">✓</span>
                <p className="text-gray-300">SELECT statements can&apos;t break anything — you&apos;re just <em>reading</em> data, not changing it</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 shrink-0">✓</span>
                <p className="text-gray-300">Just like spreadsheets have 400+ functions but you only use a few, SQL is the same — a handful of commands gets you very far</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-emerald-400 shrink-0">✓</span>
                <p className="text-gray-300">You&apos;ll be writing real queries in just a few minutes</p>
              </div>
            </div>
          </div>
          <div className="bg-indigo-950/20 rounded-xl p-5 border border-indigo-800/30">
            <p className="text-sm font-semibold text-gray-400 mb-3">Questions you&apos;ll be able to answer:</p>
            <ul className="space-y-2">
              {t.questionExamples.map((q, i) => (
                <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="text-indigo-400 shrink-0">→</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/30 text-sm text-gray-400">
            <strong className="text-gray-200">⏱️ Time estimate:</strong> The 10 lessons ahead should take roughly <strong className="text-gray-200">20–30 minutes</strong>. Lessons 1–8 cover the fundamentals. Lessons 9–10 are advanced and optional — you can stop after 8 if you like.
          </div>
          <div className="text-center pt-2">
            <p className="text-lg text-white font-medium">Ready? Let&apos;s start querying!</p>
          </div>
        </div>
      ),
    },
  ];

  const slide = slides[currentSlide];
  const isLast = currentSlide === slides.length - 1;
  const isFirst = currentSlide === 0;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === currentSlide ? 'w-8 bg-indigo-500' : i < currentSlide ? 'w-4 bg-indigo-700' : 'w-4 bg-gray-700'
              }`}
            />
          ))}
        </div>

        {/* Slide content */}
        <div className="text-center mb-6">
          <span className="text-4xl block mb-4">{slide.icon}</span>
          <h1 className="text-3xl font-bold text-white mb-2">{slide.title}</h1>
        </div>

        <div className="text-left">{slide.content}</div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10">
          <button
            onClick={() => setCurrentSlide((i) => i - 1)}
            disabled={isFirst}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isFirst ? 'text-gray-700 cursor-not-allowed' : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <ChevronLeft size={16} />
            Back
          </button>

          <div className="flex gap-3">
            {!isLast && (
              <button
                onClick={onComplete}
                className="text-xs text-gray-600 hover:text-gray-400 transition-colors cursor-pointer px-3 py-2"
              >
                Skip intro
              </button>
            )}
            {isLast ? (
              <button
                onClick={onComplete}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-900/30 cursor-pointer"
              >
                Start Learning
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={() => setCurrentSlide((i) => i + 1)}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
              >
                Next
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}