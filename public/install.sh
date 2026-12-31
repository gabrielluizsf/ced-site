#!/bin/sh
# Installs Ced for your user (Linux, no sudo).
#   curl -fsSL https://YOUR-SITE/install.sh | sh
# Optional variables:
#   CED_VERSION=v0.1.0   version (default: the latest)
#   PREFIX=/other/place  destination (default: ~/.local)
#   CED_REPO=owner/ced   GitHub repository
#   CED_BASE_URL=...     folder with the release files (mirror or testing)
set -eu

DEFAULT_REPO="gabrielluizsf/ced"   # owner/repository on GitHub

fail() { echo "error: $*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || fail "'$1' is required but not installed"; }

download() {
  if command -v curl >/dev/null 2>&1; then curl -fsSL --retry 3 -o "$2" "$1"
  elif command -v wget >/dev/null 2>&1; then wget -qO "$2" "$1"
  else fail "'curl' or 'wget' is required"; fi || fail "could not download $1"
}

# Everything lives in a function: if the script download is cut short, nothing runs.
main() {
  [ "$(uname -s)" = Linux ] || fail "this installer is for Linux (on Windows, use install.ps1)"
  case "$(uname -m)" in
    x86_64|amd64) asset="ced-linux-x86_64.tar.gz" ;;
    *) fail "there is no prebuilt version for $(uname -m) yet; build it with 'make install'" ;;
  esac
  need tar; need sha256sum; need mktemp

  if [ -n "${CED_BASE_URL:-}" ]; then base="$CED_BASE_URL"
  else
    repo="${CED_REPO:-$DEFAULT_REPO}"
    [ -n "$repo" ] || fail "repository not set; use CED_REPO=owner/ced"
    if [ -n "${CED_VERSION:-}" ]; then base="https://github.com/$repo/releases/download/$CED_VERSION"
    else base="https://github.com/$repo/releases/latest/download"; fi
  fi

  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  trap 'exit 1' HUP INT TERM

  echo "Downloading Ced..."
  download "$base/$asset" "$tmp/$asset"
  download "$base/SHA256SUMS" "$tmp/SHA256SUMS"
  want="$(awk -v f="$asset" '$2 == f || $2 == "*" f { print $1; exit }' "$tmp/SHA256SUMS")"
  [ -n "$want" ] || fail "SHA256SUMS does not list $asset"
  got="$(sha256sum "$tmp/$asset" | cut -d ' ' -f 1)"
  [ "$want" = "$got" ] || fail "the downloaded file does not match SHA256SUMS; nothing was installed"

  tar -xzf "$tmp/$asset" -C "$tmp" ced
  chmod 755 "$tmp/ced"
  PREFIX="${PREFIX:-$HOME/.local}"
  export PREFIX
  "$tmp/ced" --install

  case ":$PATH:" in
    *":$PREFIX/bin:"*) ;;
    *) echo "To start it from the terminal, add $PREFIX/bin to your PATH." ;;
  esac
}

main
