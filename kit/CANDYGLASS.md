# Candyglass UI

Opaque plastic for what you work with, see-through plastic for the case and for what lies on top.
Plain HTML with classes: one stylesheet, one small script, no framework and no build step.
This file is written for people and for AI agents. Read "Rules" before you build a screen.

## Set up

```html
<link rel="stylesheet" href="candyglass.css">
<link rel="stylesheet" href="themes.css">   <!-- only for the ready themes -->

<html data-cl-theme="bondi" style="color-scheme: light dark">
<body class="cl-page">
  …
  <script src="candyglass.js"></script>
</body>
```

- `cl-page` on `<body>` sets the ground and the type. Leave it out if the page has its own; every part still works.
- The kit asks for Space Grotesk and DM Mono, and uses the system font if the page does not load them. To use your own: `--cl-font`, `--cl-font-mono`.
- `color-scheme: light dark` on `:root` makes everything follow the system. `light` or `dark` fixes it.
- All classes start with `cl-` and all variables with `--cl-`. The kit has no rule for bare elements, so it does not touch the rest of the page.

## Theme

Fifteen themes are ready in themes.css. Name one with `data-cl-theme` on `<html>`, or on any part of a page:
`bondi`, `atomic-purple`, `clear`, `strawberry`, `jewel`, `dot-matrix`, `ice`, `tangerine`, `glyph`, `model-kit`, `hotline`, `lime`, `cartridge`, `watermelon`, `sixteen-bit`.

For colours of your own, set these on `:root`, after candyglass.css. Everything else is worked out from them. Do not edit candyglass.css.

| Variable | What it colours |
|---|---|
| `--cl-primary` | What is on, how much, what is unread, and the main key. Any colour: the print on it turns black or white by itself. |
| `--cl-surface` | The ground of the page. Usually `light-dark(#fff, #1b1b1d)`. |
| `--cl-key` | The keys. |
| `--cl-key-tone` | `dark` or `light`. Only if the keys are of the other tone than the page, such as black keys on white. |
| `--cl-shell` | The clear plastic of menu, popover, dialog and toast. |
| `--cl-danger` | What cannot be undone, and what went wrong. If Primary is red or pink, make it an amber such as `#f2c230`. |

`cl-small` and `cl-large` change the size of a part, or of everything inside the element they stand on.
A piece of a page with colours of its own gets the class `cl-theme` and the variables in its `style`.

## Desk and case

For an app that should look like the demo: a case of clear plastic that lies on a printed desk. An ordinary website does not need it.

```html
<body class="cl-page cl-desk">
  <main class="cl-case">
    <header class="cl-bar"><h1>Notes</h1> … a field, the main key … </header>
    <div class="cl-tabs" role="tablist"> … </div>
    <div class="cl-plate"> … the content … </div>
  </main>
  <script src="candyglass.js"></script>
</body>
```

- `cl-desk` is the ground. On `<body>` it stays in place while the page scrolls. It can also be a part of a page.
- `cl-case` holds the app. You set its width and margin. Give it room on all sides, or the desk does not show.
- `cl-bar` is the title bar. It comes first. A theme can give it a plastic of its own.
- `cl-plate` is solid and holds what people read and work with. For several plates side by side, put them in one `div` with a grid. Only a title, tabs and a few keys may stand on the plastic itself.
- Put `cl-table-scroll` around a wide table, inside the plate.

The ready themes set all of this. For a theme of your own, these are the variables. None of them is needed:

| Variable | What it colours |
|---|---|
| `--cl-case` | The plastic of the case. If you do not set it, it is `--cl-shell`. |
| `--cl-solid` | How much colour the plastic has, from 0 (clear) to 1 (opaque). |
| `--cl-case-2`, `--cl-solid-2` | A second plastic below the title bar. |
| `--cl-plate` | The plates. |
| `--cl-board` | The inside of the case, which shows through the plastic. |
| `--cl-desk` | The desk. |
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
8. **Few plates.** Space first, then a separator, then a card. No card inside a card, and one case on a screen.
9. **Use the real element.** `button`, `a`, `input`, `select`, `details`, `dialog`. They bring the keyboard, forms and screen readers with them. No `div` that acts as a button.
10. **Do not restyle parts.** No own background, border, radius or shadow on a `cl-` element. Lay them out from outside.
11. A key with only an icon needs `aria-label`, and `data-cl-tip` to show it.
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
| Bold, starred, muted | Toggle | Switch |
| One main way to do it, and a few others | Split button | Two buttons |
| Things to do with one item | Menu | Select |
| Go to another page of the same thing | Tabs | Segmented control |
| Tell that something was done | Toast | Alert |
| Tell about something that stays true | Alert | Toast |
| A question that must be answered | Dialog | Popover |
| A whole app that looks like a gadget | Case on a desk | Card |

## Script

```js
Candyglass.toast('Draft saved');
Candyglass.toast('Message deleted', { action: 'Undo', onAction: restore });   // ms: how long, 4000, or 8000 with an action
if (await Candyglass.confirm({ title: 'Delete the draft?', text: 'It cannot be brought back.', ok: 'Delete', cancel: 'Cancel', danger: true })) remove();
```

