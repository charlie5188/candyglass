# Candyglass UI

Opaque plastic for what you work with, see-through plastic for the case and for what lies on top.
Plain HTML with classes: one stylesheet, two scripts, no framework and no build step. A third script adds sounds, if you want them. This is version 0.3.
This file is written for people and for AI agents. Read "Rules" before you build a screen.

## Set up

```html
<link rel="stylesheet" href="candyglass.css">
<link rel="stylesheet" href="themes.css">   <!-- only for the ready themes -->

<html data-cl-theme="bondi" style="color-scheme: light dark">
<body class="cl-page">
  …
  <script src="ui-sdk.js"></script>        <!-- how menus, dialogs, tabs and so on behave -->
  <script src="candyglass.js"></script>    <!-- the plastic -->
</body>
```

- `cl-page` on `<body>` sets the ground and the type. Leave it out if the page has its own; every part still works.
- The kit asks for Space Grotesk and DM Mono, and uses the system font if the page does not load them. To use your own: `--cl-font`, `--cl-font-mono`.
- `color-scheme: light dark` on `:root` makes everything follow the system. `light` or `dark` fixes it.
- All classes start with `cl-` and all variables with `--cl-`. The kit has no rule for bare elements, so it does not touch the rest of the page.

## Theme

Fifteen themes are ready in themes.css. Name one with `data-cl-theme` on `<html>`, or on any part of a page:
`bondi`, `strawberry`, `jewel`, `ice`, `clear`, `tangerine`, `atomic-purple`, `dot-matrix`, `watermelon`, `lime`, `cartridge`, `hotline`, `glyph`, `sixteen-bit`, `model-kit`.

For colours of your own, set these on `:root`, after candyglass.css. Everything else is worked out from them. Do not edit candyglass.css.

| Variable | What it colours |
|---|---|
| `--cl-primary` | What is on, how much, what is unread, and the main key. Any colour: the print on it turns black or white by itself. |
| `--cl-surface` | The ground of the page. Usually `light-dark(#fff, #1b1b1d)`. |
| `--cl-key` | The keys. |
| `--cl-key-tone` | `dark` or `light`. Only if the keys are of the other tone than the page, such as black keys on white. |
| `--cl-shell` | The clear plastic of menu, popover, dialog and toast, and of the case and window if they have no colour of their own. |
| `--cl-danger` | What cannot be undone, and what went wrong. If Primary is red or pink, make it an amber such as `#f2c230`. |

`cl-small` and `cl-large` change the size of a part, or of everything inside the element they stand on.
A piece of a page with colours of its own gets the class `cl-theme` and the variables in its `style`.

### Settings from the demo

