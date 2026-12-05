<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$slug = isset($_GET['slug']) ? trim($_GET['slug']) : '';
if ($slug === '') {
    jsonResponse(['error' => 'Post slug is required.'], 400);
}

$pdo = tryGetPDO();
if ($pdo) {
    $stmt = $pdo->prepare(
        'SELECT p.id, p.title, p.slug, p.meta_description, p.image_url, p.content, p.created_at,
                c.name AS category_name, c.slug AS category_slug
         FROM posts p
         INNER JOIN categories c ON p.category_id = c.id
         WHERE p.slug = :slug
         LIMIT 1'
    );
    $stmt->execute([':slug' => $slug]);
    $post = $stmt->fetch();

    if (!$post) {
        jsonResponse(['error' => 'Post not found.'], 404);
    }
    jsonResponse(['post' => $post]);
}

$store = readStore();
$catMap = [];
foreach ($store['categories'] as $cat) {
    $catMap[$cat['id']] = $cat;
}

foreach ($store['posts'] as $post) {
    if ($post['slug'] === $slug) {
        $cat = $catMap[$post['category_id']] ?? ['name' => 'General', 'slug' => 'general'];
        $post['category_name'] = $cat['name'];
        $post['category_slug'] = $cat['slug'];
        jsonResponse(['post' => $post]);
    }
}

jsonResponse(['error' => 'Post not found.'], 404);
