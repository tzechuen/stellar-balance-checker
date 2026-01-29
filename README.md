# Stellar Balance Checker

A simple CLI tool to check the usable balance of a Stellar account, showing a detailed breakdown of minimum reserves and liabilities.

## Why This Tool?

Determining the **usable balance** of a Stellar wallet is not straightforward. The Stellar network implements several reserve and locking mechanisms that affect how much XLM you can actually spend:

### What Locks Your Balance?

- **Minimum Balance Reserve**: Every account requires a base reserve (2 entries × 0.5 XLM = 1 XLM minimum)
- **Subentry Reserves**: Each trustline, offer, signer, or data entry costs 0.5 XLM
- **Selling Liabilities**: XLM locked in active sell orders on the decentralized exchange
- **Sponsorship Costs**: Additional reserves if sponsoring other accounts' entries

### Example Scenario

Imagine your wallet shows **100 XLM**, but you want to send 99 XLM:

```
Native Balance: 100 XLM
Reserve Breakdown:
  - Base Account:       1.0 XLM
  - 1 Trustline:        0.5 XLM
  - 2 Offers:          1.0 XLM
  - Selling Liabilities: 2.5 XLM
  ───────────────────────
  Total Locked:        5.0 XLM
  
Usable Balance:      95.0 XLM  ← This is what you can actually spend!
```

Without this tool, you'd need to manually calculate reserves and check offers on the Horizon API to know your true spendable balance. This CLI does it all for you instantly.

### Why It Matters

- **Prevents failed transactions** - Don't try to send more than you can spend
- **Accurate budgeting** - Know exactly how much XLM is available
- **Transaction planning** - Factor in reserves before making operations
- **Quick audits** - See all reserves and liabilities at a glance

## Quick Install

### Option 1: One-Line Installer (Recommended)

```bash
curl -sSL https://github.com/tzechuen/stellar-balance-checker/raw/main/install.sh | bash
```

**Features:**
- ✅ Works without npm/git
- ✅ Platform-aware (downloads right binary for your OS/arch)
- ✅ Installs to `/usr/local/bin` (standard location)
- ✅ Auto-detects sudo requirements
- ✅ Works immediately (no PATH changes needed)
- ✅ Smaller size (~55MB, no sourcemaps)

### Option 2: Local Development (Requires Node.js)

For local development or testing:

```bash
# Clone repository
git clone https://github.com/tzechuen/stellar-balance-checker.git
cd stellar-balance-checker

# Install and build
npm install
npm run build
npm run link  # Makes stellar-balance-checker available globally
```

## Usage

### After Installation

```bash
# Check a Stellar address
stellar-balance-checker GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5

# Check testnet account
stellar-balance-checker GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5 --horizon https://horizon-testnet.stellar.org

# Interactive mode
stellar-balance-checker

# View help
stellar-balance-checker --help
```

## Features

- Calculate usable (available) balance for any Stellar account
- Detailed breakdown of minimum balance reserves including:
  - Base account reserves
  - Trustlines
  - Offers
  - Signers
  - Data entries
  - Selling liabilities
  - Sponsorship costs/savings
- Support for both public and testnet Stellar networks
- Interactive prompt or command-line argument input

## How It Works

The tool calculates the usable balance by:

1. **Fetching the account** from the Stellar Horizon API
2. **Counting subentries** (trustlines, offers, signers, data entries)
3. **Calculating minimum balance** using Stellar's formula:
   - Minimum Balance = (2 + subentries + sponsoring - sponsored) × 0.5 XLM + selling liabilities
4. **Computing available balance** = Native Balance - Minimum Balance

### Reserve Calculation

- **Base Account**: 2 entries × 0.5 XLM = 1 XLM
- **Trustlines**: Number of trustlines × 0.5 XLM each
- **Offers**: Number of active offers × 0.5 XLM each
- **Signers**: Number of additional signers × 0.5 XLM each
- **Data Entries**: Number of data entries × 0.5 XLM each
- **Selling Liabilities**: XLM locked in active sell orders

## Output Example

```
============================================================
Stellar Address: GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5
============================================================

BALANCE SUMMARY
------------------------------------------------------------
Available Balance:   31197.9402420 XLM
Native Balance:      31199.9402420 XLM
Minimum Balance:     2.0000000 XLM

RESERVE BREAKDOWN
------------------------------------------------------------
Base Account:        1.0000000 XLM (2 entries)
Trustlines:          0.5000000 XLM (1 trustline)
Offers:              0.5000000 XLM (1 offer)
Signers:             0.0000000 XLM (0 signers)
Data Entries:        0.0000000 XLM (0 entries)
Sponsorship:         0.0000000 XLM
  - Sponsoring:       0.0000000 XLM (0 items)
  - Sponsored:        -0.0000000 XLM (0 items)
Selling Liabilities: 0.0000000 XLM

============================================================
```

## Technical Details

This tool uses the same calculation logic as the Hana app, specifically the `calculateFromAccountResponse` function from `src/utils/stellarBalances.ts`.

### Constants

- `BASE_ACCOUNT_RESERVES`: 2 entries
- `BASE_RESERVE`: 0.5 XLM per entry

## Requirements

### For Standalone Executable
- Internet connection to access GitHub releases and Stellar Horizon API
- No Bun/Node.js required
- macOS or Linux (ARM64 or x64)

### For Local Development
- Node.js >= 20.20
- Bun (for building executables)
- npm

## License

MIT - Copyright (c) 2025 Ting Tze Chuen

## Documentation

- [STANDALONE_EXECUTABLE.md](STANDALONE_EXECUTABLE.md) - Comprehensive standalone executable guide
- [INSTALLATION.md](INSTALLATION.md) - Installation options and setup
- [BUN_IMPLEMENTATION_SUMMARY.md](BUN_IMPLEMENTATION_SUMMARY.md) - Bun implementation details
