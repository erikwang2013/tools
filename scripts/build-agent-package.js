const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")
const { spawnSync } = require("node:child_process")

const ROOT = path.resolve(__dirname, "..")
const AGENT_DIR = path.join(ROOT, "agent")
const OUT_DIR = path.join(ROOT, "static", "downloads")
const OUT_FILE = path.join(OUT_DIR, "all-fc-agent.zip")
const PACKAGE_DIR_NAME = "all-fc-agent"

const SHELL_START = `#!/usr/bin/env sh
set -e

cd "$(dirname "$0")"

# Pick up a user-local Node.js install (common on Linux / HarmonyOS terminals).
for dir in "$HOME/node/bin" "$HOME/.local/bin" "/usr/local/bin"; do
  if [ -x "$dir/node" ]; then
    PATH="$dir:$PATH"
    export PATH
  fi
done

if ! command -v node >/dev/null 2>&1 && command -v nodejs >/dev/null 2>&1; then
  node() { nodejs "$@"; }
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18+ is required. Install it from https://nodejs.org/ and run this script again."
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Node.js 18+ is required (found $(node --version))."
  exit 1
fi

if [ ! -d node_modules/ws ]; then
  echo "Installing agent dependencies (first run only)..."
  npm ci --omit=dev --no-audit --no-fund
fi

node index.js "$@"
`

const MACOS_START = `#!/bin/bash
set -e

cd "$(dirname "$0")"

for dir in "$HOME/node/bin" "$HOME/.local/bin" "/usr/local/bin" "/opt/homebrew/bin"; do
  if [ -x "$dir/node" ]; then
    PATH="$dir:$PATH"
    export PATH
  fi
done

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18+ is required. Install it from https://nodejs.org/ and run this script again."
  read -r -p "Press Enter to close..." _
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Node.js 18+ is required (found $(node --version))."
  read -r -p "Press Enter to close..." _
  exit 1
fi

if [ ! -d node_modules/ws ]; then
  echo "Installing agent dependencies (first run only)..."
  npm ci --omit=dev --no-audit --no-fund
fi

node index.js "$@"
status=$?
if [ "$status" -ne 0 ]; then
  read -r -p "Agent exited with an error. Press Enter to close..." _
fi
exit "$status"
`

const HARMONY_START = `#!/usr/bin/env sh
set -e

cd "$(dirname "$0")"

# HarmonyOS: run this in a terminal that provides Node.js 18+ (for example a
# developer terminal / Linux-compatible environment). Common install paths are
# probed before giving up.
for dir in "$HOME/node/bin" "$HOME/.local/bin" "/usr/local/bin" "/system/bin" "/vendor/bin"; do
  if [ -x "$dir/node" ]; then
    PATH="$dir:$PATH"
    export PATH
  fi
done

if ! command -v node >/dev/null 2>&1 && command -v nodejs >/dev/null 2>&1; then
  node() { nodejs "$@"; }
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18+ was not found on this HarmonyOS environment."
  echo "Open a terminal with Node.js 18+ available (developer terminal / Linux-compatible environment) and run this script again."
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Node.js 18+ is required (found $(node --version))."
  exit 1
fi

if [ ! -d node_modules/ws ]; then
  echo "Installing agent dependencies (first run only)..."
  npm ci --omit=dev --no-audit --no-fund
fi

node index.js "$@"
`

const WINDOWS_START = [
  "@echo off",
  "setlocal",
  'cd /d "%~dp0"',
  "",
  "where node >nul 2>nul",
  "if errorlevel 1 (",
  "  echo Node.js 18 or newer is required. Install it from https://nodejs.org/ and run this script again.",
  "  pause",
  "  exit /b 1",
  ")",
  "",
  'for /f "delims=" %%v in (\'node -p "process.versions.node.split(\'.\')[0]"\') do set NODE_MAJOR=%%v',
  "if %NODE_MAJOR% LSS 18 (",
  "  echo Node.js 18 or newer is required ^(found %NODE_MAJOR%.x^).",
  "  pause",
  "  exit /b 1",
  ")",
  "",
  "if not exist node_modules\\ws (",
  "  echo Installing agent dependencies ^(first run only^)...",
  "  call npm ci --omit=dev --no-audit --no-fund",
  "  if errorlevel 1 (",
  "    echo Dependency installation failed. Check your network and run this script again.",
  "    pause",
  "    exit /b 1",
  "  )",
  ")",
  "",
  "node index.js %*",
  "if errorlevel 1 pause",
  "",
].join("\r\n")

function copyTree(source, target, skip = new Set()) {
  fs.mkdirSync(target, { recursive: true })
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue
    const from = path.join(source, entry.name)
    const to = path.join(target, entry.name)
    if (entry.isDirectory()) copyTree(from, to)
    else fs.copyFileSync(from, to)
  }
}

function build() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const staging = fs.mkdtempSync(path.join(os.tmpdir(), "all-fc-agent-"))
  const pkgDir = path.join(staging, PACKAGE_DIR_NAME)
  try {
    fs.mkdirSync(pkgDir, { recursive: true })
    for (const file of ["index.js", "package.json", "package-lock.json", "config.example.json", "README.md"]) {
      fs.copyFileSync(path.join(AGENT_DIR, file), path.join(pkgDir, file))
    }
    for (const dir of ["lib", "adapters"]) {
      copyTree(path.join(AGENT_DIR, dir), path.join(pkgDir, dir))
    }
    fs.writeFileSync(path.join(pkgDir, "start-linux.sh"), SHELL_START.replace(/\n/g, "\n"))
    fs.writeFileSync(path.join(pkgDir, "start-harmony.sh"), HARMONY_START)
    fs.writeFileSync(path.join(pkgDir, "start-macos.command"), MACOS_START)
    fs.writeFileSync(path.join(pkgDir, "start-windows.bat"), WINDOWS_START)
    for (const script of ["start-linux.sh", "start-harmony.sh", "start-macos.command"]) {
      fs.chmodSync(path.join(pkgDir, script), 0o755)
    }
    fs.rmSync(OUT_FILE, { force: true })
    const zip = spawnSync("zip", ["-q", "-r", "-X", "-9", OUT_FILE, PACKAGE_DIR_NAME], {
      cwd: staging,
      encoding: "utf8",
    })
    if (zip.error || zip.status !== 0) {
      throw new Error(`zip failed: ${zip.error ? zip.error.message : zip.stderr}`)
    }
    const size = fs.statSync(OUT_FILE).size
    console.log(`Agent package: ${path.relative(ROOT, OUT_FILE)} (${(size / 1024).toFixed(1)} KiB)`)
  } finally {
    fs.rmSync(staging, { recursive: true, force: true })
  }
}

try {
  build()
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
