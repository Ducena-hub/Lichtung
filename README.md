# Lichtung für macOS

Lichtung bündelt Fokuszeiten und einen Katalog für Safari-Erweiterungen. Die App benötigt kein Konto. Dieses Repository verteilt die Updates für Macs mit Apple-Chip ab macOS 15.

## Aktualisieren

Öffne in Lichtung **Einrichtung → Updates**. Ab Version 0.2.6 kannst du unter **Update-Quelle** das Projekt `Ducena-hub/Lichtung` eintragen. Wähle **Nach Updates suchen** und prüfe die Änderungen vor der Installation. Die automatische Suche beim Start ist freiwillig. Für eine rein lokale Suche leere das Projektfeld.

Die App prüft die signierte Versionsdatei und anschließend die Prüfsumme des Pakets. Die Installation benötigt deine macOS-Freigabe und wartet auf eine Pause zwischen Fokuszeiten. Bei GitHub-Anfragen erhält GitHub Verbindungsdaten wie deine IP-Adresse.

## Erste Installation

[Neueste Veröffentlichung](https://github.com/Ducena-hub/Lichtung/releases/latest) öffnen und beide Dateien für arm64 laden. Die JSON-Datei enthält die signierten Versionsinformationen. Entpacke die ZIP-Datei und öffne Lichtung im Ordner Paket. Die Einrichtung des Hintergrunddienstes erfordert Administratorrechte.

Dies ist eine Entwicklungsversion mit eigener Update-Signatur. Sie ist nicht von Apple notarisiert. macOS kann den Start verhindern. Die Signaturprüfung in der App schützt künftige Updates. Sie ersetzt bei einer Erstinstallation keine unabhängige Prüfung der Herkunft.

## Vor der ersten Fokuszeit

Speichere deine Arbeit. Manche Sperren gelten für den gesamten Mac und alle Benutzer. Im strengen Modus kannst du die Fokuszeit nicht vorzeitig beenden. Prüfe die Einstellungen zuerst mit einer kurzen abbrechbaren Sitzung. Bei Bedarf lässt sich der Hintergrunddienst über die Einrichtung mit Administratorfreigabe entfernen.
