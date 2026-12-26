# Trockenbau Geldverteiler – eigenständige Version (Web, Android, iOS)

Version 2.19.1 · © 2026 Miroslav Bojanic · alle Rechte vorbehalten

Alle Dateien liegen **in einer Ebene ohne Unterordner**. So lassen sie sich am iPhone in einem Rutsch markieren und auf GitHub hochladen. Die Ordner, die Android und iOS brauchen, legt GitHub beim Bauen selbst an.

## Dateien (25)

| Datei | Wofür |
|---|---|
| index.html | die App |
| sw.js | Offline-Speicher, Teilen-Ziel (Android) |
| manifest.webmanifest | App-Name, Symbol, Teilen-Ziel |
| anbieter.js | **deine Anbieter-Angaben** für Impressum und Datenschutz – ausfüllen! |
| impressum.html, datenschutz.html, nutzungsbedingungen.html, support.html | öffentliche Seiten, auch als Links für App Store und Google Play |
| werbung.html | Werbeseite mit QR-Code, Beispielrechner und Installationsanleitung (Deutsch und Serbisch) |
| icon-1024.png, icon-512.png, icon-192.png, icon-180.png, icon-maskable-512.png, favicon-32.png | App-Symbole |
| jspdf.umd.min.js, pdf.min.js, pdf.worker.min.js, LICENSE-jspdf.txt, LICENSE-pdfjs.txt, LICENSE-fflate.txt | PDF-Programme mit Lizenz – liegen im Paket, damit die App keine fremden Server aufruft (Datenschutz) |
| build.yml | automatischer Bau – muss nach `.github/workflows/` verschoben werden (Schritt 3) |
| package.json, capacitor.config.json | Einstellungen für die Android- und iOS-App |
| README.md | diese Anleitung |

## 1. Hochladen am iPhone

1. ZIP in der Dateien-App sichern und antippen → es entsteht ein Ordner mit den Dateien.
2. In **Safari** github.com öffnen (nicht die GitHub-App) → unten „aA“ → **„Desktop-Website anfordern“**.
3. Neues Repository anlegen: Name **trockenbau** (klein geschrieben), **Public**.
4. **„Add file“ → „Upload files“ → „choose your files“**, im Ordner alle Dateien markieren → **„Commit changes“**.

## 2. build.yml an die richtige Stelle schieben (einmalig)

1. Im Repository **build.yml** antippen → **Stift-Symbol** (Edit).
2. Oben im Feld mit dem Dateinamen **ganz vorne** `.github/workflows/` eintippen. GitHub macht aus jedem `/` einen Ordner. Danach steht dort: `.github/workflows/build.yml`.
3. **„Commit changes“**. Fertig – die Datei liegt jetzt im richtigen Ordner.

## 3. Seite einschalten

1. **Settings → Pages → Source: „GitHub Actions“** wählen.
2. Oben auf **Actions** tippen: Der Lauf „Bauen und veröffentlichen“ startet bei jedem Hochladen. Nach 1–2 Minuten grüner Haken.
3. Die App läuft dann unter **https://mikimaus85.github.io/trockenbau/** – in Safari öffnen → Teilen → **„Zum Home-Bildschirm“**.

Kostenloses GitHub Pages gibt es nur für **öffentliche** Repositories. Die Daten der App liegen nie auf GitHub, nur das Programm. Wer den Programmcode nicht öffentlich zeigen möchte, braucht GitHub Pro (privates Repository mit Pages).

## 4. Anbieter-Angaben (Pflicht vor dem Verkauf)

`anbieter.js` antippen → Stift → Straße, PLZ/Ort und E-Mail eintragen → „Commit changes“. Die Angaben erscheinen in der App unter „Rechtliches & Info“ und auf den Seiten impressum.html und datenschutz.html.

## 5. Updates

Neue `index.html` hochladen (alte ersetzen) **und** in `sw.js` die Zeile `const VERSION='tbgv-2.19.1-1';` hochzählen (z. B. `tbgv-2.19.1-2`). Ohne neue VERSION behalten die Geräte die alte Fassung. Die Daten bleiben erhalten.

## 6. Android- und iOS-App bauen

**Actions → „Bauen und veröffentlichen“ → „Run workflow“**, Häkchen bei Android und/oder iOS → grün starten. Nach 10–20 Minuten unter dem Lauf bei **Artifacts**:

- **android**: `app-debug.apk` (zum Testen direkt aufs Handy) und `app-release.aab` (für Google Play)
- **ios**: Xcode-Archiv (Prüfbau). Mit hinterlegten Apple-Schlüsseln lädt der Lauf direkt zu TestFlight hoch.

Signatur-Schlüssel als **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Inhalt |
|---|---|
| ANDROID_KEYSTORE_BASE64 | Upload-Keystore (.jks) als Base64 |
| ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD | Passwörter und Alias dazu |
| APPSTORE_API_KEY_P8_BASE64 | App-Store-Connect-API-Schlüssel (.p8) als Base64 |
| APPSTORE_KEY_ID, APPSTORE_ISSUER_ID | aus App Store Connect → Benutzer und Zugriff → Integrationen |
| APPLE_TEAM_ID | 10-stellige Team-ID aus developer.apple.com |

Einzelheiten, Kosten und Prüfregeln: **Store-Dokumentation (PDF)**.

## Haftung

Die App rechnet mit Planungswerten und ersetzt keine Steuerberatung. Siehe nutzungsbedingungen.html.
