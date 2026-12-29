#!/bin/bash
set -euo pipefail

REPO_DIR="/Users/siddharthraghunayakula/Desktop/Coding/Portfolio_Projects/HoopDeck"
ENV_FILE="$REPO_DIR/.env.local"

if [ -f "$ENV_FILE" ]; then
  set -a
  source "$ENV_FILE"
  set +a
fi

cd "$REPO_DIR"
echo "=== $(date) ==="
/opt/homebrew/bin/uv run python data/update_current_season.py
