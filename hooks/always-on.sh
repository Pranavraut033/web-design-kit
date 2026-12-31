#!/bin/sh
# Puts always-on.md into the conversation. Claude Code runs this itself; $1 is the event name.
# Stays quiet only in a project that has code but no screens. An empty folder may become a site or an app.
# shortcut: Compose Desktop and GTK screens written only in code look like any other code; add a pattern if someone needs it.
files=$(git -C "${CLAUDE_PROJECT_DIR:-.}" ls-files -co --exclude-standard 2>/dev/null)
has() { printf '%s\n' "$files" | grep -qiE "\.($1)\"?$"; }
if has 'py|go|rs|java|kt|swift|c|cc|cpp|cs|rb|php|[cm]?[jt]s|sh|dart' &&
  ! has 'html?|css|s[ac]ss|less|[jt]sx|vue|svelte|astro|erb|ejs|hbs|liquid|twig|blade\.php|swift|dart|storyboard|xib|xaml|ui|blp' &&
  ! printf '%s\n' "$files" | grep -qE '(^|/)(AndroidManifest\.xml|app\.json|app\.config\.[jt]s)"?$'; then
  exit 0
fi
{ cat "${0%/*}/always-on.md"; printf '\nKit folder: %s\n' "$(cd "${0%/*}/.." && pwd)"; } | awk -v event="$1" '
  BEGIN { printf "{\"hookSpecificOutput\":{\"hookEventName\":\"%s\",\"additionalContext\":\"", event }
  { gsub(/\\/, "\\\\"); gsub(/"/, "\\\""); gsub(/\t/, "\\t"); printf "%s\\n", $0 }
  END { print "\"}}" }'
