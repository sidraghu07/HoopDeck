#!/bin/bash
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)/com.hoopdeck.daily-refresh.plist"
DEST="$HOME/Library/LaunchAgents/com.hoopdeck.daily-refresh.plist"
LABEL="com.hoopdeck.daily-refresh"

mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
chmod +x "$(dirname "$SRC")/update_current_season.sh"
cp "$SRC" "$DEST"

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$DEST"
launchctl enable "gui/$(id -u)/$LABEL"

echo "Installed. Runs daily at 9:07am. Log: ~/Library/Logs/hoopdeck-refresh.log"
echo "Run now:   launchctl kickstart -k gui/$(id -u)/$LABEL"
echo "Uninstall: launchctl bootout gui/$(id -u)/$LABEL && rm \"$DEST\""
