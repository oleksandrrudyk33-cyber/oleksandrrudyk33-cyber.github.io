# Лінія обвалу (3D, браузер)

Перероблена на three.js гра «Лінія обвалу» (Godot, версія 0.11). Адреса: /obval/.

- `index.html`, `game.js` (зібраний), `fonts/`, `sfx/`: те, що відкриває браузер.
- `src/rules.js`: правила (сила, міцність, ціни, опори, зірки); `src/levels.js`: десять споруд; `src/world.js`: краєвиди;
  `src/arsenal.js`: 30 вигаданих моделей; `src/geo.js`: форми й матеріали; `src/fx.js`: уламки, пил, приціл; `src/audio.js`: звук; `src/game.js`: решта.
- Збірка: `npm i three esbuild`, далі `esbuild src/game.js --bundle --minify --format=iife --target=es2020 --outfile=game.js`. Після змін збільшуйте `?v=` біля game.js в index.html.
- `?q=0…4` в адресі закріплює щабель графіки; без нього гра сама спрощує графіку, коли кадри повільні.
- Збереження: localStorage `obval.save.v1`.

Усі числа в грі умовні: це правила настільної гри, а метальники вигадані й не мають внутрішньої будови.
Записи звуків дерева, глини, каменю й обвалу взято з версії 0.11. Шрифти: Dela Gothic One і Golos Text (SIL OFL). three.js: MIT.
