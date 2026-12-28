# Candyglass UI

A UI made of see-through plastic, in the spirit of the clear gadgets of around 2000.

**[Try the demo](https://charlie5188.github.io/candyglass/)** · **[See the UI kit](https://charlie5188.github.io/candyglass/kit/)** · **[Watch the film](https://charlie5188.github.io/candyglass/docs/film.mp4)** (1 min, with sound)

[![The title Candyglass UI printed on a sunlit desk, with a thick piece of clear blue plastic sliding over it and bending the letters. Opens the film.](docs/film.jpg)](https://charlie5188.github.io/candyglass/docs/film.mp4)

![The demo in four themes: mail, messenger, music player, timer and theme editor as windows of coloured clear plastic on a printed desk.](docs/demo.jpg)

This repository holds two things:

- **The demo**, `index.html`. A small desktop with mail, a messenger, a music player, a virtual pet that counts down, and a theme editor. Its buttons, fields, switches, tabs and other basic parts are the ones from the kit. You can move, resize and minimise the windows. The plastic bends and tints what lies behind it.
- **The kit**, `kit/`. The controls of the demo, made ready for ordinary web pages: more than 30 parts, 15 themes, light and dark, three sizes. Plain HTML and CSS with two scripts. No framework, no build step. Menus, dialogs, tabs and other parts get their behaviour, such as keyboard and focus, from [UI SDK](https://ui-sdk.dev). For an app that should look and move like the demo, there are windows of clear plastic on a desk: drag them, resize them, roll them up, or let them fill the desk.

## Use the kit

Copy `candyglass.css`, `ui-sdk.js`, `candyglass.js` and, if you want the ready themes, `themes.css` from [`kit/`](kit) into your project.

```html
<!DOCTYPE html>
<html lang="en" data-cl-theme="bondi" style="color-scheme: light dark">
<head>
  <link rel="stylesheet" href="candyglass.css">
  <link rel="stylesheet" href="themes.css">
</head>
<body class="cl-page">
  <button class="cl-button cl-primary" type="button">Save</button>
  <button class="cl-button" type="button">Cancel</button>
  <script src="ui-sdk.js"></script>
  <script src="candyglass.js"></script>
</body>
</html>
```

- [The kit page](https://charlie5188.github.io/candyglass/kit/) shows every part. Each one has a key that copies its HTML.
- Sounds are optional. Add [`candyglass-sound.js`](kit/candyglass-sound.js) and turn them on with `Candyglass.sound(true)`.
- [CANDYGLASS.md](kit/CANDYGLASS.md) is the full guide: themes, rules, script and parts. It is plain text, so you can also give it to an AI agent.
- [example.html](kit/example.html) is a small page to start from. [example-windows.html](kit/example-windows.html) is the same for windows on a desk.

![The kit page: a team table with tabs and a search field in a clear teal window on a desk, beside the theme panel.](docs/kit.jpg)

## Themes

Pick a ready one with `data-cl-theme`, or set your own colours:

```css
:root {
  --cl-primary: #2f6fed;
  --cl-key: #f6f6f4;
  --cl-shell: #8fc1ec;
}
```

The kit works out the edges, shades, print and glow from these colours. You can also find a look in the Theme Editor of the demo, press **Copy settings**, and hand the text to the kit:

```js
Candyglass.theme({"tint":"grape","body":"one","clarity":64,"frost":8});
```

The windows and the desk have more settings, all optional. See [CANDYGLASS.md](kit/CANDYGLASS.md).

## Browsers

Built and tested in Chrome and Safari 27 on a Mac. The demo is also tested in the iPhone simulator. The edges of the plastic bend what lies behind them in all of these, in the demo and in the kit. This part is drawn with WebGL. Firefox is not tested yet.

## What is only a prototype

The demo is a design study. Its mail, chats and people are made up, syncing and uploads are simulated, and nothing leaves your browser. The five songs were arranged for this page; it loads one only when you play it. In the film, the middle part shows the real page; the night and the sunlight at both ends were added to it.

The kit is version 0.3, and the UI SDK in it is a beta. Names of classes and variables may still change. If you used 0.1, see ["From 0.1 to 0.2"](kit/CANDYGLASS.md#from-01-to-02). In the kit, a window does not remember its place when the page is loaded again.

## Credits and license

The desk of the demo is drawn with [Paper Shaders](https://shaders.paper.design). The parts of the kit behave with [UI SDK](https://ui-sdk.dev) by Vercel. Fonts: Space Grotesk and DM Mono. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

This is a personal project. It is not affiliated with the makers of the products that inspired it, and it contains none of their logos or artwork.

[MIT](LICENSE), except for the music in `music/` and the film. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
