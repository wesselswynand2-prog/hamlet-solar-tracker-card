# Hamlet Solar Tracker Card

Home Assistant dashboard card for the **Hamlet Elektries ESP32 single-axis solar tracker**.

- Live sun arc (day/night sky), panel tilt graphic with dashed target position
- Panel and target angle, sun elevation/azimuth, mode, Wi-Fi signal, uptime, wind
- Controls: **Auto / Manual / Stow flat**, manual angle slider, ±5° jog, Flat
- Red fault banner with **Reset fault** button
- Finds the tracker automatically – no setup needed

View is from the south looking north (Southern Hemisphere): **West on the left, East on the right**.

![Preview](preview.png)

## Install (HACS)
1. HACS → ⋮ → **Custom repositories** → add `https://github.com/wesselswynand2-prog/hamlet-solar-tracker-card`, type **Dashboard**.
2. Search **Hamlet Solar Tracker Card** → Download → reload the browser.

## Add to a dashboard
```yaml
type: custom:hamlet-solar-tracker-card
```

### Options
| Option | Default | Description |
|---|---|---|
| `name` | `Solar Tracker` | Title shown top right |
| `tracker` | auto | 4-character ID from "Solar Tracker **xxxx**" – only needed with more than one tracker |
| `logo` | built-in Hamlet Elektries logo | Another logo URL, e.g. `/local/client-logo.png`, or `none` to hide |
| `brand` | – | Text shown instead of a logo when `logo: none` |
| `show_controls` | `true` | Set `false` for a view-only card (e.g. for clients) |

Example with two trackers:
```yaml
type: vertical-stack
cards:
  - type: custom:hamlet-solar-tracker-card
    name: Site 1
    tracker: 3fa2
  - type: custom:hamlet-solar-tracker-card
    name: Site 2
    tracker: 9c1e
    show_controls: false
```

## Requirements
The tracker firmware (MQTT auto-discovery) must be connected to the same MQTT broker as Home Assistant.

© Hamlet Elektries
