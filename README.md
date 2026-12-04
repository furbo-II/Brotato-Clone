# Blob Brigade

Koop-Arena-Survival im Browser: 1–5 Spieler, Himmel gegen Hölle, Schleim gegen das Nichts.
Alles steckt in einer einzigen HTML-Datei, ohne Installation.

## Spielen

- **Online:** die GitHub-Pages-Seite dieses Repos öffnen (siehe „About“ rechts oben).
- **Lokal:** `index.html` herunterladen und im Browser öffnen.

**Koop:** Ein Spieler hostet und teilt den Raumcode, die anderen treten bei (online per PeerJS/WebRTC).
Zum Testen geht es auch mit mehreren Tabs im selben Browser.

## Inhalt

| Pfad | Was |
|---|---|
| `index.html` | Aktuelle Version (v11: schwerer – schnelle Gegnertypen +30–35 %, Koop und Bosse deutlich zäher, glattere Schadenskurve, Bellum härter, Wächterschrein/Fabricator, Alchemista und Lux Machina gedämpft, Lux-Abpraller springen von Gegner zu Gegner) |
| `versionen/` | Ältere Stände: v10 (Playtest-Feedback: Schadensanzeige, Auto-Zielen, Bereit-Knopf, Bossmuster), v9 (vier neue Orden, Wächterschrein-Stufen), v8 (alle Builds näher an 50 % auf Apocalypsis), v7 (stärkere Signatur-Reliquien), v6 (Reliquien-System, Builds), v5 (Zwischenbosse, Schwierigkeitsstufen), v4 (zehn Schleimorden), v3 (Sound und Musik), v2 (Sanctum & Inferno), v1 (Hüpfer), v0 (Original) |
| `studien/` | Design-Studien: Gegner, Grimdark-Blobs, Mockup der Spielszene |
| `wiki/` | Codex: das Wiki zum Spiel (`/wiki/` auf der Pages-Seite) |
| `icons/` | Die 96 Item- und Waffen-Icons als SVG (`blob-icons.js`) mit Vorschau |

## Wiki aktualisieren

Alle Zahlen im Wiki kommen direkt aus `index.html`. Nach Änderungen am Spiel (z. B. Balancing) neu erzeugen:

```
npm i -D playwright   # einmalig, falls nicht vorhanden
node wiki/build.js
```

Das schreibt `wiki/data.js` und die Porträts in `wiki/img/`. Beides mit einchecken.

## Mitmachen

Issues und Pull Requests sind willkommen. Bitte Änderungen an `index.html` vorher kurz im Spiel testen.