The Theme Editor of the [demo](https://charlie5188.github.io/candyglass/) has a key "Copy settings". The kit understands that text as it is:

```html
<script src="candyglass.js"></script>
<script>Candyglass.theme({"tint":"grape","body":"one","clarity":64,"frost":8})</script>
```

- It sets the variables below on `<html>`, or on the element you give as a second argument. `Candyglass.theme(null)` takes them off again.
- What the text leaves out gets the value the demo starts with.
- To have CSS instead of a script, open the kit page, press "Paste settings" in its theme panel, and then "Copy theme".
- Not taken over, because the kit has no such thing: the picture on the desk, the fine texture of the keys, and the choice between kinds of click. The demo's "Rim" body becomes a title bar with a plastic of its own.

## Desk and window

For an app that should look and move like the demo: windows of clear plastic on a desk. An ordinary website does not need them. `example-windows.html` is a page to start from.

```html
<body class="cl-page cl-desk">
  <main class="cl-case cl-window" id="mail" aria-label="Mail" data-cl-min="420,300" style="left: 80px; top: 60px; width: 720px; height: 460px">
    <header class="cl-bar"><h1>Mail</h1> … a field, the main key … </header>
    <div class="cl-panes" style="grid-template-columns: 150px 1fr">
      <nav class="cl-open cl-tabs cl-vertical"> … </nav>
      <div class="cl-plate"> … </div>
    </div>
  </main>
  <section class="cl-case cl-window" id="note" aria-label="Note" data-cl-fixed hidden style="left: 700px; top: 300px; width: 280px; height: 220px"> … </section>
  <button class="cl-button" type="button" data-cl-open="note">Show note</button>
```

- `cl-window` stands directly inside a `cl-desk`, or in any element with `position: relative`. You give it a place and a size in its `style`.
- The script does the rest: people drag a window by any part of its plastic, pull at its edges and corners, and touch it to bring it to the front. A plate, a key or a field does not start a drag. With a finger, people move a window by its title bar. Anywhere else a finger scrolls.
- Three keys stand in the top edge: close, roll up to the title, and fill the desk. A double click on the title bar rolls up too. Esc leaves the full size.
- With the keyboard, people go to one of the three keys. Arrow keys move the window there, and Shift with arrow keys changes its size. A window you close gives the focus back to what opened it, or to a `data-cl-open` button for it that is in sight.
- `data-cl-min="420,300"` is the least width and height. `data-cl-fixed` keeps the size; the third key is then dead.
- `data-cl-open="id"` on a button opens a window, or brings it to the front. From a script: `Candyglass.open('id')`, `Candyglass.close('id')`. Always leave a way to open a window again that can be closed.
- Before it acts, a window sends `cl-close`, `cl-roll` or `cl-zoom`. `event.preventDefault()` stops it, for example to save first, or to shrink the window into a dock of your own.
- `cl-panes` puts several plates side by side. `cl-open` is a part of it without a plate, such as a list of folders. It stands on the inside of the window.
- At 860 px or less, windows are parts of the page, one below the other, without the three keys.
- The place of a window is not kept when the page is loaded again. Keep it yourself if your app needs it.

## Desk and case

The same shell where nothing has to move: one app that fills the page, or a panel beside it. To keep a window in its place, leave out `cl-window`.

```html
<body class="cl-page cl-desk">
  <main class="cl-case">
    <header class="cl-bar"><h1>Notes</h1> … a field, the main key … </header>
    <ui-tabs default-value="all">
      <ui-tabs-list class="cl-tabs"> … </ui-tabs-list>
      <div class="cl-plate"> … a ui-tabs-panel for each tab … </div>
    </ui-tabs>
  </main>
  <script src="ui-sdk.js"></script>
  <script src="candyglass.js"></script>
</body>
```

- `cl-desk` is the ground. On `<body>` it stays in place while the page scrolls. It can also be a part of a page.
- `cl-case` holds the app. You set its width and margin. Give it room on all sides, or the desk does not show.
- `cl-bar` is the title bar. It comes first. A theme can give it a plastic of its own.
- `cl-plate` is solid and holds what people read and work with. For several plates side by side, put them in a `cl-panes`. Only a title, tabs and a few keys may stand on the plastic itself.
- Put `cl-table-scroll` around a wide table, inside the plate. When the table does not fit, it scrolls sideways and gets the scroll bar of the kit along its foot.
- Put `cl-scroll` on a list or a text that may get longer than its place, and give it a height. It gets the scroll bar of the kit. A plate of a window, a popover or a dialog has it by itself.

### Plastic, inside and light

The ready themes set all of this. For a theme of your own, these are the variables. None of them is needed. The easiest way to find values is the Theme Editor of the demo.

| Variable | What it does |
|---|---|
| `--cl-case` | The plastic of the case. If you do not set it, it is `--cl-shell`. |
| `--cl-solid` | How much colour the plastic has, from 0 (clear) to 1 (opaque). |
| `--cl-case-2`, `--cl-solid-2` | A second plastic below the title bar. |
| `--cl-plate` | The plates. |
| `--cl-board` | The inside of the case, which shows through the plastic. |
| `--cl-desk` | The desk. |
| `--cl-edge` | How wide the clear edge is: 28px. |
| `--cl-frost` | How hazy the plastic is, from 0 to 1. |
| `--cl-case-bend` | How strongly the edge bends what lies behind it. |
| `--cl-fringe`, `--cl-fringe-from` | The thin line of colour where the edge bends something with much contrast: how strong, and from which contrast on. 0 for none. |
| `--cl-ribs`, `--cl-rib-width`, `--cl-rib-reach` | The ribs in the plastic: how clearly they show, how thick they are, and how far they reach in. |
| `--cl-detail`, `--cl-marks` | How clearly the board inside shows, and how much is printed on it. |
| `--cl-vents` | The slots beside the title: `var(--cl-slots)`, `var(--cl-holes)`, `var(--cl-grip)` or `none`. |
| `--cl-light-angle`, `--cl-light-height`, `--cl-light-spread`, `--cl-light-strength` | The lamp over the desk. |
| `--cl-bar-tone`, `--cl-bay-tone`, `--cl-plate-tone` | `dark` or `light`: the tone of the title bar, of the plastic below it, and of the plates. Set it if it is not the tone of the page, so that text stays readable. |

## Colours to read

For what you draw yourself, read these and do not set them: `--cl-ink` for text, `--cl-ink-2` for less important text, `--cl-line` for lines, `--cl-soft` for a quiet fill.

## Rules

1. **One main key.** At most one `cl-primary` button in view. If two seem right, one of them is not the main thing.
2. **See-through needs something behind it.** Use it for what lies on top of the page, and for a case on a desk. On a plain page there is nothing to see through.
3. **Primary means something.** On, how much, unread, main key. Never as decoration, a heading colour or a background.
4. **Light shows where you are.** It glows by itself on the open tab, the chosen row and the field you type in. Do not add glows or shadows.
5. **Never colour alone.** Danger always comes with its sign or with words.
6. **Say what to do.** An error says how to put it right. An empty place says what will be there. A key says what it does: "Delete", not "OK".
7. **Undo before asking.** If it can be undone, do it and offer Undo in a toast. Use `Candyglass.confirm` only for what cannot.
8. **Few plates.** Space first, then a separator, then a card. No card inside a card. One case on a screen, or a few windows.
9. **Use the real element.** `button`, `a`, `input`, `details`, and the `ui-` tags as they stand in "Parts". They bring the keyboard, forms and screen readers with them. No `div` that acts as a button.
10. **Do not restyle parts.** No own background, border, radius or shadow on a `cl-` element. Lay them out from outside.
11. A key with only an icon needs `aria-label`, and a tooltip that shows it.
12. Icons: any set drawn as lines on 24 px, such as Lucide, as `<svg class="cl-icon">`.

### Which part

| You want | Use | Not |
|---|---|---|
| On or off, at once | Switch | Checkbox |
| Choose any number, saved with a form | Checkbox | Switch |
| One of 2 to 4 ways to show something | Segmented control | Tabs |
| One of a few that need explaining | Radio | Select |
| One of many | Select | Menu |
| One of so many that typing is quicker | Combobox | Select |
| A small whole number, changed by one or two | Number field | Slider |
| A rough amount | Slider | Number field |
| Several rough amounts, set against each other in a small space | Knobs | Sliders |
| One exact value out of a long range | Dial | Slider |
| Bold, starred, muted | Toggle | Switch |
| One main way to do it, and a few others | Split button | Two buttons |
| Things to do with one item | Menu | Select |
| Go to another page of the same thing | Tabs | Segmented control |
| Tell that something was done | Toast | Alert |
| Tell about something that stays true | Alert | Toast |
| A question that must be answered | Dialog | Popover |
| A whole app that looks like a gadget | Case on a desk | Card |
| Several tools in use at the same time | Windows on a desk | Dialogs |

## Script

```js
Candyglass.toast('Draft saved');
Candyglass.toast('Message deleted', { action: 'Undo', onAction: restore });   // ms: how long, 4000, or 8000 with an action
if (await Candyglass.confirm({ title: 'Delete the draft?', text: 'It cannot be brought back.', ok: 'Delete', cancel: 'Cancel', danger: true })) remove();
```

- `ui-sdk.js` has to come before `candyglass.js`. It holds [UI SDK](https://ui-sdk.dev) by Vercel, which does the work of every tag that starts with `ui-`: keyboard, focus, screen reader, position. Its documentation applies to these tags. It is a beta (0.1.0-beta.26).
- The `<button>` or `<input>` inside a `ui-` tag is the real one. The classes go on it, and on the content part.
- Give what is closed at first the attribute `hidden`, as in the parts below. Then it does not flash up while the page loads.
- Events of the `ui-` tags carry the value in `event.detail.value`, and do not bubble: listen on the tag itself. Menu: `action`. Select, combobox, tabs, number field and a group of toggles: `valuechange`. One toggle: `pressedchange`. Dialog, menu and popover: `openchange`.
- In a form, give `ui-select`, `ui-combobox` or `ui-number-input` a `name`, and read it with `new FormData(form)`.
- From a script: `dialog.api.open()`, `dialog.api.close()`. The same for menu and popover.
- A key that stands elsewhere opens a part by its id: `<ui-dialog-trigger for="invite"><button …>`. So one menu can serve every row of a table: put `payload="…"` on each trigger and listen for `payloadchange` on the menu.
- Combobox: only what is on the list counts. `allow-custom-value` lets any text stay.
- Slider, knob and dial: when a script sets the value, send an `input` event after it. Without one, a knob or a dial stays where it was, and the line of a slider does not follow in Safari.
- Knob and dial: the control is the `<input type="range">` inside. Read its `value` and listen for `input` and `change` as with any other. `min`, `max` and `step` say how it turns, and `data-cl-unit` adds a unit. The number next to a dial is filled in for you. One step is one rib of the dial, so give it a `step` that fits the range: 100 steps or more.
- Number field: it rolls whole numbers from nought up, so it needs `min="0"` or more. It has as many drums as `max` has figures.
- File upload: `Candyglass.upload(element, async (file, { progress, signal }) => { … }, { onRemove, text })`. You send the file and call `progress` with 0 to 1. If your function throws, the field says that it failed. `signal` is aborted when the file is taken out. `text` changes the words: `drop`, `choose`, `cancel`, `eject`, `failed`.
- A field turns red after a failed try by `required`, `type` or `pattern`, or whenever you set `aria-invalid="true"`. The `cl-error` line after it shows itself. Put `novalidate` on the form and ask `form.checkValidity()` when it is sent, or the browser says it a second time in a bubble of its own.
- `aria-busy="true"` on a button that holds a `cl-spinner` shows the disc and keeps the width of the key.

## Sound

The kit is silent. For an app where a click adds something, such as a player, a game or a small tool, there is a separate file:

```html
<script src="candyglass.js"></script>
<script src="candyglass-sound.js"></script>
<script>Candyglass.sound(localStorage.sound === 'on')</script>
```

```html
<label class="cl-switch"><span>Sounds</span><input type="checkbox" role="switch" onchange="localStorage.sound = Candyglass.sound(this.checked) ? 'on' : 'off'"></label>
```

- Off is the default. Nobody expects a web page to make noise, so put a switch like this one in your settings, and let people turn the sounds on themselves.
- `Candyglass.sound(true)` turns them on, `Candyglass.sound(false)` turns them off, and `Candyglass.sound()` tells which it is. The kit does not remember the choice. The two snippets above do. When the page loads, set the switch to match: `input.checked = Candyglass.sound()`.
- What sounds: buttons and menu items, switches with checkboxes and radios, sliders, knobs, dials, and the lamp of a tab or row that is chosen. Nothing else, and a disabled part is silent.
- Buttons pressed with the keyboard are silent. Sliders, knobs, dials, tabs and rows sound with the keyboard too.
- A sound only goes with something that is also seen. Never tell people anything by sound alone.
- There are no sound files to load. The browser makes the sounds, and lets the speakers rest when nothing is heard.

## Browsers

Tested in Chrome and in Safari 27 on a Mac, and at phone width in Chrome. Firefox is not tested yet.

The edge of clear plastic bends what lies behind it. No browser lets a page do this to itself in every engine, so the script paints a copy of what is under the edge and bends that with WebGL. It paints only when something there changes. Good to know:

- The copy holds text, boxes, gradients, pictures, SVG, canvas and video. An `iframe` stays empty in it, and so does a picture from another site that does not allow reading (CORS). Both still look right in the flat part.
- If something changes in a way a page cannot notice, such as a drawing on a `<canvas>`, call `Candyglass.glass.stale()`.
- Without WebGL, or if a person has asked for less transparency, the plastic is only coloured and hazy. Everything else works.
- `--cl-bend` on a part says how strong the edge bends, in parts of its width: 0.53 if it is not set.

## From 0.2 to 0.3

The HTML is the same. Case, menu, popover, dialog and toast are drawn like the windows of the demo now, with a thicker edge, ribs and a coloured shadow, so give a case a little more room. New: windows, `cl-panes`, `cl-open`, `Candyglass.theme` and the variables under "Plastic, inside and light".

## From 0.1 to 0.2

Menu, split button, select, combobox, number field, toggle, tabs, tooltip, dialog and popover are now UI SDK elements. Their HTML from 0.1 does not work any more: copy it anew from "Parts". `data-cl-tip`, `data-cl-step`, `data-cl-free`, `cl-end` and the event `cl-change` are gone. A plain `<select class="cl-select">` still works. Colours, themes and all other parts are the same.

## Parts

### Window

An app as in the demo. Drag it by any clear part, pull at an edge or a corner, press a key at its top edge to close it, roll it up or let it fill the desk. On a phone, windows become parts of the page, one below the other.

```html
<div class="cl-desk" style="height: 460px; border-radius: 18px">
  <section class="cl-case cl-window" id="mail" aria-label="Mail" style="left: 5%; top: 40px; width: 76%; height: 350px" data-cl-min="420,240">
    <header class="cl-bar"><h2>Mail</h2><button class="cl-button cl-primary" type="button">New mail</button></header>
    <div class="cl-panes" style="grid-template-columns: 140px minmax(0, 1fr)">
      <nav class="cl-open cl-tabs cl-vertical" aria-label="Folders">
        <a class="cl-tab" href="#window" aria-current="page">Inbox</a>
        <a class="cl-tab" href="#window">Starred</a>
        <a class="cl-tab" href="#window">Sent</a>
      </nav>
      <div class="cl-plate">
        <h3>Shell sample B</h3>
        <p>The walls are 2.4 mm now, and the edge catches the light.</p>
        <button class="cl-button" type="button" data-cl-open="note">Show note</button>
      </div>
    </div>
  </section>
  <section class="cl-case cl-window" id="note" aria-label="Note" data-cl-fixed style="left: calc(95% - 260px); top: 210px; width: 260px; height: 200px">
    <header class="cl-bar"><h2>Note</h2></header>
    <div class="cl-plate"><p>Ask Hana about the ribs.</p></div>
  </section>
</div>
```

### Case

The same shell where nothing has to move: one app that fills the page, or a panel beside it. It is clear, so it needs the desk behind it. What people read and work with lies on a solid plate.

```html
<div class="cl-desk" style="padding: 44px 8%; border-radius: 18px">
  <div class="cl-case">
    <header class="cl-bar"><h2>Notes</h2><button class="cl-button cl-primary" type="button">New note</button></header>
    <div class="cl-plate">
      <h3>Shell sample B</h3>
      <p>The walls are 2.4 mm now, and the edge catches the light.</p>
    </div>
  </div>
</div>
```

### Button

Primary is the one key that matters most on a screen. Ghost is for keys that come in rows, such as in a toolbar or a table.

```html
<button class="cl-button cl-primary" type="button">Save</button>
<button class="cl-button" type="button">Cancel</button>
<button class="cl-button cl-ghost" type="button">Skip</button>
<button class="cl-button cl-primary cl-danger" type="button">Delete</button>
<ui-tooltip>
  <ui-tooltip-trigger><button class="cl-button cl-square" type="button" aria-label="Reply"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-tooltip-trigger>
  <ui-tooltip-content class="cl-tooltip" hidden>Reply</ui-tooltip-content>
</ui-tooltip>
<button class="cl-button" type="button" disabled>Not available</button>
<button class="cl-button cl-primary" type="button" aria-busy="true"><i class="cl-spinner"></i>Saving</button>
```

### Split button

One way of doing it at hand, the others behind the arrow. Both halves belong to the same action.

```html
<ui-menu>
  <div class="cl-split" role="group" aria-label="Reply">
    <button class="cl-button cl-primary" type="button"><svg class="cl-icon" aria-hidden="true">…</svg><span>Reply</span></button>
    <ui-menu-trigger><button class="cl-button cl-primary" type="button" aria-label="More ways to reply"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-menu-trigger>
  </div>
  <ui-menu-content class="cl-menu" align="end" hidden>
    <ui-menu-item class="cl-item" value="all"><span>Reply all</span></ui-menu-item>
    <ui-menu-item class="cl-item" value="forward"><span>Forward</span></ui-menu-item>
  </ui-menu-content>
</ui-menu>
```

### Toggle

On or off by itself, such as bold or starred. It stays down while it is on. A setting that needs a sentence is a switch.

```html
<ui-toggle-group class="cl-toggles" multiple default-value="bold" aria-label="Text style">
  <ui-toggle value="bold"><button class="cl-button cl-square cl-toggle" type="button" aria-label="Bold"><b>B</b></button></ui-toggle>
  <ui-toggle value="italic"><button class="cl-button cl-square cl-toggle" type="button" aria-label="Italic"><i>I</i></button></ui-toggle>
  <ui-toggle value="underline"><button class="cl-button cl-square cl-toggle" type="button" aria-label="Underline"><u>U</u></button></ui-toggle>
</ui-toggle-group>
<ui-toggle><button class="cl-button cl-toggle" type="button"><svg class="cl-icon" aria-hidden="true">…</svg>Star</button></ui-toggle>
```

### Sizes

One class on a part, or on anything around it. Type goes 14, 16, 18.

```html
<button class="cl-button cl-small" type="button">Small</button>
<button class="cl-button" type="button">Medium</button>
<button class="cl-button cl-large" type="button">Large</button>
```

### Menu

What can be done with one thing. Up to about ten items; for a longer list to choose from, use Select.

```html
<ui-menu>
  <ui-menu-trigger><button class="cl-button" type="button">More</button></ui-menu-trigger>
  <ui-menu-content class="cl-menu" hidden>
    <ui-menu-item class="cl-item" value="reply"><svg class="cl-icon" aria-hidden="true">…</svg><span>Reply</span><kbd class="cl-kbd">R</kbd></ui-menu-item>
    <ui-menu-item class="cl-item" value="star"><svg class="cl-icon" aria-hidden="true">…</svg><span>Star</span><kbd class="cl-kbd">S</kbd></ui-menu-item>
    <ui-menu-item class="cl-item" value="inbox" disabled><svg class="cl-icon" aria-hidden="true">…</svg><span>Move to inbox</span></ui-menu-item>
    <ui-menu-separator class="cl-separator"></ui-menu-separator>
    <ui-menu-item class="cl-item cl-danger" value="delete"><svg class="cl-icon" aria-hidden="true">…</svg><span>Delete</span></ui-menu-item>
  </ui-menu-content>
</ui-menu>
```

### Text field

The lamp under the words shows where you are typing. It turns red when something is wrong, with a line that says what to do.

```html
<div>
  <label class="cl-label" for="f1">Full name</label>
  <div class="cl-field"><input id="f1" type="text" value="Hana Mori" aria-describedby="f1h"></div>
  <p class="cl-help" id="f1h">Shown to everyone in the team.</p>
</div>
<div>
  <label class="cl-label" for="f2">Email address</label>
  <div class="cl-field"><input id="f2" type="email" value="hana@" aria-invalid="true" aria-errormessage="f2e"></div>
  <p class="cl-help cl-error" id="f2e">Enter a full address, such as name@example.com.</p>
</div>
<div>
  <label class="cl-label" for="f3">Note</label>
  <div class="cl-field"><textarea id="f3" placeholder="Add a note"></textarea></div>
</div>
<div>
  <label class="cl-label" for="f4">Workspace address</label>
  <div class="cl-field"><input id="f4" type="text" value="studio-kiln" disabled></div>
</div>
```

### Checkbox and radio

Checkbox for any number of things, radio for one of a few that need a line of explanation.

```html
<div>
  <label class="cl-checkbox"><input type="checkbox" checked><span>Mentions</span></label>
  <label class="cl-checkbox"><input type="checkbox"><span>Comments<small>Only on files you follow.</small></span></label>
  <label class="cl-checkbox"><input type="checkbox" disabled><span>Weekly report</span></label>
</div>
<div role="radiogroup" aria-label="Who can open the link">
  <label class="cl-radio"><input type="radio" name="r1" checked><span>Only invited people</span></label>
  <label class="cl-radio"><input type="radio" name="r1"><span>Anyone with the link<small>No sign-in needed.</small></span></label>
</div>
```

### Switch

Turns one thing on or off at once, without a Save key.

```html
<label class="cl-switch"><span><b>Email me about new comments</b><small>At most once an hour.</small></span><input type="checkbox" role="switch" checked></label>
<label class="cl-switch"><span><b>Play a sound</b></span><input type="checkbox" role="switch"></label>
```

### Select

One out of many. It is as wide as its longest choice needs, not as wide as the page.

```html
<ui-select default-value="Tokyo">
  <ui-select-label class="cl-label">Time zone</ui-select-label>
  <ui-select-trigger><button class="cl-select" type="button"><ui-select-value></ui-select-value></button></ui-select-trigger>
  <ui-select-content class="cl-menu" hidden>
    <ui-select-item class="cl-item" value="London">London</ui-select-item>
    <ui-select-item class="cl-item" value="Berlin">Berlin</ui-select-item>
    <ui-select-item class="cl-item" value="Delhi">Delhi</ui-select-item>
    <ui-select-item class="cl-item" value="Tokyo">Tokyo</ui-select-item>
    <ui-select-item class="cl-item" value="Auckland">Auckland</ui-select-item>
    <ui-select-item class="cl-item" value="Los Angeles">Los Angeles</ui-select-item>
    <ui-select-item class="cl-item" value="New York">New York</ui-select-item>
  </ui-select-content>
</ui-select>
```

### Combobox

One out of so many that typing is quicker than looking. Only what is on the list counts, unless it has allow-custom-value.

```html
<ui-combobox default-value="Tokyo" auto-highlight>
  <ui-combobox-label class="cl-label">City</ui-combobox-label>
  <div class="cl-field cl-combobox"><ui-combobox-input><input type="text"></ui-combobox-input></div>
  <ui-combobox-content class="cl-menu" hidden>
    <ui-combobox-empty class="cl-none">No match</ui-combobox-empty>
    <ui-combobox-list class="cl-scroll">
      <ui-combobox-item class="cl-item" value="Amsterdam">Amsterdam</ui-combobox-item>
      <ui-combobox-item class="cl-item" value="Auckland">Auckland</ui-combobox-item>
      …
    </ui-combobox-list>
  </ui-combobox-content>
</ui-combobox>
```

### Number field

A small whole number that is often changed by one or two. It rolls like a counter. Type over it, use the arrow keys, or hold a key down.

```html
<ui-number-input default-value="12" min="0" max="999">
  <ui-number-input-group class="cl-number-field" aria-label="Copies">
    <ui-number-input-decrement><button class="cl-button cl-square" type="button" aria-label="One less"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-number-input-decrement>
    <ui-number-input-control class="cl-counter"><input aria-label="Copies"></ui-number-input-control>
    <ui-number-input-increment><button class="cl-button cl-square" type="button" aria-label="One more"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-number-input-increment>
  </ui-number-input-group>
</ui-number-input>
```

### Segmented control

One of two to four, all in view. For how something is shown, not for going to another page.

```html
<div class="cl-segmented" role="radiogroup" aria-label="View">
  <label><input type="radio" name="g1" checked>Day</label>
  <label><input type="radio" name="g1">Week</label>
  <label><input type="radio" name="g1">Month</label>
</div>
```

### Slider

A rough amount between two ends. For an exact number, use a dial or a text field.

```html
<input class="cl-slider" type="range" min="0" max="100" value="64" aria-label="Volume">
```

### Knob

For several values that are set against each other in a small space. Drag it up or to the right. A finger can also take it by the rim and turn it.

```html
<div class="cl-knobs" role="group" aria-label="Tone">
  <label class="cl-knob"><input type="range" min="0" max="100" value="64">Bass</label>
  <label class="cl-knob"><input type="range" min="0" max="100" value="40">Mid</label>
  <label class="cl-knob"><input type="range" min="0" max="100" value="50">Treble</label>
</div>
```

### Dial

For one exact value out of a long range. The number always stands next to it.

```html
<div class="cl-dial"><input type="range" min="76" max="108" step="0.1" value="88.4" data-cl-unit="MHz" aria-label="Station"></div>
```

### File upload

The file is a disc, and how far it is in is the progress. You send the file; the kit shows how it goes. The eject key stops it, or takes the file out again.

```html
&lt;input type=&quot;file&quot; aria-label=&quot;Attach a file&quot;>&lt;/div>&#10;&lt;script>&#10;  Candyglass.upload('#up', async (file, { progress, signal }) => {&#10;    await send(file, { signal, onProgress: progress });   // your own; progress takes 0 to 1&#10;  });&#10;&lt;/script>">
  <div class="cl-upload" id="up"><input type="file" aria-label="Attach a file"></div>
```

### Tabs

Pages of one thing. The lamp shows which is open and falls on the page below it.

```html
<ui-tabs default-value="overview">
  <ui-tabs-list class="cl-tabs" aria-label="File">
    <ui-tabs-tab value="overview"><button class="cl-tab" type="button">Overview</button></ui-tabs-tab>
    <ui-tabs-tab value="comments"><button class="cl-tab" type="button">Comments</button></ui-tabs-tab>
    <ui-tabs-tab value="history"><button class="cl-tab" type="button">History</button></ui-tabs-tab>
  </ui-tabs-list>
  <ui-tabs-panel class="cl-tabpanel" value="overview">Shell sample B, 2.4&nbsp;mm walls.</ui-tabs-panel>
  <ui-tabs-panel class="cl-tabpanel" value="comments" hidden>Three comments, all resolved.</ui-tabs-panel>
  <ui-tabs-panel class="cl-tabpanel" value="history" hidden>Changed by Hana Mori on Tuesday.</ui-tabs-panel>
</ui-tabs>
```

### Vertical tabs

The same for the main places of an app, down its left side. Use links, and aria-current for the one you are at.

```html
<nav class="cl-tabs cl-vertical" aria-label="Mail">
  <a class="cl-tab" href="#sidebar" aria-current="page"><svg class="cl-icon" aria-hidden="true">…</svg><span>Inbox</span></a>
  <a class="cl-tab" href="#sidebar"><svg class="cl-icon" aria-hidden="true">…</svg><span>Starred</span></a>
  <a class="cl-tab" href="#sidebar"><svg class="cl-icon" aria-hidden="true">…</svg><span>Trash</span></a>
</nav>
```

### Accordion

Things most people skip. Each opens by itself. Give them the same name if only one may be open.

```html
<details class="cl-accordion" open><summary>Shell</summary><p>Clear polycarbonate, 2.4&nbsp;mm thick. Two halves, held by four corner screws.</p></details>
<details class="cl-accordion"><summary>Keys</summary><p>Solid caps on a rubber membrane. They can be pulled off and washed.</p></details>
<details class="cl-accordion"><summary>Care</summary><p>Wipe it with a soft, damp cloth. Alcohol turns clear plastic cloudy.</p></details>
```

### Table

Things with the same facts, to compare. Numbers to the right. Where it does not fit, it scrolls sideways in its own frame, with the scroll bar along its foot.

```html
<div class="cl-table-scroll">
  <table class="cl-table">
    <thead><tr><th>Part</th><th>Material</th><th class="cl-number">Walls</th><th class="cl-number">Price</th></tr></thead>
    <tbody>
      <tr aria-selected="true"><th scope="row">Shell B</th><td>Clear polycarbonate</td><td class="cl-number">2.4 mm</td><td class="cl-number">¥1,280</td></tr>
      <tr><th scope="row">Shell A</th><td>Clear polycarbonate</td><td class="cl-number">2.0 mm</td><td class="cl-number">¥1,140</td></tr>
      <tr><th scope="row">Key set</th><td>Matte ABS</td><td class="cl-number">1.6 mm</td><td class="cl-number">¥620</td></tr>
    </tbody>
  </table>
</div>
```

### List

Things to go through one by one. The lamp shows the open one, the dot what is new.

```html
<ul class="cl-list">
  <li><button class="cl-row" type="button" aria-current="true"><b>Hana Mori</b><time>09:41</time><span>Shell sample B is in</span></button></li>
  <li><button class="cl-row cl-unread" type="button"><b>Studio Kiln</b><time>08:15</time><span>Quote for 40 clear housings</span></button></li>
  <li><button class="cl-row" type="button"><b>Build bot</b><time>Tue</time><span>Nightly 2318 passed</span></button></li>
</ul>
```

### Scroll bar

For a list or a text that is longer than its place. Drag the cap, or press beside it to go one page. The plates of a window, a popover and a dialog have it by themselves.

```html
<ul class="cl-list cl-scroll" style="max-height:200px">
  <li><button class="cl-row" type="button" aria-current="true"><b>Hana Mori</b><time>09:41</time><span>Shell sample B is in</span></button></li>
  <li><button class="cl-row" type="button"><b>Studio Kiln</b><time>08:15</time><span>Quote for 40 clear housings</span></button></li>
  <li><button class="cl-row" type="button"><b>Build bot</b><time>Tue</time><span>Nightly 2318 passed</span></button></li>
  <li><button class="cl-row" type="button"><b>Aoki Rental</b><time>Mon</time><span>Your booking for 12 December</span></button></li>
  <li><button class="cl-row" type="button"><b>June Park</b><time>Mon</time><span>Photos from the workshop</span></button></li>
  <li><button class="cl-row" type="button"><b>Tomas Lind</b><time>Sun</time><span>Notes on the ribs</span></button></li>
  <li><button class="cl-row" type="button"><b>Leo Brandt</b><time>Sat</time><span>Keys, second round</span></button></li>
</ul>
```

### Card

An opaque plate for things that belong together. Not for every section: most need only space around them.

```html
<div class="cl-card narrow"><b>Shell sample B</b><br>Both samples are on your desk.</div>
```

### Badge

One or two words, or a number. Primary for what is new, danger for what needs you.

```html
<span class="cl-badge">Draft</span><span class="cl-badge cl-primary">New</span><span class="cl-badge cl-danger">Failed</span><span class="cl-badge">12</span>
```

### Avatar

A picture, or two letters. The colour of the letters is a hue you choose for the person.

```html
<span class="cl-avatar cl-large" role="img" aria-label="Hana Mori" style="--cl-ah:262">HM</span>
<span class="cl-avatar" role="img" aria-label="June Park" style="--cl-ah:20">JP</span>
<span class="cl-avatar cl-small" role="img" aria-label="Studio Kiln" style="--cl-ah:150">SK</span>
```

### Tooltip

The name of a key that shows only an icon. Nothing that people need in order to go on.

```html
<ui-tooltip>
  <ui-tooltip-trigger><button class="cl-button cl-square cl-ghost" type="button" aria-label="Star"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-tooltip-trigger>
  <ui-tooltip-content class="cl-tooltip" hidden>Star</ui-tooltip-content>
</ui-tooltip>
<ui-tooltip>
  <ui-tooltip-trigger><button class="cl-button cl-square cl-ghost" type="button" aria-label="Delete"><svg class="cl-icon" aria-hidden="true">…</svg></button></ui-tooltip-trigger>
  <ui-tooltip-content class="cl-tooltip" hidden>Delete</ui-tooltip-content>
</ui-tooltip>
```

### Keyboard shortcut

One cap for each key. A cap goes down with the real one: try it.

```html
<span>Find <kbd class="cl-kbd">⌘</kbd> <kbd class="cl-kbd">K</kbd></span>
<span>Star <kbd class="cl-kbd">S</kbd></span>
<span>Close <kbd class="cl-kbd">Esc</kbd></span>
```

### Separator

Try space first. A line only where space is not enough.

```html
<hr class="cl-separator">
<div class="cl-separator cl-named" role="separator">Older</div>
```

### Empty state

Says what will be here, and gives the key that fills it.

```html
<div class="cl-empty">
  <svg class="cl-icon" aria-hidden="true">…</svg>
  <b>No messages yet</b>
  <p>Messages from your team show up here.</p>
  <button class="cl-button" type="button">Write a message</button>
</div>
```

### Dialog

For a question that has to be answered first. The page stays in view through the plastic.

```html
<ui-dialog>
  <ui-dialog-trigger><button class="cl-button" type="button">Rename…</button></ui-dialog-trigger>
  <ui-dialog-backdrop class="cl-backdrop" hidden></ui-dialog-backdrop>
  <ui-dialog-content class="cl-dialog" hidden>
    <div class="cl-plate">
      <ui-dialog-title>Rename the file</ui-dialog-title>
      <label class="cl-label" for="d1i">Name</label>
      <div class="cl-field"><input id="d1i" type="text" value="Shell sample B"></div>
    </div>
    <div class="cl-actions">
      <ui-dialog-close><button class="cl-button" type="button">Cancel</button></ui-dialog-close>
      <ui-dialog-close value="ok"><button class="cl-button cl-primary" type="button">Rename</button></ui-dialog-close>
    </div>
  </ui-dialog-content>
</ui-dialog>
```

### Confirm

A dialog with two answers, from one line of script. For what cannot be undone, and only for that: otherwise do it, and offer Undo in a toast.

```js
const yes = await Candyglass.confirm({
  title: 'Delete the draft?',
  text: 'It cannot be brought back.',
  ok: 'Delete', danger: true
});
```

### Toast

News that passes by itself: something was done, and maybe a way back. Never an error that needs an answer.

```html
{} });">
 <button class="cl-button" type="button" id="x-t1">Save draft</button>
 <button class="cl-button" type="button" id="x-t2">Delete message</button>
```

### Popover

A few settings or facts about the thing beside it. Press anywhere else to close it.

```html
<ui-popover>
  <ui-popover-trigger><button class="cl-button" type="button">Share</button></ui-popover-trigger>
  <ui-popover-content class="cl-popover" align="start" aria-label="Share" hidden>
    <div class="cl-plate">
      <label class="cl-switch"><span><b>Anyone with the link</b><small>Can look, not change.</small></span><input type="checkbox" role="switch"></label>
      <button class="cl-button" type="button">Copy link</button>
    </div>
  </ui-popover-content>
</ui-popover>
```

### Alert

Stays until the matter is settled. For news that passes, use a toast.

```html
<div class="cl-alert cl-danger" role="alert"><i class="cl-sign" aria-hidden="true"></i><b>Storage is almost full</b><p>9.6 of 10&nbsp;GB used. New mail may not arrive.</p></div>
<div class="cl-alert" role="status"><i class="cl-sign" aria-hidden="true"></i><b>You are offline</b><p>Mail is sent when you are back.</p></div>
```

### Progress

When you know how far it is. Without a value it only says that something is going on.

```html
<progress class="cl-progress" value="60" max="100" aria-label="Upload"></progress>
<progress class="cl-progress" aria-label="Getting ready"></progress>
```

### Spinner

A wait of unknown length. In a key it stands in the button itself: set aria-busy.

```html
<i class="cl-spinner" role="img" aria-label="Loading"></i>
<i class="cl-spinner cl-large" role="img" aria-label="Loading"></i>
```

### Skeleton

The place of what is still loading, the first time only. A reload keeps what is there.

```html
<div><div class="cl-skeleton" style="width:38%"></div><div class="cl-skeleton" style="width:72%;margin-top:10px"></div><div class="cl-skeleton" style="width:61%;margin-top:10px"></div></div>
```
