<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/bootstrap.php';
require_once __DIR__ . '/../src/Database.php';
require_once __DIR__ . '/../src/JWT.php';
require_once __DIR__ . '/../src/Validator.php';
require_once __DIR__ . '/../src/Response.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::error('Method not allowed', 405);
}

$raw  = file_get_contents('php://input');
$body = json_decode($raw, true);

if (!is_array($body)) {
    Response::error('Invalid JSON body', 400);
}

$email    = trim((string)($body['email']    ?? ''));
$password = (string)($body['password'] ?? '');

$errors = Validator::register($email, $password);
if (!empty($errors)) {
    Response::error(implode('; ', $errors), 422);
}

$db = Database::getInstance();

$exists = $db->fetchOne(
    'SELECT id FROM users WHERE email = :email',
    [':email' => strtolower($email)]
);

if ($exists) {
    Response::error('An account with this email already exists', 409);
}

$passwordHash = password_hash($password, PASSWORD_BCRYPT);

$userId = $db->execute(
    'INSERT INTO users (email, password_hash, created_at)
     VALUES (:email, :password_hash, :created_at)',
    [
        ':email'         => strtolower($email),
        ':password_hash' => $passwordHash,
        ':created_at'    => date('Y-m-d H:i:s'),
    ]
);

$token = JWT::encode([
    'sub'   => $userId,
    'email' => strtolower($email),
    'iat'   => time(),
    'exp'   => time() + 3600 * 24 * 7,
]);

Response::success([
    'message' => 'Account created successfully',
    'token'   => $token,
]);