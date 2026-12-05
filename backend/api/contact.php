<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    jsonResponse(['error' => 'Invalid JSON payload.'], 400);
}

$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$message = trim($input['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    jsonResponse(['error' => 'All fields (name, email, message) are required.'], 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'Please provide a valid email address.'], 400);
}

if (mb_strlen($message) < 10) {
    jsonResponse(['error' => 'Message must be at least 10 characters long.'], 400);
}

$pdo = tryGetPDO();
if ($pdo) {
    $stmt = $pdo->prepare(
        'INSERT INTO messages (name, email, message) VALUES (:name, :email, :message)'
    );
    $stmt->execute([
        ':name'    => $name,
        ':email'   => $email,
        ':message' => $message,
    ]);

    jsonResponse([
        'message' => 'Thank you! Your message has been saved.',
        'id'      => (int)$pdo->lastInsertId(),
    ], 201);
}

$store = readStore();
$maxId = 0;
foreach ($store['messages'] as $m) {
    if ((int)$m['id'] > $maxId) $maxId = (int)$m['id'];
}
$newId = $maxId + 1;
$store['messages'][] = [
    'id'         => $newId,
    'name'       => $name,
    'email'      => $email,
    'message'    => $message,
    'created_at' => date('Y-m-d H:i:s'),
];
writeStore($store);

jsonResponse([
    'message' => 'Thank you! Your message has been saved.',
    'id'      => $newId,
], 201);
