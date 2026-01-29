# Standalone Executable Guide

## Overview

This guide explains how to build and use the standalone executable version of Stellar Balance Checker, which **doesn't require Node.js** to be installed on the target machine.

## Why Standalone Executable?

✅ **Self-contained**: No need to install Node.js or dependencies
✅ **Portable**: Single file that works anywhere
✅ **Fast**: Bun runtime bundled for quick startup
✅ **Small**: ~60MB for full functionality
✅ **Cross-platform**: Build for macOS, Linux, Windows

## Prerequisites

### 1. Install Bun (One-time Setup)

Bun is needed for building, not for running the executable.

```bash
curl -fsSL https://bun.sh/install | bash
```

After installation, restart your terminal or run:
```bash
export PATH="$HOME/.bun/bin:$PATH"
```

Verify Bun is installed:
```bash
bun --version
```

### 2. Clone the Repository

```bash
git clone <repository-url>
cd stellar-balance-checker
```

## Building Standalone Executables

### Quick Build (Current Platform Only)

```bash
bash build.sh
```

This builds an executable for your current platform:
- macOS arm64 → `stellar-balance-checker`
- macOS x64 → `stellar-balance-checker`
- Linux x64 → `stellar-balance-checker`
- Windows x64 → `stellar-balance-checker.exe`

The executable will be in the `releases/` directory.

### Using npm Scripts

```bash
npm run build:exe              # Current platform
npm run build:exe:macos         # macOS arm64
npm run build:exe:macos-x64    # macOS x64
npm run build:exe:linux         # Linux x64
npm run build:exe:windows       # Windows x64
npm run build:exe:all           # All platforms
```

### Cross-Platform Build

To build for all platforms at once:

```bash
npm run build:exe:all
```

This creates:
- `stellar-balance-checker-macos-arm64` (macOS Apple Silicon)
- `stellar-balance-checker-macos-x64` (macOS Intel)
- `stellar-balance-checker-linux-x64` (Linux)
- `stellar-balance-checker-windows.exe` (Windows)

## Using the Executable

### Basic Usage

```bash
cd releases
./stellar-balance-checker GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5
```

### Testnet

```bash
./stellar-balance-checker <ADDRESS> --horizon https://horizon-testnet.stellar.org
```

### Interactive Mode

```bash
./stellar-balance-checker
```

Prompts you to enter a Stellar address.

### Options

```bash
./stellar-balance-checker --help
./stellar-balance-checker --version
```

## Distributing the Executable

### 1. Copy the Executable

Simply copy the executable from `releases/` to any machine:

```bash
# macOS/Linux
cp releases/stellar-balance-checker /usr/local/bin/stellar-balance-checker

# Windows
copy releases\stellar-balance-checker.exe C:\Windows\System32\stellar-balance-checker.exe
```

### 2. Make Executable (Unix-like)

```bash
chmod +x stellar-balance-checker
```

### 3. Run Anywhere

After copying, the executable works without any dependencies:

```bash
# From anywhere
stellar-balance-checker <ADDRESS>
```

## Code Signing (Optional)

### macOS

For distribution, you may want to code sign the executable:

```bash
codesign --deep --force -vvvv --sign "Developer ID" ./stellar-balance-checker
```

### Windows

For Windows executables, use a code signing certificate to avoid security warnings.

## Troubleshooting

### Permission Denied (Unix-like)

```bash
chmod +x stellar-balance-checker
```

### Executable Not Found

Make sure you're in the `releases/` directory:
```bash
cd releases
./stellar-balance-checker --help
```

### Build Fails

1. Ensure Bun is installed: `bun --version`
2. Ensure dependencies are installed: `bun install`
3. Check build log for errors

## Performance

- **Startup time**: < 100ms (with bytecode)
- **Memory usage**: ~50-100MB
- **Executable size**: ~60MB (includes Bun runtime)

## Comparison

| Feature | Standalone | Node.js |
|----------|-------------|-----------|
| **Runtime Required** | None | Node.js 20+ |
| **Installation** | Copy file | npm install |
| **Size** | ~60MB | ~15KB (code) |
| **Startup** | Fast | Moderate |
| **Portability** | Excellent | Good |

## Advanced

### Custom Build Options

Modify `bunfig.toml` for custom builds:

```toml
minify = true
sourcemap = true
```

### Custom Entry Points

Build from specific file:

```bash
bun build --compile --minify ./custom-entry.ts --output ./mycli
```

### Building Without Source Maps (Smaller Size)

```bash
bun build --compile --minify ./src/index.ts --outfile ./stellar-balance-checker
```

Omit `--sourcemap` for smaller executables (~2-5MB smaller).

## Support

For issues or questions:
1. Check the main README.md
2. Review Bun documentation: https://bun.sh/docs/bundler/executables
3. Open an issue on the repository
