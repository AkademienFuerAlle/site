# Akademien für Alle e.V.

Statische Astro-Website mit einem Kalender für Akademien verschiedener Veranstalter. Alle zum Bauen nötigen Inhalte liegen in diesem Repository.

## Änderungen einbringen: immer per Pull Request

**Nicht direkt auf `main` committen.** Lege für jede Änderung einen eigenen Branch an, öffne einen Pull Request gegen `main` und warte, bis die CI grün ist. Gemergt wird nach einem Review. Das gilt auch für Änderungen mit KI-Assistenten. Die genauen Regeln stehen in [AGENTS.md](AGENTS.md); Claude Code liest sie über `CLAUDE.md` automatisch.

## Lokal starten

Du kannst einen Termin oder Text auf deinem Rechner ändern und das Ergebnis direkt im Browser ansehen. Die Vorschau ist nur auf deinem Rechner sichtbar. Für den ersten Start brauchst du eine Internetverbindung.

### Einmal pro Rechner

1. **Nix installieren.** Nix lädt die Werkzeuge in den Versionen, die diese Website braucht. Folge der Anleitung für dein Betriebssystem. Unter Windows führst du auch die weiteren Schritte im Linux-Terminal von WSL2 aus. Öffne nach der Installation ein neues Terminal und gib `nix --version` ein. Erscheint eine Versionsnummer, ist Nix einsatzbereit. [Nix installieren](https://nixos.org/download/)

2. **Die Projektfunktionen von Nix einschalten.** Das Projekt beschreibt seine Werkzeuge in der Datei `flake.nix`. Bei einer frischen Nix-Installation aktivierst du die dafür benötigten Funktionen einmalig mit diesen beiden Zeilen. Sie ergänzen deine persönlichen Nix-Einstellungen. [Nix-Einstellungen für Flakes](https://wiki.nixos.org/wiki/Flakes#Nix_standalone)

   ```sh
   mkdir -p ~/.config/nix
   printf '\n%s\n' 'extra-experimental-features = nix-command flakes' >> ~/.config/nix/nix.conf
   ```

3. **Git und direnv bereitstellen.** Git holt die Projektdateien auf deinen Rechner. direnv lädt die Werkzeuge, sobald du den Projektordner betrittst. Prüfe mit `git --version` und `direnv version`, was schon installiert ist. Fehlt eines der Programme, installiere es mit der passenden Zeile. [Programme mit Nix installieren](https://nix.dev/manual/nix/stable/command-ref/new-cli/nix3-profile-add.html)

   ```sh
   nix profile add nixpkgs#git
   nix profile add nixpkgs#direnv
   ```

4. **direnv mit deinem Terminal verbinden.** Gib `echo "$SHELL"` ein und führe den Befehl für die angezeigte Shell aus. Öffne danach ein neues Terminalfenster. [direnv für weitere Shells einrichten](https://direnv.net/docs/hook.html)

   | Ausgabe endet auf | Einmal ausführen |
   | --- | --- |
   | `/zsh` | `echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc` |
   | `/bash` | `echo 'eval "$(direnv hook bash)"' >> ~/.bashrc` |

### Projekt holen und Vorschau starten

Hast du bereits eine Kopie des Projekts, wechsle mit `cd` in den Ordner, in dem diese README liegt. Für eine neue Kopie öffne das Projekt auf GitHub und kopiere unter **Code → HTTPS** die Adresse. Ersetze `KOPIERTE-ADRESSE` im ersten Befehl durch diese Adresse.

```sh
git clone KOPIERTE-ADRESSE anfa-site
cd anfa-site
```

Führe die folgenden Befehle **einzeln** aus. Mit `direnv allow` erlaubst du diesem Projekt, seine Werkzeuge zu laden. Warte, bis du wieder einen Befehl eingeben kannst. Der erste Download kann einige Minuten dauern. `just install` lädt anschließend die benötigten Website-Pakete, `just dev` startet die Vorschau.

```sh
direnv allow
just install
just dev
```

Öffne die Adresse, die das Terminal bei **Local** anzeigt (meist `http://localhost:4321`). Du solltest die Startseite mit den kommenden Terminen sehen. Lass das Terminal offen, während du arbeitest. Wenn du eine Inhaltsdatei speicherst, aktualisiert sich die Vorschau. Mit **Strg+C** beendest du sie im Terminal.

**Beim nächsten Mal** genügen `cd` in den Projektordner und `just dev`. Meldet dein Terminal dort `just: command not found`, führe `nix develop` aus. Sobald die Eingabeaufforderung wieder erscheint, kannst du die `just`-Befehle in diesem Fenster verwenden.

**Vor dem Einreichen einer Änderung** prüft `just check` die Dateien. `just build` erzeugt die veröffentlichbare Website im Ordner `dist/`, und `just preview` zeigt dir diesen fertigen Stand im Browser.

```sh
just check
just build
just preview
```

## Inhalte pflegen

| Inhalt | Datei |
| --- | --- |
| Beschreibung, Zielgruppe, üblicher Veranstalter und Portal eines Formats | `src/content/akademien/<format>.json` |
| Datum, Ort, tatsächlicher Veranstalter, Quelle und Hinweise einer Ausgabe | `src/content/termine/<format>-<jahr>.json` |
| Regeln für die Daten | `src/content.config.ts` |
| Einführung und Vereinsgeschichte | `src/pages/index.astro` und `src/pages/verein.astro` |
| Teilnehmen, Mitarbeit, Themenkreise, Mitgliedschaft und Akademie organisieren | `src/pages/mitmachen.astro` |
| Unterstützung für Orgateams auf der Vereinsseite | `src/components/Traegerschaft.astro` |

Lokale Arbeitsunterlagen wie das Soul Document liegen im gitignorierten Ordner `references/`. Zum Bauen der Website reichen die Dateien aus dem Repository.

**Eine Ausgabe hinzufügen.** Kopiere etwa `src/content/termine/akademie-danach-2027.json` in eine neue JSON-Datei. Der Wert von `akademie` entspricht dem Dateinamen des Formats ohne Endung. Trage beide Daten im Format YYYY-MM-DD, den Ort, den Veranstalter dieser Ausgabe und die redaktionelle Quelle ein. `website` enthält den öffentlichen Link, sobald er vorliegt. `hinweis` ist optional. Der Dateiname muss unter den Ausgaben eindeutig sein.

**Ein Format hinzufügen.** Kopiere eine Datei in `src/content/akademien/`. Beschreibe, was Menschen während der Akademie tun und wer teilnehmen kann. Wähle einen kurzen, dauerhaften Dateinamen in Kleinbuchstaben mit Bindestrichen. Er dient zugleich als Sprungziel für Links. Ein Format kann schon vor dem ersten bestätigten Termin erscheinen.

**Eine Verschiebung veröffentlichen.** Ersetze den bisherigen Termindatensatz durch einen Datensatz wie `maerft-2028.json`. Er enthält das angekündigte Jahr und die öffentliche Formulierung. Wenn der Termin feststeht, stelle denselben Eintrag auf `fest` um und ergänze die konkreten Daten. Im Kalender erscheint eine bestätigte Ausgabe bis einschließlich ihres letzten Tages in der Zeitzone Europe/Berlin. Die Formatbeschreibung bleibt danach zugänglich.

**Gestaltung.** Über die Farbkreise unten rechts oder mit `Alt + Umschalt + ← / →` lassen sich auf jeder Seite sieben Designs vergleichen. „Vertraut“ ist voreingestellt. „Original“ zeigt den bisherigen Farbentwurf. Die Auswahl bleibt im lokalen Browserspeicher unter `anfa-design` erhalten. Ohne JavaScript erscheint die Seite in „Vertraut“ ohne Umschalter.

Die Farbpaletten stehen in `src/styles/designs.css`, die gemeinsamen Regeln und die Schrift (Open Sans) in `src/styles/site.css`. Die Namen und die Vorauswahl legt `src/components/Seite.astro` fest. Den Umschalter enthält `src/components/Designwahl.astro`. Das Logo liegt als Vektor in `public/logo.svg` und übernimmt die Textfarbe seiner Umgebung. Gebogene Schrift erzeugt `src/components/Bogen.astro`.

Änderungen an Inhalten benötigen keine Änderung an den Seitenvorlagen. Prüfe jede Änderung mit `just check` und `just build`. Öffne einen Pull Request zur redaktionellen Freigabe. Hinweise und Korrekturen erreichen die Redaktion über die bestehenden Kanäle.

Die ersten Einträge beruhen auf den öffentlichen Veranstaltungstexten und Ausgabekonfigurationen aus Portal Danach sowie den Vereinsankündigungen zur Akademie in Bewegung (vorher Sportakademie für Alle) und zur Verschiebung der Märft. Portalinhalte werden redaktionell übernommen. Aktuelle Mitteilungen des Vereins können ältere Portalangaben ersetzen.

## Veröffentlichung

### Öffentliche Vorschau auf GitHub Pages

1. Öffne im öffentlichen GitHub-Repository **Settings → Pages** und wähle unter **Build and deployment → Source** den Eintrag **GitHub Actions**.
2. Öffne **Actions → GitHub Pages preview → Run workflow** und starte den Workflow auf dem Standardbranch. Danach aktualisiert jeder Push auf diesen Branch die Vorschau. Ein täglicher Lauf hält den Kalender aktuell.
3. Nach dem ersten erfolgreichen Lauf findest du die Adresse unter **Settings → Pages → Visit site**. Die Vorschau funktioniert bereits vor der Einrichtung des Vereinsservers. [GitHub Pages mit Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Wenn ihr das Repository später auf GitHub Free privat stellt, nimmt GitHub die Vorschau offline. Der Pages-Workflow überspringt private Repositories. [Sichtbarkeit eines GitHub-Repositorys ändern](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)

### Vereinsserver

Der GitHub-Workflow prüft und baut Pull Requests und Änderungen auf `main` in derselben Nix-Umgebung. Er baut außerdem täglich um 23:15 UTC und kann manuell gestartet werden. Das Ergebnis in `dist/` kann ein gewöhnlicher Webserver ausliefern.

Für die erste Freischaltung braucht der Linux-Server einen SSH-Zugang für den Deploy-Benutzer, rsync und GNU mv. Der Benutzer muss unter seinem Home-Verzeichnis nach `anfa-site/` schreiben können. Richte den Document Root der Domain auf `anfa-site/current/` in diesem Home-Verzeichnis und ermögliche dem Webserver Lesezugriff. Die erzeugten Seiten gehen von einer Bereitstellung im Stamm der Domain aus.

| Einstellung im GitHub-Repository | Inhalt |
| --- | --- |
| Variable `DEPLOY_HOST` | DNS-Name des Servers |
| Variable `DEPLOY_USER` | SSH-Benutzer auf dem Server |
| Secret `DEPLOY_SSH_KEY` | Privater Schlüssel zum hinterlegten öffentlichen Deploy-Schlüssel |
| Secret `DEPLOY_KNOWN_HOSTS` | Vorab verifizierter known_hosts-Eintrag für den Server |
| Variable `DEPLOY_ENABLED` | Zur Freischaltung auf `true` setzen |

Nach der Freischaltung legen erfolgreiche Builds von `main` eine neue Ausgabe unter `anfa-site/releases/` ab und wechseln den Symlink `current` nach dem vollständigen Upload atomar. Alte Release-Verzeichnisse bleiben für Rollbacks erhalten und können auf dem Server nach Bedarf bereinigt werden.
