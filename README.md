# DevFolio — Web Development Course Project

A simple full-stack blog & portfolio website built with **React**, **JavaScript**, **PHP**, **MySQL**, and **SEO** best practices.

## Project Structure

- `backend/` — PHP REST API (`api/`), MySQL schema (`database.sql`), and dynamic `sitemap.php`
- `frontend/` — React + Vite single-page app with SEO meta tags and `public/robots.txt`

## How to Run Locally

### 1. Set Up the MySQL Database
1. Start MySQL (e.g., via XAMPP, Laragon, or MySQL Server).
2. Import `backend/database.sql` in phpMyAdmin or run:
   ```sql
   SOURCE backend/database.sql;
   ```
3. If your MySQL username/password is not `root` with an empty password, update `backend/api/config.php` (or set `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` environment variables).

### 2. Start the PHP Backend
In one terminal, run:
```powershell
cd backend
php -S localhost:8000
```

### 3. Start the React Frontend
In a second terminal, run:
```powershell
cd frontend
npm run dev
```
Open `http://localhost:5173` in your browser.
