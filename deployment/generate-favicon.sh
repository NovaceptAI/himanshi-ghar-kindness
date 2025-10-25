#!/bin/bash

# Favicon Generator Script for Himanshi Ghar Website
# This script creates favicons from the dog2.jpg image

set -e

echo "🐕 Generating favicons from dog2.jpg..."

PROJECT_DIR="/home/ubuntu/projects/himanshi-ghar-kindness"
DOG_IMAGE="$PROJECT_DIR/dist/assets/dog2.jpg"

# Check if dog2.jpg exists
if [ ! -f "$DOG_IMAGE" ]; then
    echo "❌ Error: dog2.jpg not found in dist/assets/"
    echo "Please ensure the project is built first with 'npm run build'"
    exit 1
fi

cd "$PROJECT_DIR"

# Generate different sizes
echo "Creating favicon sizes..."
convert "$DOG_IMAGE" -resize 16x16 dist/favicon-16x16.png
convert "$DOG_IMAGE" -resize 32x32 dist/favicon-32x32.png
convert "$DOG_IMAGE" -resize 192x192 dist/favicon-192x192.png
convert "$DOG_IMAGE" -resize 180x180 dist/apple-touch-icon.png

# Create ICO file with multiple sizes
echo "Creating multi-resolution ICO file..."
convert dist/favicon-16x16.png dist/favicon-32x32.png dist/favicon.ico

# Copy to public directory for development
echo "Copying to public directory..."
cp dist/favicon*.png public/
cp dist/apple-touch-icon.png public/
cp dist/favicon.ico public/

# Fix permissions
echo "Setting permissions..."
chmod -R +r dist/
find . -type d -exec chmod +x {} \;

echo "✅ Favicons generated successfully!"
echo ""
echo "Generated files:"
echo "  • favicon.ico (16x16, 32x32)"
echo "  • favicon-16x16.png"
echo "  • favicon-32x32.png" 
echo "  • favicon-192x192.png"
echo "  • apple-touch-icon.png (180x180)"
echo ""
echo "Files copied to both dist/ and public/ directories"
