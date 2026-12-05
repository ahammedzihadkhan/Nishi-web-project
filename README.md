# DevFolio — A Simple Blog & Portfolio Website

DevFolio is a small website made for a Web Development course. On it you can:

- Read blog articles (each one has a photo)
- Search articles and filter them by topic
- Add, edit and delete articles
- Send a message through a contact form
- Switch between a light and a dark look

You do **not** need to know programming to run it. Follow the steps below one by one.

---

## What is inside this project (in plain words)

| Folder | What it does |
| --- | --- |
| `frontend/` | The part you **see** in the browser (pages, buttons, photos). Built with React. |
| `backend/` | The part that **stores and sends data** (articles, messages). Built with PHP. |
| `backend/database.sql` | A ready-made file for the optional MySQL database. |
| `backend/data/store.json` | A simple file that stores the articles when MySQL is not used. |

The site works in two parts at the same time: the **frontend** (what you see) and the **backend** (where data lives). You need to start both.

---

## Step 1 — Install two free programs (one time only)

1. **Node.js** — download the "LTS" version from https://nodejs.org and install it. Click "Next" on every screen.
2. **PHP** — download the Windows version from https://windows.php.net/download (choose the "Thread Safe" zip). Unzip it to a folder such as `C:\php`. Then add that folder to the Windows PATH:
   - Press the Windows key, type **environment variables**, open **Edit the system environment variables**.
   - Click **Environment Variables**, select **Path**, click **Edit**, click **New**, type `C:\php`, then click OK on all windows.

**Check that it worked:** open **PowerShell** (press the Windows key, type `PowerShell`, press Enter) and type these two lines, pressing Enter after each:

```
node -v
php -v
```

If each line shows a version number, you are ready. If you see "not recognized", close PowerShell, open it again and retry. If it still fails, restart the computer.

> **MySQL is optional.** If you do not install MySQL, the site still works. It automatically saves everything in the `backend/data/store.json` file instead.

---

## Step 2 — Get the project

Download the project from GitHub (green **Code** button → **Download ZIP**) and unzip it. Remember where you put the folder. The next steps call it the **project folder**.

---

## Step 3 — Install the website's parts (one time only)

1. Open the project folder in File Explorer.
2. Click the address bar at the top, type `powershell` and press Enter. A blue window opens.
3. Type these lines, pressing Enter after each. The last one may take a minute or two:

```
cd frontend
npm install
```

When it stops and shows a new line, it is finished. Close this window.

---

## Step 4 — Start the website

You need **two** PowerShell windows open at the same time. Do not close them while you use the site.

**Window 1 — the backend (data):**

1. Open the project folder, click the address bar, type `powershell`, press Enter.
2. Type:

```
cd backend
php -S localhost:8000
```

Leave this window open. It will show some lines of text. That is normal.

**Window 2 — the frontend (what you see):**

1. Open the project folder again, click the address bar, type `powershell`, press Enter.
2. Type:

```
cd frontend
npm run dev
```

Leave this window open too.

---

## Step 5 — Open the website

Open your web browser (Chrome, Edge or Firefox) and go to:

**http://localhost:5173**

You should see the DevFolio home page with a photo and article cards.

---

## How to use the site

- **Home** — a welcome page with the latest three articles.
- **Blog** — all articles. Type in the search box or click a topic button to narrow the list.
  - Click **+ New Post** to write a new article. Fill in the title, pick a topic, write the text, then click **Publish Post**.
  - Click **Edit** on a card to change an article, or **Delete** to remove it (the site asks you to confirm).
  - In the article text, start a line with `##` to make it a section heading.
- **About** — a short explanation of the project.
- **Contact** — send a message. The form checks your name, email and message before sending. The message must be at least 10 characters.
- **Dark / Light button** (top right) — changes the colors.

---

## How to stop the website

Click on each PowerShell window and press **Ctrl + C**, then close the window.

To start it again later, repeat **Step 4** and **Step 5** only. Steps 1 to 3 are one time only.

---

## Problems and fixes

| What you see | What to do |
| --- | --- |
| `'node' is not recognized` or `'php' is not recognized` | Install the program again (Step 1), then close and reopen PowerShell. Restart the computer if needed. |
| The page shows "Could not load posts" | The backend window (Window 1) is not running. Start it as in Step 4. |
| The page does not open at all | The frontend window (Window 2) is not running. Start it as in Step 4. |
| `Failed to start server` / port already in use | Another program is using the port. Close old PowerShell windows and try again. |
| New posts or messages disappear | Make sure you did not delete `backend/data/store.json`. |

---

## Optional: use a real MySQL database

Only do this if your course requires MySQL.

1. Install MySQL (for example through XAMPP or Laragon) and start it.
2. Open phpMyAdmin and import the file `backend/database.sql`. This creates the database `web_project_db` with sample articles.
3. Make sure PHP has the **pdo_mysql** extension turned on. In your `php.ini` file, remove the `;` at the start of the line `;extension=pdo_mysql`.
4. If your MySQL has a password, set it in `backend/api/config.php`.
5. Restart the backend (Window 1).

If MySQL is not available, the site quietly goes back to using `store.json`, so nothing breaks.

---

## Good to know

- This is a **learning project**. Anyone who opens the Blog page can add, edit or delete articles because there is no login. Do not put it on the public internet as it is.
- The articles and photos are sample content made for the course.

## Technologies used

React, JavaScript, PHP, MySQL, HTML and CSS, and basic SEO (page titles, descriptions, clean links, `robots.txt`, and a `sitemap`).
