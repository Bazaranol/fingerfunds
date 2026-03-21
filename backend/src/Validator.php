<?php

declare(strict_types=1);

class Validator
{
    public static function register(string $email, string $password): array
    {
        $errors = [];

        if ($email === '') {
            $errors[] = 'Email is required';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Please provide a valid email address';
        } elseif (strlen($email) > 255) {
            $errors[] = 'Email address is too long';
        }

        if ($password === '') {
            $errors[] = 'Password is required';
        } elseif (strlen($password) < 6) {
            $errors[] = 'Password must be at least 6 characters';
        } elseif (strlen($password) > 128) {
            $errors[] = 'Password is too long';
        }

        return $errors;
    }
}