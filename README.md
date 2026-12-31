# Pawstellation

A 3D game for children about cosmic pets. Choose your first pet, explore ten planets, make friends with 40 magical pets and calm the giants of the planets. Tomate, an angel dog, shows you the way.

This repository holds the finished game, ready to play. It needs no account and no server: your game is saved in your own browser.

## Play it on your computer

The game must be opened through a small web server, not by a double click on `index.html`:

```bash
git clone https://github.com/denphi/petstellation.git
cd petstellation
python3 -m http.server 8000
```

Then open http://localhost:8000 in the browser. It runs on computers, tablets and phones.

## Thanks

A game by DENPHI STUDIO, with thanks to Laura and Alejo. Made with TypeScript, [Three.js](https://threejs.org) (MIT licence, see `THREE-LICENSE.txt`) and Blender.

Real animal voices, cut and changed for the game:

* [Jaguar](https://commons.wikimedia.org/wiki/File:Jaguar_saw.flac) by About Zoos, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* [Little penguin](https://commons.wikimedia.org/wiki/File:Little_Penguin_(Eudyptula_minor).ogg) by Benchill, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
* [African penguin](https://commons.wikimedia.org/wiki/File:Vocal-individuality-cues-in-the-African-penguin-(Spheniscus-demersus)-a-source-filter-theory-srep17255-s2.oga) by L. Favaro and others, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
