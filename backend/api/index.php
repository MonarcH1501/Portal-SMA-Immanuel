<?php

// Prepare writable directories in /tmp for Vercel serverless environment
if (!is_dir('/tmp/views')) {
    @mkdir('/tmp/views', 0755, true);
}
if (!is_dir('/tmp/cache')) {
    @mkdir('/tmp/cache', 0755, true);
}

// Adjust SCRIPT_NAME and REQUEST_URI so Laravel routes correctly on Vercel serverless
$_SERVER['SCRIPT_NAME'] = '/index.php';

if (isset($_SERVER['REQUEST_URI']) && strpos($_SERVER['REQUEST_URI'], '/api/index.php') === 0) {
    $_SERVER['REQUEST_URI'] = substr($_SERVER['REQUEST_URI'], strlen('/api/index.php')) ?: '/';
}

// Forward Vercel request to Laravel's public/index.php
require __DIR__ . '/../public/index.php';
