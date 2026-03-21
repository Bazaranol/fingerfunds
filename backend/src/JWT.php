<?php

declare(strict_types=1);

class JWT
{
    public static function encode(array $payload): string
    {
        $header = self::base64url(json_encode([
            'alg' => 'HS256',
            'typ' => 'JWT',
        ]));

        $body = self::base64url(json_encode($payload));

        $signature = self::base64url(
            hash_hmac('sha256', "{$header}.{$body}", JWT_SECRET, true)
        );

        return "{$header}.{$body}.{$signature}";
    }

    public static function decode(string $token): array
    {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            throw new RuntimeException('Invalid token structure');
        }

        [$header, $body, $signature] = $parts;

        $expected = self::base64url(
            hash_hmac('sha256', "{$header}.{$body}", JWT_SECRET, true)
        );

        if (!hash_equals($expected, $signature)) {
            throw new RuntimeException('Invalid token signature');
        }

        $payload = json_decode(self::base64urlDecode($body), true);

        if (isset($payload['exp']) && $payload['exp'] < time()) {
            throw new RuntimeException('Token has expired');
        }

        return $payload;
    }

    private static function base64url(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function base64urlDecode(string $data): string
    {
        return base64_decode(strtr($data, '-_', '+/'));
    }
}