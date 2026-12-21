# 🎄 Dingo Weihnachtsläufer für Home Assistant

![Vorschau: Dingo Weihnachtsläufer in der Home-Assistant-Kopfleiste am PC und in der Companion-App](https://raw.githubusercontent.com/Dingosworld/weihnachtslaeufer/main/docs/vorschau.png)

Ein Dackel mit Weihnachtsmütze, der Weihnachtsmann mit Geschenkesack, ein Weihnachtswichtel, ein Elch mit Schal oder ein Engelchen läuft ab und zu oben durch die Kopfleiste von Home Assistant.
Das klappt auf allen Dashboards, im Browser und in der Companion-App, und auch für Benutzer ohne Admin-Rechte.

*A dachshund in a Santa hat, Santa Claus with his sack, a Christmas gnome, a moose or a little angel walks along the Home Assistant top bar now and then – on every dashboard, in the browser and in the Companion app.*

## Funktionen

- **Figur:** Dackel mit Mütze, Weihnachtsmann mit Sack, Weihnachtswichtel, Elch mit Schal, Engelchen (schwebt mit flatternden Flügeln) oder abwechselnd (zufällig)
- **Tempo:** wie schnell die Figur läuft
- **Pause von bis:** wie oft sie kommt (zufällige Wartezeit zwischen Minimum und Maximum)
- **Zeitraum:** von welchem bis zu welchem Tag sie kommt
- **Ein/Aus-Schalter**
- **Knopf „Jetzt loslaufen“:** die Figur läuft sofort auf allen offenen Bildschirmen los
- Klicks gehen durch die Figur hindurch, sie stört also nicht
- Änderungen wirken sofort, ohne Neustart

## Installation über HACS

1. HACS öffnen → oben rechts **⋮** → **Benutzerdefinierte Repositories**
2. Repository: `https://github.com/Dingosworld/weihnachtslaeufer`, Typ: **Integration** → **Hinzufügen**
3. „Dingo Weihnachtsläufer“ suchen und **Herunterladen**
4. Home Assistant **neu starten**
5. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Dingo Weihnachtsläufer**
6. Browser einmal neu laden (Strg+F5). In der Companion-App die App einmal ganz schließen und neu öffnen.

## Manuelle Installation

Den Ordner `custom_components/weihnachtslaeufer` nach `/config/custom_components/` kopieren, Home Assistant neu starten und die Integration hinzufügen.

## Einstellen

Alles geht auf zwei Wegen:

- **Einstellungen → Geräte & Dienste → Dingo Weihnachtsläufer → Konfigurieren:** ein Formular mit allen Einstellungen
- **Gerät „Dingo Weihnachtsläufer“:** jede Einstellung ist eine eigene Entität und kann auf jedes Dashboard gelegt oder per Automation geändert werden

| Entität | Bedeutung |
|---|---|
| `switch.weihnachtslaufer_eingeschaltet` | an/aus |
| `select.weihnachtslaufer_figur` | Dackel, Weihnachtsmann, Wichtel, Elch, Engelchen oder abwechselnd |
| `number.weihnachtslaufer_tempo` | Tempo in Bildpunkten pro Sekunde (30–400) |
| `number.weihnachtslaufer_pause_mindestens` | kürzeste Pause in Minuten |
| `number.weihnachtslaufer_pause_hochstens` | längste Pause in Minuten |
| `date.weihnachtslaufer_aktiv_ab` / `date.weihnachtslaufer_aktiv_bis` | Zeitraum |
| `button.weihnachtslaufer_jetzt_loslaufen` | sofort loslaufen |

Die genauen Entitäts-IDs können je nach Sprache abweichen.

### Beispiel-Karte

```yaml
type: entities
title: Dingo Weihnachtsläufer
entities:
  - entity: switch.weihnachtslaufer_eingeschaltet
  - entity: select.weihnachtslaufer_figur
  - entity: number.weihnachtslaufer_tempo
  - entity: number.weihnachtslaufer_pause_mindestens
  - entity: number.weihnachtslaufer_pause_hochstens
  - entity: date.weihnachtslaufer_aktiv_ab
  - entity: date.weihnachtslaufer_aktiv_bis
  - entity: button.weihnachtslaufer_jetzt_loslaufen
```

## Testen

In der Browser-Konsole (F12):

```js
weihnachtslaeufer.lauf("dackel")
weihnachtslaeufer.lauf("weihnachtsmann")
weihnachtslaeufer.lauf("wichtel")
weihnachtslaeufer.lauf("elch")
weihnachtslaeufer.lauf("engel")
```

## Wie es funktioniert

Die Integration liefert eine kleine JavaScript-Datei aus und lädt sie automatisch in jede Home-Assistant-Oberfläche. Eine Dashboard-Ressource ist dafür nicht nötig.
Die Oberfläche holt sich die Einstellungen live über einen eigenen Websocket-Befehl. Die Figuren sind als SVG gezeichnet, es werden keine Bilder aus dem Internet geladen.

## Lizenz

MIT