- Opening needs no script of yours: `popovertarget="id"` for a menu or popover, `commandfor="id" command="show-modal"` for a dialog, `command="close"` to close it. `dialog.showModal()` works too.
- Menus close by themselves after a choice. Listen for `click` on the item.
- Toggle: a press flips `aria-pressed` and sends `cl-change`. Call `preventDefault()` on the click to do it yourself.
- Combobox: a text field with a `<datalist>`. A choice sends `input` and `change`. `data-cl-free` on the input lets any text stay; `data-cl-none` is what an empty list says.
- Number field: `min`, `max` and `step` are those of the input, which sends `input` and `change`. If you set its value from a script, send an `input` event after it, so that the drums follow. It rolls whole numbers from nought up, so it needs a `min`.
- File upload: `Candyglass.upload(element, async (file, { progress, signal }) => { … }, { onRemove, text })`. You send the file and call `progress` with 0 to 1. If your function throws, the field says that it failed. `signal` is aborted when the file is taken out. `text` changes the words: `drop`, `choose`, `cancel`, `eject`, `failed`.
- Tabs: a change sends `cl-change` from the tab. To run them yourself, set `aria-selected` and `hidden`, and call `preventDefault()` on the click before it reaches the document.
- A field turns red after a failed try by `required`, `type` or `pattern`, or whenever you set `aria-invalid="true"`. The `cl-error` line after it shows itself. Put `novalidate` on the form and ask `form.checkValidity()` when it is sent, or the browser says it a second time in a bubble of its own.
- `aria-busy="true"` on a button that holds a `cl-spinner` shows the disc and keeps the width of the key.

## Browsers

Tested in Chrome and in Safari 27 on a Mac. The page behind clear plastic is bent only in Chromium; in Safari the plastic is coloured and hazy, and everything else works. Firefox is not tested yet. There are fallbacks for what a browser may lack, such as anchor positions, `command` and the drawn select list.

## Parts

### Case

For a whole app that should look like the demo. The case is clear, so it needs the desk behind it. What people read and work with lies on a solid plate. An ordinary website needs neither.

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
<button class="cl-button cl-square" type="button" aria-label="Reply" data-cl-tip><svg class="cl-icon" aria-hidden="true">…</svg></button>
<button class="cl-button" type="button" disabled>Not available</button>
<button class="cl-button cl-primary" type="button" aria-busy="true"><i class="cl-spinner"></i>Saving</button>
```

### Split button

One way of doing it at hand, the others behind the arrow. Both halves belong to the same action.

```html
<div class="cl-split" role="group" aria-label="Reply">
  <button class="cl-button cl-primary" type="button"><svg class="cl-icon" aria-hidden="true">…</svg><span>Reply</span></button>
  <button class="cl-button cl-primary" type="button" aria-label="More ways to reply" popovertarget="m2"><svg class="cl-icon" aria-hidden="true">…</svg></button>
</div>
<div class="cl-menu cl-end" id="m2" popover>
  <button class="cl-item" type="button"><span>Reply all</span></button>
  <button class="cl-item" type="button"><span>Forward</span></button>
</div>
```

### Toggle

On or off by itself, such as bold or starred. It stays down while it is on. A setting that needs a sentence is a switch.

```html
<div class="cl-toggles" role="group" aria-label="Text style">
  <button class="cl-button cl-square cl-toggle" type="button" aria-pressed="true" aria-label="Bold"><b>B</b></button>
  <button class="cl-button cl-square cl-toggle" type="button" aria-pressed="false" aria-label="Italic"><i>I</i></button>
  <button class="cl-button cl-square cl-toggle" type="button" aria-pressed="false" aria-label="Underline"><u>U</u></button>
</div>
<button class="cl-button cl-toggle" type="button" aria-pressed="false"><svg class="cl-icon" aria-hidden="true">…</svg>Star</button>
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
<button class="cl-button" type="button" popovertarget="m1">More</button>
<div class="cl-menu" id="m1" popover>
  <button class="cl-item" type="button"><svg class="cl-icon" aria-hidden="true">…</svg><span>Reply</span><kbd class="cl-kbd">R</kbd></button>
  <button class="cl-item" type="button"><svg class="cl-icon" aria-hidden="true">…</svg><span>Star</span><kbd class="cl-kbd">S</kbd></button>
  <button class="cl-item" type="button" disabled><svg class="cl-icon" aria-hidden="true">…</svg><span>Move to inbox</span></button>
  <hr class="cl-separator">
  <button class="cl-item cl-danger" type="button"><svg class="cl-icon" aria-hidden="true">…</svg><span>Delete</span></button>
