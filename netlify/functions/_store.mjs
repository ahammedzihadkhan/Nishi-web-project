import fs from 'node:fs';
import path from 'node:path';

const TMP_STORE_PATH = '/tmp/devfolio-store.json';

const SEED_DATA = {
  categories: [
    { id: 1, name: 'JavaScript', slug: 'javascript' },
    { id: 2, name: 'PHP & MySQL', slug: 'php-mysql' },
    { id: 3, name: 'React', slug: 'react' },
    { id: 4, name: 'SEO', slug: 'seo' },
  ],
  posts: [
    {
      id: 1,
      category_id: 1,
      title: 'JavaScript Basics: Variables, Events, and Form Validation',
      slug: 'javascript-basics-variables-events-validation',
      meta_description:
        'Learn how JavaScript variables, DOM events, and regular expressions work together to validate web forms before submission.',
      image_url: '/images/post-js-basics.png',
      content:
        "JavaScript is the programming language that brings static HTML and CSS pages to life. Instead of waiting for a server reload on every click, JavaScript runs directly inside the visitor's browser so the page can respond instantly to button clicks, form typing, and navigation events.\n\n## Storing Data with Variables and Types\n\nAt the core of every script are variables—containers that hold numbers, text strings, booleans, or structured objects. Modern JavaScript encourages using const for values that should not be reassigned and let for values that change over time, while older scripts often use var. Because JavaScript is dynamically typed, a variable automatically adapts to the type of value assigned to it.\n\n## Responding to DOM Events\n\nEvents are signals that something happened on the page, such as onclick when a user clicks a button, onchange when an input field updates, or onsubmit when a form is submitted. By attaching event handler functions, your script can read element values with document.getElementById() or update the interface dynamically without refreshing the whole page.\n\n## Validating Forms with Regular Expressions\n\nBefore sending contact or registration data to a PHP backend, client-side validation checks for empty fields and verifies patterns such as email addresses. A Regular Expression (RegExp) defines a search pattern—for example, checking that an email contains characters before and after the @ symbol followed by a domain suffix.\n\nCombining clear error messages, automatic cursor focus on invalid inputs, and visual border highlights creates a smooth user experience while reducing unnecessary invalid requests to your database.",
      created_at: '2026-12-01 10:00:00',
    },
    {
      id: 2,
      category_id: 2,
      title: 'Building a Clean REST API with PHP and PDO',
      slug: 'building-rest-api-php-pdo',
      meta_description:
        'A beginner-friendly guide to connecting PHP with MySQL using PDO prepared statements and returning JSON responses.',
      image_url: '/images/post-php-api.png',
      content:
        'When building a modern web application with a React frontend, PHP serves as a fast, reliable backend API layer. Instead of rendering full HTML pages on every request, PHP endpoints accept HTTP methods like GET, POST, PUT, and DELETE and return structured JSON data.\n\n## Why Use PDO Prepared Statements\n\nConnecting to MySQL through PDO (PHP Data Objects) gives you a consistent, secure interface for running database queries. The biggest advantage of PDO is native support for prepared statements. By separating the SQL query template from user-supplied parameters, prepared statements protect your database against SQL injection attacks.\n\n## Structuring JSON Responses and Status Codes\n\nEvery API endpoint should set the Content-Type: application/json header and return meaningful HTTP status codes. Return 200 OK for successful reads and updates, 201 Created when a new post or message is saved, 400 Bad Request for missing or invalid input, and 404 Not Found when a requested slug or ID does not exist.\n\n## Supporting CORS and Clean Error Handling\n\nDuring local development, your React app and PHP server often run on different ports. Adding Access-Control-Allow-Origin and Access-Control-Allow-Methods headers—alongside handling preflight OPTIONS requests—ensures the browser allows API calls cleanly.\n\nWrapping database operations in try/catch blocks also prevents raw stack traces from leaking to users and guarantees that your frontend always receives predictable JSON error messages.',
      created_at: '2026-12-02 11:30:00',
    },
    {
      id: 3,
      category_id: 3,
      title: 'Why React Components Make UI Development Easier',
      slug: 'why-react-components-make-ui-easier',
      meta_description:
        'Understand how reusable React components, state, and props simplify building interactive user interfaces.',
      image_url: '/images/post-react-ui.png',
      content:
        "As a website grows beyond a single static page, keeping plain HTML and DOM manipulation organized becomes difficult. React solves this problem by letting you break your interface into small, independent, reusable building blocks called components.\n\n## Thinking in Reusable Components\n\nInstead of duplicating the same markup for every blog article card, you build one PostCard component and pass each article's data through props. Shared chrome such as the Navbar and Footer live in their own files, so updating a navigation link in one place immediately updates every page across the application.\n\n## Managing Dynamic UI with Hooks\n\nReact's built-in hooks make interactive state simple to reason about. With useState, a component can track search input text, the currently selected category pill, or whether a Light/Dark theme is active. With useEffect, components can fetch articles from your PHP API as soon as the page mounts or whenever a filter changes.\n\n## Client-Side Routing for Fast Navigation\n\nPairing React with react-router-dom turns your project into a snappy Single-Page Application (SPA). Clicking between Home, Blog, About, Contact, and individual article pages swaps views immediately in memory without forcing the browser to download stylesheets and scripts all over again.\n\nThis modular structure makes group projects and course assignments much easier to maintain, test, and extend over time.",
      created_at: '2026-12-03 14:15:00',
    },
    {
      id: 4,
      category_id: 4,
      title: 'Essential On-Page and Technical SEO Checklist',
      slug: 'essential-on-page-technical-seo-checklist',
      meta_description:
        'Key SEO practices for web developers: semantic HTML, clean URL slugs, meta descriptions, robots.txt, and XML sitemaps.',
      image_url: '/images/post-seo-guide.png',
      content:
        'Search Engine Optimization (SEO) is not just about keywords—it starts with clean web engineering. Search engine crawlers rely on your HTML structure, URL design, and metadata to understand what each page is about and decide how to display it in search results.\n\n## Semantic HTML and Heading Hierarchy\n\nUsing meaningful HTML5 landmarks such as <header>, <nav>, <main>, <article>, and <footer> helps both search engines and screen readers navigate your content. Each page should contain one clear <h1> heading describing the primary topic, followed by logical <h2> and <h3> subheadings.\n\n## Clean URL Slugs and Dynamic Meta Tags\n\nDescriptive URLs like /post/essential-on-page-technical-seo-checklist are far easier for users and search engines to understand than numeric query strings like /post?id=4. Likewise, updating document.title, the meta description (under 160 characters), and Open Graph tags (og:title, og:description, og:image) gives every article a tailored search snippet and social preview.\n\n## Robots.txt and Dynamic XML Sitemaps\n\nTechnical SEO ensures crawlers can discover every article automatically. A robots.txt file in your public directory tells search engines which paths may be indexed and points them toward your sitemap.\n\nGenerating sitemap.xml dynamically with PHP guarantees that whenever you publish a new article in your database, its URL and last-modified date appear in the sitemap immediately without manual editing.',
      created_at: '2026-12-04 09:45:00',
    },
    {
      id: 5,
      category_id: 1,
      title: 'Understanding JavaScript Scope and Objects',
      slug: 'understanding-javascript-scope-and-objects',
      meta_description:
        'A practical overview of local vs global scope and how JavaScript objects store key-value properties.',
      image_url: '/images/post-js-scope.png',
      content:
        "Two of the most important concepts you learn right after JavaScript basics are variable scope and objects. Mastering how visibility and structured data work prevents subtle bugs and prepares you for modern frameworks like React.\n\n## Local vs. Global Scope\n\nScope defines where a variable exists and which parts of your program can read or modify it. A variable declared outside any function lives in the global scope, meaning any script or function on the page can access it. By contrast, a variable declared inside a function is local to that function—it is created when the function runs and disappears once the function finishes.\n\nKeeping variables local whenever possible avoids accidental name collisions when multiple scripts share the same page. With let and const, variables are also block-scoped inside { } pairs such as if statements and loops.\n\n## Modeling Real Data with Objects\n\nWhile a simple variable holds a single value, a JavaScript object groups related properties together using name:value pairs—for example, { title: 'JS Guide', author: 'Ayesha', published: true }. You can read properties with dot notation (post.title) or bracket notation (post['title']).\n\n## Why Objects Matter in Full-Stack Apps\n\nAlmost every piece of data traveling between your PHP backend and React frontend is represented as JSON, which stands for JavaScript Object Notation. Understanding objects makes working with API responses, form state, and database records completely natural.",
      created_at: '2026-12-04 16:20:00',
    },
    {
      id: 6,
      category_id: 3,
      title: 'Connecting React to a PHP Backend with Fetch',
      slug: 'connecting-react-to-php-backend-with-fetch',
      meta_description:
        'How to perform full CRUD operations from React using the Fetch API and a Vite development proxy.',
      image_url: '/images/post-react-php.png',
      content:
        "A complete full-stack web application needs seamless communication between the user interface and the database. In this project, React handles the frontend presentation while PHP manages database persistence, connected through the browser's built-in Fetch API.\n\n## Simplifying Local Development with a Vite Proxy\n\nWhen running Vite on port 5173 and PHP on port 8000, calling /api/posts.php directly would normally fail unless routed properly. Configuring a server proxy inside vite.config.js forwards any /api request straight to localhost:8000, keeping your frontend fetch calls clean and environment-independent.\n\n## Implementing Full CRUD Over HTTP\n\nEach database action maps cleanly to a standard HTTP method. Fetching posts uses GET /api/posts.php with optional query parameters for search and category filtering. Publishing a new article sends a POST request with a JSON body, editing an existing article sends PUT with the post ID, and removing a post calls DELETE.\n\n## Centralizing API Calls and Error Handling\n\nInstead of repeating fetch() boilerplate inside every component, placing a shared request() helper in src/utils/api.js keeps headers, JSON parsing, and HTTP error checks in one place.\n\nWhen the PHP backend returns a 400 or 500 error, the helper throws a clear Error message so React components can display a friendly alert banner instead of failing silently.",
      created_at: '2026-12-05 12:10:00',
    },
  ],
  messages: [],
};

export function readStore() {
  try {
    if (fs.existsSync(TMP_STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_STORE_PATH, 'utf8'));
      if (parsed && Array.isArray(parsed.posts)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to seed data
  }
  return structuredClone(SEED_DATA);
}

export function writeStore(store) {
  try {
    const dir = path.dirname(TMP_STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(TMP_STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Ignore read-only filesystem edge cases
  }
}

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
