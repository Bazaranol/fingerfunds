<?php

declare(strict_types=1);

date_default_timezone_set('UTC');

function env(string $key, string $default = ''): string
{
    $value = getenv($key);
    return ($value !== false) ? $value : $default;
}

define('JWT_SECRET', env('JWT_SECRET', 'need-to-change-this-value'));

$defaultDbPath = dirname(__DIR__, 2) . '/storage/fingerfunds.db';
define('DB_PATH', env('DB_PATH', $defaultDbPath));