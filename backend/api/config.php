<?php
/**
 * Shared database connection (PDO MySQL) with automatic JSON file fallback
 * when pdo_mysql is not enabled or MySQL is offline.
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function jsonResponse(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function tryGetPDO(): ?PDO
{
    if (!extension_loaded('pdo_mysql')) {
        return null;
    }

    $host = getenv('DB_HOST') ?: '127.0.0.1';
    $db   = getenv('DB_NAME') ?: 'web_project_db';
    $user = getenv('DB_USER') ?: 'root';
    $pass = getenv('DB_PASS') ?: '';

    try {
        $dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";
        return new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $e) {
        return null;
    }
}

function getStorePath(): string
{
    return __DIR__ . '/../data/store.json';
}

function readStore(): array
{
    $path = getStorePath();
    if (!file_exists($path)) {
        return ['categories' => [], 'posts' => [], 'messages' => []];
    }
    $data = json_decode(file_get_contents($path), true);
    return is_array($data) ? $data : ['categories' => [], 'posts' => [], 'messages' => []];
}

function writeStore(array $store): void
{
    $path = getStorePath();
    $dir = dirname($path);
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    file_put_contents($path, json_encode($store, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}
