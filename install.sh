#!/bin/bash
set -e

# ========================================
# Configuration
# ========================================
REPO="tzechuen/stellar-balance-checker"
BIN_DIR="/usr/local/bin"
TEMP_DIR=$(mktemp -d)

# Cleanup on exit
trap "rm -rf $TEMP_DIR" EXIT

# ========================================
# Platform Detection
# ========================================
OS="$(uname -s)"
ARCH="$(uname -m)"

case "$OS" in
  Darwin)
    case "$ARCH" in
      arm64)  BINARY="stellar-balance-checker-macos-arm64" ;;
      x86_64) BINARY="stellar-balance-checker-macos-x64" ;;
      *)
        echo "❌ Error: Unsupported macOS architecture: $ARCH"
        echo ""
        echo "Supported architectures: arm64, x86_64"
        echo "If you believe this is an error, please report:"
        echo "  https://github.com/tzechuen/stellar-balance-checker/issues"
        exit 1
        ;;
    esac
    ;;
  Linux)
    case "$ARCH" in
      x86_64) BINARY="stellar-balance-checker-linux-x64" ;;
      aarch64) BINARY="stellar-balance-checker-linux-arm64" ;;
      *)
        echo "❌ Error: Unsupported Linux architecture: $ARCH"
        echo ""
        echo "Supported architectures: x86_64, aarch64"
        echo "If you believe this is an error, please report:"
        echo "  https://github.com/tzechuen/stellar-balance-checker/issues"
        exit 1
        ;;
    esac
    ;;
  *)
    echo "❌ Error: Unsupported operating system: $OS"
    echo ""
    echo "Supported operating systems: macOS, Linux"
    echo "If you believe this is an error, please report:"
    echo "  https://github.com/tzechuen/stellar-balance-checker/issues"
    exit 1
    ;;
esac

# ========================================
# Download Binary
# ========================================
DOWNLOAD_URL="https://github.com/$REPO/releases/latest/download/$BINARY"

echo "🔍 Detected platform: $OS $ARCH"
echo "📦 Downloading: $BINARY"
echo "   From: $DOWNLOAD_URL"
echo ""

if ! curl -fsSL "$DOWNLOAD_URL" -o "$TEMP_DIR/stellar-balance-checker"; then
    echo "❌ Error: Failed to download binary"
    echo "URL: $DOWNLOAD_URL"
    echo ""
    echo "Possible causes:"
    echo "  • Internet connection issues"
    echo "  • GitHub release not found (version 0.0.1 may not exist)"
    echo "  • Incorrect repository or binary name"
    echo ""
    echo "Solutions:"
    echo "  1. Check your internet connection"
    echo "  2. Visit releases page: https://github.com/$REPO/releases"
    echo "  3. Verify binary exists: $DOWNLOAD_URL"
    echo ""
    echo "Retry command:"
    echo "  curl -sSL https://github.com/tzechuen/stellar-balance-checker/raw/main/install.sh | bash"
    exit 1
fi

echo "✅ Downloaded successfully"
echo ""

# ========================================
# Permission Detection
# ========================================
if [ -w "$BIN_DIR" ]; then
    USE_SUDO=false
    echo "📁 Installing to $BIN_DIR (no sudo required)"
else
    USE_SUDO=true
    echo "📁 Installing to $BIN_DIR (requires sudo)"
fi
echo ""

# ========================================
# Installation
# ========================================
echo "📥 Installing binary..."

if [ "$USE_SUDO" = true ]; then
    if ! sudo mkdir -p "$BIN_DIR" 2>/dev/null; then
        echo "❌ Error: Cannot write to $BIN_DIR"
        echo "This installation requires sudo/administrator access."
        echo ""
        echo "Solutions:"
        echo "  1. Re-run with sudo privileges"
        echo "  2. Download binary manually from:"
        echo "     https://github.com/$REPO/releases"
        echo "  3. Use npm instead (if you have Node.js):"
        echo "     npm install -g stellar-balance-checker"
        exit 1
    fi
    sudo cp "$TEMP_DIR/stellar-balance-checker" "$BIN_DIR/"
    sudo chmod +x "$BIN_DIR/stellar-balance-checker"
else
    cp "$TEMP_DIR/stellar-balance-checker" "$BIN_DIR/"
    chmod +x "$BIN_DIR/stellar-balance-checker"
fi

echo "✅ Installed to $BIN_DIR/stellar-balance-checker"
echo ""

# ========================================
# Verification
# ========================================
echo "🔍 Verifying installation..."
echo ""

if ! $BIN_DIR/stellar-balance-checker --version 2>/dev/null; then
    echo "❌ Error: Installation verification failed"
    echo "The binary was installed but cannot be executed."
    echo ""
    echo "Possible causes:"
    echo "  • Corrupted download"
    echo "  • Incompatible platform (wrong binary for your system)"
    echo "  • Missing system dependencies"
    echo ""
    echo "Try re-running the installer:"
    echo "  curl -sSL https://github.com/tzechuen/stellar-balance-checker/raw/main/install.sh | bash"
    echo ""
    echo "If the problem persists, please report an issue with details:"
    echo "  • OS: $OS"
    echo "  • Architecture: $ARCH"
    echo "  • Error: $($BIN_DIR/stellar-balance-checker --version 2>&1 || 'execution failed')"
    echo ""
    echo "Report at: https://github.com/$REPO/issues"
    exit 1
fi

echo "✅ Installation successful!"
echo ""
echo "📍 Binary location: $BIN_DIR/stellar-balance-checker"
echo ""
echo "Usage examples:"
echo "  stellar-balance-checker <STELLAR_ADDRESS>"
echo "  stellar-balance-checker GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5"
echo "  stellar-balance-checker --help"
echo ""
echo "To update to the latest version, re-run:"
echo "  curl -sSL https://github.com/tzechuen/stellar-balance-checker/raw/main/install.sh | bash"
