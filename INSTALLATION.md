# Installation Guide

## Quick Installation (Recommended)

For most users, the global installation is the easiest option:

```bash
npm install
npm run build
npm run link
```

After this, you can run `stellar-balance-checker` from anywhere!

## Installation Options

### 1. Global Installation

This makes the CLI available system-wide:

```bash
npm install
npm run build
npm run link
```

**Pros:**
- Run `stellar-balance-checker` from any directory
- No need to prefix with `node` or `npm start`
- Works in any terminal session

**Cons:**
- Requires npm link (requires sudo on some systems)
- Global npm package

### 2. Local Installation

Use the CLI only within this project directory:

```bash
npm install
npm run build
```

Then use with:
- `node dist/index.js <args>` or
- `npm start <args>`

**Pros:**
- No global installation
- Works without sudo
- Project-isolated

**Cons:**
- Must run from project directory
- Requires prefixing with `node` or `npm start`

### 3. Development Mode

For active development:

```bash
npm install
npm run dev <args>
```

This uses ts-node to run TypeScript directly without building.

## Uninstalling Global CLI

To remove the global command:

```bash
npm run unlink
```

## Updating

After pulling changes from git, rebuild:

```bash
npm run build
```

If using global installation, re-link:

```bash
npm run unlink
npm run link
```
