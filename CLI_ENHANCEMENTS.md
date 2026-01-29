# CLI Enhancement Summary

## What Changed

The CLI tool has been enhanced for easier usage without needing to call `node dist/index.js` every time.

## New Features

### 1. Global Command Installation

After running `npm run link`, the `stellar-balance-checker` command is available globally.

**Before:**
```bash
node dist/index.js GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5 --horizon https://horizon-testnet.stellar.org
```

**After:**
```bash
stellar-balance-checker GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5 --horizon https://horizon-testnet.stellar.org
```

### 2. New npm Scripts

Added to `package.json`:
- `npm run link` - Creates global symlink
- `npm run unlink` - Removes global symlink

### 3. Updated Documentation

- **README.md** - Added quick start and updated usage instructions
- **INSTALLATION.md** - Detailed installation guide with pros/cons

## Installation Steps

```bash
npm install              # Install dependencies
npm run build           # Compile TypeScript
npm run link           # Create global command
```

## Usage Examples

### Global Command (Recommended)
```bash
stellar-balance-checker <ADDRESS> --horizon <URL>
stellar-balance-checker              # Interactive mode
```

### Local Use
```bash
node dist/index.js <ADDRESS>        # From project directory
npm start <ADDRESS>                 # From project directory
```

## Benefits

✅ Run from any directory
✅ No `node` prefix needed
✅ Works in all terminal sessions
✅ Easy to uninstall with `npm run unlink`

## Testing

Tested and verified:
- ✅ Global command installation works
- ✅ Command works from any directory
- ✅ Unlink/re-link cycle works
- ✅ All CLI functionality preserved
