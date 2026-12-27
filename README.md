# Ronin

A living, animated desktop for macOS. It's a samurai world drawn in real time behind your windows: a straw-hat ronin stands on a hill beside a torii gate while wind moves through the grass, petals and mist.

Built as a native Swift app that hosts a three.js scene.

## What it does

- **Living world:** the sky follows the real time of day, with sunrise, sunset, night and a moon, and the weather shows real rain, snow, cloud and thunder (from Open-Meteo). The ronin reacts to the cursor.
- **Desktop info:** a large clock, the date, the weather and your Mac's battery level.
- **Launcher:** your favourite apps, plus an animated scroll listing all your apps. Click one to open it.
- **Music:** play, pause and skip for Music and Spotify.
- **ASFA:** if [ASFA](https://github.com/3yther/asfa) is running on the same Mac, its button takes you into it, full screen, by one of four ways in, dealt like cards so all four come round before any comes back: the desktop is cut open onto a run of torii gates; the ronin lets the dark out across the field; lightning finds the sword; or the field floods and you go under. Every one ends on exactly the picture ASFA opens with, so you can't see the change of windows. A click skips it.
- **This morning:** from five until noon, a few lines from ASFA beside the date: roles closing, today's session, and anything that needs you.
- **The Great Wave:** a second desktop to choose instead of the samurai field. Hokusai's print, moving, with the same apps, song, notes and to-do list set on it. The date, weather and list stay behind a Today button. It follows the sun from paper to dusk to an indigo night, and going into ASFA lifts the colours back to ink. Choose it in ASFA, under System, "Your desktop". The scan is [The Met's](https://www.metmuseum.org/art/collection/search/45434), in the public domain.
- **Notes:** your Obsidian vault as constellations in the night sky, with a scroll to read and jot notes.
- **Easter egg:** click the katana in the foreground. It flies to the ronin, darkness gathers round him, and he cuts the screen open along a torn rift into the void, which then seals.

## Build

You need macOS 14 or later on Apple silicon, and Apple's Command Line Tools (`xcode-select --install`).

```sh
./build.sh
open build/Ronin.app
```

If you change anything in `web/src`, rebuild the scene first. This needs Node.

```sh
npm install
npm run web
./build.sh
```

## Layout

| Path | What's in it |
| --- | --- |
| `app/main.swift` | The macOS app: the desktop-level window, WKWebView, battery, weather, music and app launching |
| `web/src/` | The three.js scene and its shaders. `main.js` is the entry point and `cut.js` is the sword Easter egg, `torii.js` the gates, `gate.js` the first way into ASFA and `ways.js` the other three (`expand.js`, `storm.js`, `water.js`, which share `film.js` and `bolts.js`; `koi.js` is the carp), `asfa.js` which one you get, `birth.js` the ending they share, `score.js` their sound, `mind.js` the picture ASFA opens with. `wave.js` is the Great Wave desktop and `wavecss.js` how things are set on it |
| `web/dist/` | The built scene, textures and font that get bundled into the app |
| `art/` | Scripts that generate the mountain and scroll textures |

The weather defaults to London. To use your own location, save it in the app's settings:

```sh
defaults write local.amir.ronin coordinates '<array><real>51.51</real><real>-0.13</real></array>'
defaults write local.amir.ronin place "London"
```
