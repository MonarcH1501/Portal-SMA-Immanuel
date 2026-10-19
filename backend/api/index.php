<?php

// Prepare writable directories in /tmp for Vercel serverless environment
if (!is_dir('/tmp/views')) {
    @mkdir('/tmp/views', 0755, true);
}
if (!is_dir('/tmp/cache')) {
    @mkdir('/tmp/cache', 0755, true);
}

// Forward Vercel request to Laravel's public/index.php
require __DIR__ . '/../public/index.php';
