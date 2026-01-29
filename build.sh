#!/bin/bash

# Build script for creating standalone executables using Bun

set -e

echo "🚀 Building Stellar Balance Checker standalone executables..."

# Ensure Bun is in PATH
export PATH="$HOME/.bun/bin:$PATH"

# Check if Bun is installed
if ! command -v bun &> /dev/null; then
    echo "❌ Error: Bun is not installed. Please install it first:"
    echo "   curl -fsSL https://bun.sh/install | bash"
    exit 1
fi

echo "✅ Bun version: $(bun --version)"
echo ""

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf releases
mkdir -p releases

# Build for current platform (default)
echo "📦 Building for current platform..."
bun build --compile --minify --sourcemap ./src/index.ts --outfile ./stellar-balance-checker

if [ $? -eq 0 ]; then
    echo "✅ Build successful for current platform"
    echo "📄 Executable: ./stellar-balance-checker"
    chmod +x ./stellar-balance-checker
    mv ./stellar-balance-checker releases/
else
    echo "❌ Build failed"
    exit 1
fi

echo ""
echo "🎉 Build complete! You can run the executable from:"
echo "   ./stellar-balance-checker"
echo ""
echo "To build for all platforms, run: npm run build:exe:all"
