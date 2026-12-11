# Regeln für dieses Repository

Diese Datei gilt für alle, die hier Änderungen machen: Menschen und KI-Assistenten (Claude Code, Codex, Cursor, Copilot usw.).

## ⚠️ Niemals direkt auf `main` committen oder pushen

Jede Änderung, auch ein Tippfehler, läuft so:

1. **Neuen Branch von `main` anlegen:** `git switch -c kurzer-name origin/main`, nach einem frischen `git fetch`.
2. **Auf diesem Branch committen und den Branch pushen.**
3. **Pull Request gegen `main` öffnen:** `gh pr create --base main`. Darin steht kurz, was sich ändert und warum.
4. **CI abwarten.** Der Workflow `site` muss grün sein, also `just check` und `just build` ohne Fehler.
5. **Review und Merge** macht ein Mensch, der das ausdrücklich freigibt. KI-Assistenten mergen nur, wenn die Person sie im Gespräch ausdrücklich darum bittet.

`main` wird direkt veröffentlicht: Jeder Stand dort geht sofort in die öffentliche Vorschau und, nach Freischaltung, auf den Vereinsserver. Ein Pull Request lässt die Prüfungen laufen, bevor etwas öffentlich wird, und gibt anderen die Chance, die Änderung zu sehen.

Für KI-Assistenten außerdem:

- **Kein `git push origin main`, kein `git push --force`** und kein Merge ohne ausdrückliche Bitte im Gespräch.
- **Arbeitet jemand gleichzeitig an anderen Branches:** Erst `git fetch` und vom aktuellen `origin/main` abzweigen, damit keine fremden Änderungen überschrieben werden.
- **Öffentliches Repository:** Keine personenbezogenen Daten, Passwörter oder Schlüssel einchecken.

## Prüfen vor dem Pull Request

```sh
just check   # Typen und Inhalte prüfen
just build   # Seite bauen
```

Mehr zu Aufbau, Inhalten und Veröffentlichung steht in der [README](README.md).
