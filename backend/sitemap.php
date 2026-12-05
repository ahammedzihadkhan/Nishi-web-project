<?php
/**
 * Dynamic XML Sitemap generated from MySQL or JSON fallback store for SEO.
 */
require_once __DIR__ . '/api/config.php';

header('Content-Type: application/xml; charset=UTF-8');

$baseUrl = 'http://localhost:5173';
$staticRoutes = ['/', '/blog', '/about', '/contact'];

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

foreach ($staticRoutes as $route) {
    echo "  <url>\n";
    echo '    <loc>' . htmlspecialchars($baseUrl . $route, ENT_XML1, 'UTF-8') . "</loc>\n";
    echo "    <changefreq>weekly</changefreq>\n";
    echo "  </url>\n";
}

$pdo = tryGetPDO();
if ($pdo) {
    $stmt = $pdo->query('SELECT slug, created_at FROM posts ORDER BY created_at DESC');
    $rows = $stmt->fetchAll();
} else {
    $store = readStore();
    $rows = $store['posts'];
}

foreach ($rows as $row) {
    $lastmod = date('Y-m-d', strtotime($row['created_at']));
    echo "  <url>\n";
    echo '    <loc>' . htmlspecialchars($baseUrl . '/post/' . $row['slug'], ENT_XML1, 'UTF-8') . "</loc>\n";
    echo "    <lastmod>{$lastmod}</lastmod>\n";
    echo "    <changefreq>monthly</changefreq>\n";
    echo "  </url>\n";
}

echo '</urlset>';
