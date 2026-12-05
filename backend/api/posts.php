<?php
require_once __DIR__ . '/config.php';

$pdo = tryGetPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $category = isset($_GET['category']) ? trim($_GET['category']) : '';
    $search   = isset($_GET['search']) ? trim($_GET['search']) : '';

    if ($pdo) {
        $sql = 'SELECT p.id, p.title, p.slug, p.meta_description, p.image_url, p.content, p.created_at,
                       c.id AS category_id, c.name AS category_name, c.slug AS category_slug
                FROM posts p
                INNER JOIN categories c ON p.category_id = c.id
                WHERE 1=1';
        $params = [];

        if ($category !== '' && $category !== 'all') {
            $sql .= ' AND c.slug = :category';
            $params[':category'] = $category;
        }
        if ($search !== '') {
            $sql .= ' AND (p.title LIKE :searchTitle OR p.meta_description LIKE :searchDesc)';
            $params[':searchTitle'] = '%' . $search . '%';
            $params[':searchDesc']  = '%' . $search . '%';
        }
        $sql .= ' ORDER BY p.created_at DESC, p.id DESC';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        jsonResponse(['posts' => $stmt->fetchAll()]);
    }

    // JSON file fallback
    $store = readStore();
    $catMap = [];
    foreach ($store['categories'] as $cat) {
        $catMap[$cat['id']] = $cat;
    }

    $posts = [];
    foreach ($store['posts'] as $post) {
        $cat = $catMap[$post['category_id']] ?? ['name' => 'General', 'slug' => 'general'];
        if ($category !== '' && $category !== 'all' && $cat['slug'] !== $category) {
            continue;
        }
        if ($search !== '') {
            $haystack = strtolower($post['title'] . ' ' . $post['meta_description']);
            if (strpos($haystack, strtolower($search)) === false) {
                continue;
            }
        }
        $post['category_name'] = $cat['name'];
        $post['category_slug'] = $cat['slug'];
        $posts[] = $post;
    }

    usort($posts, function ($a, $b) {
        return strcmp($b['created_at'], $a['created_at']) ?: ($b['id'] <=> $a['id']);
    });

    jsonResponse(['posts' => $posts]);
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) {
        jsonResponse(['error' => 'Invalid JSON payload.'], 400);
    }

    $title           = trim($input['title'] ?? '');
    $categoryId      = (int)($input['category_id'] ?? 0);
    $metaDescription = trim($input['meta_description'] ?? '');
    $imageUrl        = trim($input['image_url'] ?? '');
    $content         = trim($input['content'] ?? '');

    if ($title === '' || $categoryId <= 0 || $content === '') {
        jsonResponse(['error' => 'Title, category_id, and content are required.'], 400);
    }
    if ($metaDescription === '') {
        $metaDescription = mb_substr($content, 0, 155);
    }
    if ($imageUrl === '') {
        $imageUrl = '/images/post-js-basics.png';
    }

    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
    $slug .= '-' . substr(uniqid(), -4);

    if ($pdo) {
        $stmt = $pdo->prepare(
            'INSERT INTO posts (category_id, title, slug, meta_description, image_url, content)
             VALUES (:category_id, :title, :slug, :meta_description, :image_url, :content)'
        );
        $stmt->execute([
            ':category_id'      => $categoryId,
            ':title'            => $title,
            ':slug'             => $slug,
            ':meta_description' => $metaDescription,
            ':image_url'        => $imageUrl,
            ':content'          => $content,
        ]);

        jsonResponse([
            'message' => 'Post created successfully.',
            'id'      => (int)$pdo->lastInsertId(),
            'slug'    => $slug,
        ], 201);
    }

    $store = readStore();
    $maxId = 0;
    foreach ($store['posts'] as $p) {
        if ((int)$p['id'] > $maxId) $maxId = (int)$p['id'];
    }
    $newId = $maxId + 1;
    $store['posts'][] = [
        'id'               => $newId,
        'category_id'      => $categoryId,
        'title'            => $title,
        'slug'             => $slug,
        'meta_description' => $metaDescription,
        'image_url'        => $imageUrl,
        'content'          => $content,
        'created_at'       => date('Y-m-d H:i:s'),
    ];
    writeStore($store);

    jsonResponse([
        'message' => 'Post created successfully.',
        'id'      => $newId,
        'slug'    => $slug,
    ], 201);
}

if ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) {
        jsonResponse(['error' => 'Invalid JSON payload.'], 400);
    }

    $id              = (int)($input['id'] ?? 0);
    $title           = trim($input['title'] ?? '');
    $categoryId      = (int)($input['category_id'] ?? 0);
    $metaDescription = trim($input['meta_description'] ?? '');
    $imageUrl        = trim($input['image_url'] ?? '');
    $content         = trim($input['content'] ?? '');

    if ($id <= 0 || $title === '' || $categoryId <= 0 || $content === '') {
        jsonResponse(['error' => 'id, title, category_id, and content are required.'], 400);
    }
    if ($metaDescription === '') {
        $metaDescription = mb_substr($content, 0, 155);
    }
    if ($imageUrl === '') {
        $imageUrl = '/images/post-js-basics.png';
    }

    if ($pdo) {
        $stmt = $pdo->prepare(
            'UPDATE posts
             SET category_id = :category_id,
                 title = :title,
                 meta_description = :meta_description,
                 image_url = :image_url,
                 content = :content
             WHERE id = :id'
        );
        $stmt->execute([
            ':id'               => $id,
            ':category_id'      => $categoryId,
            ':title'            => $title,
            ':meta_description' => $metaDescription,
            ':image_url'        => $imageUrl,
            ':content'          => $content,
        ]);

        if ($stmt->rowCount() === 0) {
            $check = $pdo->prepare('SELECT id FROM posts WHERE id = :id');
            $check->execute([':id' => $id]);
            if (!$check->fetch()) {
                jsonResponse(['error' => 'Post not found.'], 404);
            }
        }
        jsonResponse(['message' => 'Post updated successfully.']);
    }

    $store = readStore();
    $found = false;
    foreach ($store['posts'] as &$p) {
        if ((int)$p['id'] === $id) {
            $p['category_id']      = $categoryId;
            $p['title']            = $title;
            $p['meta_description'] = $metaDescription;
            $p['image_url']        = $imageUrl;
            $p['content']          = $content;
            $found = true;
            break;
        }
    }
    unset($p);

    if (!$found) {
        jsonResponse(['error' => 'Post not found.'], 404);
    }
    writeStore($store);
    jsonResponse(['message' => 'Post updated successfully.']);
}

if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        $input = json_decode(file_get_contents('php://input'), true);
        $id = is_array($input) ? (int)($input['id'] ?? 0) : 0;
    }

    if ($id <= 0) {
        jsonResponse(['error' => 'Valid post id is required.'], 400);
    }

    if ($pdo) {
        $stmt = $pdo->prepare('DELETE FROM posts WHERE id = :id');
        $stmt->execute([':id' => $id]);
        if ($stmt->rowCount() === 0) {
            jsonResponse(['error' => 'Post not found.'], 404);
        }
        jsonResponse(['message' => 'Post deleted successfully.']);
    }

    $store = readStore();
    $before = count($store['posts']);
    $store['posts'] = array_values(array_filter($store['posts'], function ($p) use ($id) {
        return (int)$p['id'] !== $id;
    }));

    if (count($store['posts']) === $before) {
        jsonResponse(['error' => 'Post not found.'], 404);
    }
    writeStore($store);
    jsonResponse(['message' => 'Post deleted successfully.']);
}

jsonResponse(['error' => 'Method not allowed.'], 405);
