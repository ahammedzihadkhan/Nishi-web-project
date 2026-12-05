<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$pdo = tryGetPDO();
if ($pdo) {
    $stmt = $pdo->query('SELECT id, name, slug FROM categories ORDER BY name ASC');
    jsonResponse(['categories' => $stmt->fetchAll()]);
}

$store = readStore();
$categories = $store['categories'];
usort($categories, function ($a, $b) {
    return strcmp($a['name'], $b['name']);
});
jsonResponse(['categories' => $categories]);