</div>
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
<label class="cl-label" for="s1">Time zone</label>
<select class="cl-select" id="s1"><option>London</option><option>Berlin</option><option>Delhi</option><option selected>Tokyo</option><option>Auckland</option><option>Los Angeles</option><option>New York</option></select>
```

### Combobox

One out of so many that typing is quicker than looking. It is a text field with a datalist. Only what is on the list counts, unless the input has data-cl-free.

```html
<label class="cl-label" for="c1">City</label>
<div class="cl-field cl-combobox"><input id="c1" type="text" list="cities" value="Tokyo"></div>
<datalist id="cities"><option>Amsterdam</option><option>Auckland</option><option>Bangkok</option><option>Berlin</option><option>Buenos Aires</option><option>Cairo</option><option>Chicago</option><option>Copenhagen</option><option>Dublin</option><option>Helsinki</option><option>Hong Kong</option><option>Istanbul</option><option>Lisbon</option><option>London</option><option>Los Angeles</option><option>Madrid</option><option>Mexico City</option><option>Montréal</option><option>Mumbai</option><option>Nairobi</option><option>New York</option><option>Osaka</option><option>Oslo</option><option>Paris</option><option>Rome</option><option>São Paulo</option><option>Seoul</option><option>Singapore</option><option>Stockholm</option><option>Sydney</option><option>Taipei</option><option>Tokyo</option><option>Toronto</option><option>Vienna</option><option>Zürich</option></datalist>
```

### Number field

A small whole number that is often changed by one or two. It rolls like a counter. Type over it, use the arrow keys, or hold a key down.

```html
<div class="cl-number-field" role="group" aria-label="Copies">
  <button class="cl-button cl-square" type="button" data-cl-step="-1" aria-label="One less"><svg class="cl-icon" aria-hidden="true">…</svg></button>
  <span class="cl-counter"><input type="number" min="0" max="999" value="12" aria-label="Copies"></span>
  <button class="cl-button cl-square" type="button" data-cl-step="1" aria-label="One more"><svg class="cl-icon" aria-hidden="true">…</svg></button>
</div>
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

A rough amount between two ends. For an exact number, use a text field.

```html
<input class="cl-slider" type="range" min="0" max="100" value="64" aria-label="Volume">
```

### File upload

The file is a disc, and how far it is in is the progress. You send the file; the kit shows how it goes. The eject key stops it, or takes the file out again.

```html
<div class="cl-upload" id="up"><input type="file" aria-label="Attach a file"></div>
<script>
  Candyglass.upload('#up', async (file, { progress, signal }) => {
    await send(file, { signal, onProgress: progress });   // your own; progress takes 0 to 1
  });
</script>
```

### Tabs

Pages of one thing. The lamp shows which is open and falls on the page below it.

```html
<div class="cl-tabs" role="tablist" aria-label="File">
  <button class="cl-tab" role="tab" type="button" id="t1" aria-controls="p1" aria-selected="true">Overview</button>
  <button class="cl-tab" role="tab" type="button" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Comments</button>
  <button class="cl-tab" role="tab" type="button" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">History</button>
</div>
<div class="cl-tabpanel" role="tabpanel" id="p1" aria-labelledby="t1">Shell sample B, 2.4&nbsp;mm walls.</div>
<div class="cl-tabpanel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>Three comments, all resolved.</div>
<div class="cl-tabpanel" role="tabpanel" id="p3" aria-labelledby="t3" hidden>Changed by Hana Mori on Tuesday.</div>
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

Things with the same facts, to compare. Numbers to the right. On a narrow screen it scrolls sideways in its own frame.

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
<button class="cl-button cl-square cl-ghost" type="button" aria-label="Star" data-cl-tip><svg class="cl-icon" aria-hidden="true">…</svg></button>
<button class="cl-button cl-square cl-ghost" type="button" aria-label="Delete" data-cl-tip><svg class="cl-icon" aria-hidden="true">…</svg></button>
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
<button class="cl-button" type="button" commandfor="d1" command="show-modal">Rename…</button>
<dialog class="cl-dialog" id="d1" aria-labelledby="d1t" closedby="any">
  <form method="dialog">
    <div class="cl-plate">
      <h2 id="d1t">Rename the file</h2>
      <label class="cl-label" for="d1i">Name</label>
      <div class="cl-field"><input id="d1i" type="text" value="Shell sample B"></div>
    </div>
    <div class="cl-actions">
      <button class="cl-button" type="button" commandfor="d1" command="close">Cancel</button>
      <button class="cl-button cl-primary" value="ok">Rename</button>
    </div>
  </form>
</dialog>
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

```js
Candyglass.toast('Draft saved');
Candyglass.toast('Message deleted', { action: 'Undo', onAction: () => {} });
```

### Popover

A few settings or facts about the thing beside it. Press anywhere else to close it.

```html
<button class="cl-button" type="button" popovertarget="o1">Share</button>
<div class="cl-popover" id="o1" popover>
  <div class="cl-plate">
    <label class="cl-switch"><span><b>Anyone with the link</b><small>Can look, not change.</small></span><input type="checkbox" role="switch"></label>
    <button class="cl-button" type="button">Copy link</button>
  </div>
</div>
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
