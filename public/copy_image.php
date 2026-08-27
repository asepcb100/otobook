<?php
$source = 'C:\Users\Rocknroll\.gemini\antigravity-ide\brain\e2838ed5-02a7-47a0-b06a-6236c865fe43\hero_hijab_mockup_1783650923536.png';
$destination = __DIR__ . '/hero_image.png';

if (copy($source, $destination)) {
    echo "Image copied successfully to public/hero_image.png";
} else {
    echo "Failed to copy image.";
}
