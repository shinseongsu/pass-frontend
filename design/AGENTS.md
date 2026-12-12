# pass 디자인 작업 공간 (Michelangelo)

이 폴더는 pass 화면을 코드보다 먼저 디자인하는 Michelangelo 프로젝트다. `/Applications/Michelangelo.app`에서 이 폴더(`dashboard/design`)를 열면 `design/page.json`을 그린다.

- 기획 설명: `../docs/화면-기획-v2.md`(원칙·화면·흐름·상태), `../docs/화면-기획-v2-문구.md`(문구 사전), `../docs/화면-기획-v2-API와-순서.md`(필요한 API·구현 순서).
- `design/page.json`은 `design/build_design.py`가 만든다. 색·글자·간격·모서리·컴포넌트 크기는 `../packages/tokens/src`(2026-12-12 디자인 시스템)에서 읽는다. 강조색은 primary 파랑 `#1b64f2`이고, `buy`·`sell`은 profit·loss의 별칭, `mark-1..8`은 얼굴 칸 색(markPalette)이다. 숫자 토큰은 JSON 숫자로 둔다(`"16px"` 같은 글자 금지). 다시 만들 때 `python3 design/build_design.py --force`(앱에서 손으로 고친 내용은 덮어써짐), 확인은 `python3 design/check_design.py`.
- 숫자·문구는 실제 API 응답 모양(`../packages/api-client/src`)에 맞춘 가상 예시다. 실제 계좌번호·키·개인정보를 넣지 않는다.
- 파랑 = 강조, 빨강 = 상승·매수, 남색 = 하락·매도, 갈색 = 경고·오류. 빨강을 오류에 쓰지 않는다. 회색 바탕 위 흰 판(모서리 24), 판 안에 판을 넣지 않고 목록 줄에는 테두리가 없다.
- 문구는 해요체 하나, 막히면 이유 한 줄 + 다음에 할 일. 매수·매도·지정가·시장가는 실제 용어 그대로 쓰고 설명을 붙인다.
- 만들지 않는 것: 호가창, 시장 지수판, 수익률 순위, 확인 없는 빠른 주문, 미수·신용·옵션, 퀴즈·보상. 앱에는 실투자 환경이 없다.
- 토스 로고·이름·고유 아이콘·브랜드 색을 쓰지 않는다.
- textLint를 켜 두었다. 문구를 바꾸면 앱의 문구 점검으로 확인한다.
- 이 폴더의 파이썬 파일도 150줄 미만으로 유지한다. 그림(빈 화면)·아이콘·그래프는 `builder/illust.py`·`icons.py`·`charts.py`가 우리 모양으로 그린다.

---

# Design editing guide

To add or change what appears on the canvas, edit `design/page.json`. The running editor picks up each save automatically.

Each top-level `frame` is one page of the site, except main components and overlays. The first visible page is the home page.

## Format

```json
{ "version": 2, "nodes": [] }
```

Each node:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Required and unique across the whole document |
| `type` | `frame`, `rectangle`, `ellipse`, `text`, `image`, `video`, `lottie`, `rive`, `instance` | Required. `instance` is described under Components; media layers under Video, Lottie, and Rive |
| `name` | string | Label shown in the layers panel |
| `x`, `y`, `width`, `height` | number | Required, in pixels. Top-level nodes use canvas coordinates; others are relative to the parent |
| `style` | object | React inline style values, such as `background`, `color`, `fontSize`, `fontWeight`, `borderRadius`, `boxShadow`, `border` |
| `text` | string | Content of a `text` node |
| `src` | string | `https:` or `data:image/` URL of an `image` node (animated APNG, GIF, and WebP play as is), or the file of a media layer |
| `media` | object | Playback of a `video`, `lottie`, or `rive` layer; see Video, Lottie, and Rive |
| `children` | node array | `frame` nodes, and `instance` nodes for slot content (see Slots) |
| `layout` | object | Makes a `frame` an auto layout stack: `{ "direction": "row" or "column", "gap": 16, "padding": 16, "align": "start", "justify": "start" }`. `align` is `start`, `center`, or `end`; `justify` also allows `between` |
| `widthMode`, `heightMode` | `fixed`, `hug`, `fill` | `fill` works inside a stack. `hug` works on stacks and text |
| `hidden`, `locked` | boolean | Same as the layers panel toggles |
| `link` | object | Opens a page, a section, a website, or an overlay. See Interactions and motion |
| `hover`, `press` | object | While the pointer is over / pressing the layer: `{ "scale": 1.05, "y": -2, "opacity": 0.9, "background": "#222222" }` |
| `appear` | object | `{ "trigger": "load", "preset": "slideUp" }`; the values are the starting state. See Interactions and motion |
| `position`, `pin` | string, object | `sticky`, `fixed`, `absolute`, or `relative` instead of the automatic position; see Interactions and motion |

## Video, Lottie, and Rive

Like Framer's Video, Lottie, and Rive components, these layers play on the canvas, in the preview, and in the exported site.

```json
{ "id": "hero-video", "type": "video", "x": 0, "y": 0, "width": 640, "height": 360, "src": "https://example.com/hero.mp4", "media": { "poster": "https://example.com/hero.jpg" } }
{ "id": "hero-lottie", "type": "lottie", "x": 0, "y": 0, "width": 200, "height": 200, "src": "https://example.com/spinner.json", "media": { "speed": 1.5 } }
{ "id": "hero-rive", "type": "rive", "x": 0, "y": 0, "width": 400, "height": 300, "src": "https://example.com/car.riv", "media": { "stateMachine": "State Machine 1" } }
```

| Type | `src` | `media` fields |
| --- | --- | --- |
| `video` | `https:` or `data:video/` (MP4, WebM) | `autoplay`, `loop`, `muted`, `controls`, `fit`, `speed`, `poster` |
| `lottie` | `https:` or `data:application/json` (Lottie JSON; convert `.lottie` files to JSON) | `autoplay`, `loop`, `fit`, `speed` |
| `rive` | `https:` or `data:application/octet-stream` (`.riv`) | `autoplay`, `fit`, `artboard`, `stateMachine`, `animation` |

- Everything in `media` is optional: media plays on its own, loops, and video is muted (browsers autoplay only muted video). `controls` defaults to `false`, `speed` to `1`.
- `fit` is `cover`, `contain`, or `fill`; it defaults to `cover` for video and `contain` for Lottie and Rive.
- Rive plays the file's default artboard and animation unless `artboard`, `stateMachine`, or `animation` names one. A state machine reacts to the pointer as in the Rive editor.
- `media` is the same in every breakpoint and variant; change it on the main component, not an instance.
- The exported site loads the Lottie and Rive players from jsDelivr only on pages that use them. Lottie uses the light player, which ignores expressions.
- Embedded `data:` files make `page.json` and the site heavy; prefer `https:` URLs for anything over a few MB.
- Reduced motion pauses autoplay, as with other motion.

## Canvas pages

Like Figma's pages list, a document can split the canvas into pages. The editor shows one page at a time; components and instances work across pages.

```json
{ "version": 2, "pages": [{ "id": "page-characters", "name": "캐릭터" }, { "id": "page-scenario", "name": "시나리오" }], "nodes": [
  { "id": "char-board", "type": "frame", "page": "page-characters", "x": 0, "y": 0, "width": 1280, "height": 900 }
] }
```

- `pages` lists the pages in order, each with a unique `id` and a `name`. Without `pages` there is one page.
- A top-level node names its page with `page`; one without `page` is on the first page. Only top-level nodes take `page`.
- Each page has its own canvas, so top-level coordinates on different pages may overlap. Site pages (top-level frames) from every canvas page are in the exported site.
- When adding a top-level layer for a page the user is working on, set its `page`.

## Components

- A `frame` with `"component": true` is a main component. It stays on the canvas but is not a site page.
- An instance is `{ "type": "instance", "componentId": "<main id>", "x", "y", "width", "height" }` plus optional `widthMode`, `heightMode`, `style` (changes to the instance's root), and `overrides`.
- `overrides` changes layers inside one instance, keyed by the main component's layer id: `{ "card-title": { "text": "Pricing" }, "card-icon": { "hidden": true } }`.
- An override may set `x`, `y`, `width`, `height`, `widthMode`, `heightMode`, `hidden`, `text`, `src`, `style`, and `layout`. A `style` value of `null` removes that property. On a nested instance layer it may also set `componentId` (instance swap) and `values` (that nested instance's variant).
- Edit the main component to change every instance. An instance's `children` are only for slot content.
- A main may have a `description` string, shown in the assets panel and the swap picker.

### Variants (component sets)

- Variants are described by **variant properties**, like Figma's: entries of `props` with `"type": "variant"` and an ordered `values` list, such as `{ "id": "button-prop-size", "name": "Size", "type": "variant", "values": ["Small", "Large"] }`. A main with at least one is a component set.
- The main itself is one variant; its combination is `"values": { "Size": "Small", "State": "Default" }`. A property it leaves out takes that property's first value.
- `variants` lists the other combinations: `{ "id": "button-large", "values": { "Size": "Large", "State": "Default" }, "overrides": {} }`. A property a variant leaves out takes the main's value. No two variants (the main included) may share a combination, and every value must be in its property's `values`.
- Variant `overrides` use the instance override shape, keyed by the main's layer ids; key the main's own id to change its root. Layers are shared by all variants: add or remove layers in the main, and use `"hidden": true`/`false` to show a layer in only some variants.
- An instance picks a variant with `"values": { "Size": "Large" }` (properties left out take the main's value). If no variant has that combination, the closest one is shown and the editor warns. `"variant": "<variant id>"` also works; do not use both.
- `"hoverVariant"` on the main (or on one instance) switches the instance while the pointer is over it, in the preview and export. Give either property values to change, `{ "State": "Hover" }` (keeps the instance's other values, so a Large button hovers to Large + Hover), or a fixed variant id.
- Variant ids must be unique across all variants and breakpoints.
- Older files whose variants have only a `name` still load: they become values of a "State" property (the main is "Default"). A variant written as `{ "id": "x", "name": "Size=Large, State=Hover", "overrides": {} }` gets those values.
- Renaming a variant property or value means changing it everywhere: the property, the main's and variants' `values`, instances' `values`, `hoverVariant` objects, and `interactions` `from`/`to` objects.

### Properties

`props` lists the controls instances show. Each has a unique `id` and `name`. There are five types, as in Figma:

| `type` | Fields | Instance stores |
| --- | --- | --- |
| `variant` | `values` | `values` on the instance |
| `text` | `layer`: a `text` layer | `overrides.<layer>.text` |
| `boolean` | `layer`: any layer | `overrides.<layer>.hidden` |
| `swap` | `layer`: an `instance` layer inside the main; optional `preferred` component ids | `overrides.<layer>.componentId` |
| `slot` | `layer`: a `frame` inside the main; optional `preferred` component ids | the instance's `children` |

```json
{
  "id": "button", "type": "frame", "name": "Pill", "component": true, "x": 0, "y": 2400, "width": 140, "height": 44,
  "widthMode": "hug", "heightMode": "hug", "style": { "background": "#ffffff", "borderRadius": 999 },
  "layout": { "direction": "row", "gap": 8, "padding": 12, "align": "center", "justify": "center" },
  "description": "Pill button in two sizes; the icon can be swapped",
  "values": { "Size": "Small", "State": "Default" },
  "hoverVariant": { "State": "Hover" },
  "props": [
    { "id": "button-prop-size", "name": "Size", "type": "variant", "values": ["Small", "Large"] },
    { "id": "button-prop-state", "name": "State", "type": "variant", "values": ["Default", "Hover"] },
    { "id": "button-prop-label", "name": "Label", "type": "text", "layer": "button-label" },
    { "id": "button-prop-icon", "name": "Icon", "type": "swap", "layer": "button-icon", "preferred": ["icon-arrow", "icon-star"] },
    { "id": "button-prop-show-icon", "name": "Show icon", "type": "boolean", "layer": "button-icon" }
  ],
  "variants": [
    { "id": "button-large", "values": { "Size": "Large", "State": "Default" }, "overrides": { "button-label": { "style": { "fontSize": 18 } } } },
    { "id": "button-small-hover", "values": { "Size": "Small", "State": "Hover" }, "overrides": { "button": { "style": { "background": "#c7d2fe" } } } },
    { "id": "button-large-hover", "values": { "Size": "Large", "State": "Hover" }, "overrides": { "button": { "style": { "background": "#c7d2fe" } }, "button-label": { "style": { "fontSize": 18 } } } }
  ],
  "children": [
    { "id": "button-label", "type": "text", "name": "Label", "x": 0, "y": 0, "width": 80, "height": 20, "widthMode": "hug", "heightMode": "hug", "text": "Get started" },
    { "id": "button-icon", "type": "instance", "componentId": "icon-arrow", "name": "Icon", "x": 0, "y": 0, "width": 20, "height": 20 }
  ]
}
```

A Large instance with its own label, the star icon swapped in:

```json
{ "id": "signup-button", "type": "instance", "componentId": "button", "values": { "Size": "Large" }, "x": 0, "y": 0, "width": 140, "height": 44, "widthMode": "hug", "heightMode": "hug", "overrides": { "button-label": { "text": "Sign up" }, "button-icon": { "componentId": "icon-star" } } }
```

### Nested instances

- A main may contain instances of other components. Inside an instance their layers are keyed `<nested layer>::<its layer>`: `"overrides": { "cta-button::button-label": { "text": "Contact" } }`.
- `"expose": true` on a nested instance layer in the main shows that nested instance's properties in the outer instance's panel. Its choices are stored on the outer instance: variant values as `overrides.<nested>.values`, a swap of its swap property as `overrides["<nested>::<layer>"].componentId`, text and booleans as usual.

### Slots

- A `slot` property marks a frame of the main where each instance can put its own layers. Without content the instance shows the frame's own children from the main.
- Slot content is the instance's `children`. Each child names its slot with `"slot": "<slot frame id>"` (it may be left out when the main has one slot). These are ordinary layers with their own unique ids, usually instances; they are edited like any other layer.

```json
{
  "id": "about-cta", "type": "instance", "componentId": "cta", "x": 0, "y": 0, "width": 440, "height": 160, "heightMode": "hug",
  "overrides": { "cta-button": { "values": { "Size": "Small" } }, "cta-button::button-icon": { "componentId": "icon-star" } },
  "children": [
    { "id": "about-cta-docs", "type": "instance", "componentId": "button", "slot": "cta-extra", "x": 0, "y": 0, "width": 120, "height": 40, "widthMode": "hug", "heightMode": "hug", "overrides": { "button-label": { "text": "Read docs" } } }
  ]
}
```

- An outer instance cannot fill the slots of an instance nested in its main; fill those slots in the main itself.

## Breakpoints

- A page frame's `breakpoints` lists smaller layouts of the same page: `[{ "id": "home-phone", "name": "Phone", "width": 390, "overrides": {} }]`.
- Breakpoint `overrides` use the same shape as instance overrides, keyed by layer id. Text and images are shared by every breakpoint; change layout, size, visibility, and style there.
- A breakpoint applies from its own width up to just below the next larger layout. The page frame's own `width` is the largest layout.
- To restyle a layer inside an instance at one breakpoint, key the override with `<instance id>::<layer id>`.

## Interactions and motion

Effects play in the preview and in the exported site, not on the canvas. Every field below is plain JSON on a node; durations and delays are in milliseconds, offsets in pixels, and rotations in degrees.

### Transitions

Hover, press, appear, loop, page transitions, text effects, and variant changes all take the same `transition`:

| Shape | Notes |
| --- | --- |
| `{ "type": "spring", "stiffness": 400, "damping": 30, "mass": 1, "delay": 0 }` | Physical spring. This is the default when a transition is left out of a variant change |
| `{ "type": "spring", "duration": 400, "bounce": 0.2 }` | Time-based spring: settles in `duration`; `bounce` 0 to 1 |
| `{ "type": "ease", "ease": "easeOut", "duration": 300, "delay": 0 }` | `ease` is `easeOut`, `easeIn`, `easeInOut`, `linear`, or cubic-bezier points `[0.2, 0.8, 0.2, 1]` |
| `{ "type": "instant" }` | No animation |

### Motion values

Appear, loop, scroll transform, and text effects describe a look with `{ "opacity": 0, "x": 0, "y": 24, "scale": 0.9, "rotate": 0, "rotateX": 0, "rotateY": 0, "skew": 0 }`. Each value is relative to the layer's design; left out means unchanged.

### Hover and press

```json
{ "hover": { "scale": 1.05, "y": -2, "x": 0, "rotate": 0, "opacity": 0.9, "background": "#222222", "boxShadow": "0px 8px 24px #00000040", "transition": { "type": "ease", "duration": 150 } },
  "press": { "scale": 0.95 } }
```

Without `transition`, hover and press take 0.2 s.

### Appear

```json
{ "appear": { "trigger": "inView", "preset": "slideUp", "threshold": 0.3, "offset": 0, "replay": true, "exit": { "opacity": 0 }, "transition": { "type": "spring", "duration": 600, "bounce": 0 } } }
```

- `trigger`: `load` plays when the page (or overlay) opens; `inView` when the layer scrolls into view (`scroll` is the older name). `threshold` is the share of the layer that must show (0 to 1), and `offset` how far inside the bottom of the window it must be.
- `replay: true` plays again on every entry and goes to `exit` (or the starting state) when the layer leaves.
- `preset` fills in the starting state: `fade`, `slideUp`, `slideDown`, `slideLeft`, `slideRight`, `scale`, `flip`. Values on the effect win over the preset.
- `scrollDown` and `scrollUp` work the other way: the layer keeps its design and moves to the values while the page scrolls in that direction, for example a nav that hides on scroll down: `{ "trigger": "scrollDown", "y": -80 }`.
- Older files with `duration` and `delay` and no `transition` keep their original curve.

### Loop, scroll transform, scroll speed

```json
{ "loop": { "type": "mirror", "to": { "y": -10, "rotate": 5 }, "transition": { "type": "ease", "ease": "easeInOut", "duration": 1200 } } }
{ "scrollTransform": { "trigger": "layer", "start": 0, "end": 1, "from": { "opacity": 0, "scale": 0.8 }, "to": { "opacity": 1, "scale": 1 } } }
{ "scrollTransform": { "trigger": "page", "start": 0, "end": 800, "from": { "x": 0 }, "to": { "x": 300 } } }
{ "scrollSpeed": 0.5 }
```

- `loop.type` is `loop` (restart) or `mirror` (back and forth).
- `scrollTransform` follows the scroll: with `layer`, progress runs from 0 when the layer enters at the bottom of the window to 1 when it leaves at the top (`start`/`end` pick part of that range); with `page`, `start` and `end` are scroll positions in px.
- `scrollSpeed` is parallax: `1` scrolls with the page, `0.5` at half speed, `1.5` faster.

### Ticker and text effects

```json
{ "id": "logos", "type": "frame", "layout": { "direction": "row", "gap": 40, "padding": 0, "align": "center", "justify": "start" }, "ticker": { "speed": 60, "direction": "left", "hoverSpeed": 0 } }
{ "id": "headline", "type": "text", "text": "Ship faster", "textEffect": { "split": "word", "stagger": 40, "trigger": "inView", "initial": { "opacity": 0, "y": 12 }, "transition": { "type": "spring", "duration": 500, "bounce": 0.1 } } }
```

- `ticker` works on stacks only. Its children scroll endlessly; `speed` is px per second, `direction` is `left`, `right`, `up`, or `down`, `gap` defaults to the stack's gap, and `hoverSpeed` is the speed under the pointer (`0` pauses).
- `textEffect` works on text only: `split` is `char`, `word`, or `line`; `stagger` is the ms between pieces; `trigger` is `load` or `inView`, with `replay` as for appear.

### Links, sections, and position

```json
{ "link": { "frame": "about" } }
{ "link": { "frame": "home", "section": "pricing", "smooth": true, "offset": 64 } }
{ "link": { "section": "pricing" } }
{ "link": { "url": "https://example.com", "newTab": false } }
{ "link": { "url": "tel:+82212345678" } }
{ "link": { "overlay": "signup-modal" } }
{ "link": { "close": true } }
```

- `section` is the id of a layer in that page (or this page when `frame` is left out). The page scrolls to it, smoothly unless `"smooth": false`, leaving `offset` px above it for a sticky nav.
- `"scrollSection": "pricing"` on a frame names it for the URL: `site.html#pricing` opens the page at that section. Names have no spaces or `#`.
- Web links open in a new tab unless `"newTab": false`. `mailto:` and `tel:` links work too.
- `position` stops the automatic placement: `"sticky"` keeps a layer in its stack and sticks it to `pin.top` (default 0) while the page scrolls, as for a nav at the top of a page stack; `"fixed"` pins it to the window; `"absolute"` takes it out of its stack. `pin` is `{ "top", "right", "bottom", "left" }` in px; without `pin`, `x` and `y` are used. Sticky and fixed layers get `zIndex: 10` unless `style.zIndex` is set. On the canvas a fixed layer is shown at its pins inside its parent.

```json
{ "id": "nav", "type": "frame", "position": "sticky", "pin": { "top": 0 }, "widthMode": "fill", "x": 0, "y": 0, "width": 1280, "height": 64 }
```

### Overlays

A top-level frame with `"overlay": true` is a modal: it is not a page, and `link: { "overlay": "<id>" }` (or a tap interaction) opens it over the current page. Give options as an object:

```json
{ "id": "signup-modal", "type": "frame", "x": 3000, "y": 0, "width": 420, "height": 300,
  "overlay": { "placement": "center", "backdrop": "rgba(0,0,0,0.6)", "closeOnBackdrop": true, "closeOnEsc": true },
  "appear": { "trigger": "load", "preset": "scale", "transition": { "type": "spring", "duration": 300, "bounce": 0.2 } },
  "children": [{ "id": "signup-close", "type": "text", "text": "Close", "link": { "close": true }, "x": 0, "y": 0, "width": 60, "height": 20 }] }
```

`placement` is `center`, `top`, `bottom`, `left`, or `right`. Clicking the backdrop and pressing Esc close it unless set to `false`. Appear effects inside play each time it opens.

### Page transitions and reduced motion

```json
{ "version": 2, "reducedMotion": "user", "pageTransition": { "type": "fade", "transition": { "type": "ease", "duration": 300 } }, "nodes": [] }
```

- `pageTransition` on a page frame sets how that page comes in; on the document it is the default for every page. `type` is `none`, `fade`, `slideLeft`, `slideRight`, `slideUp`, `push`, or `scale`. Browsers with the View Transitions API animate the old and new page together.
- `reducedMotion`: `user` (default) follows the visitor's reduced-motion setting, `ignore` always animates, `always` always reduces. When reduced, as in Framer, only opacity animates: movement is skipped, loops and tickers stop, and page transitions other than `fade` are instant.

### Variant interactions

A main component (for all its instances) or one instance can change variant on its own. Like `hoverVariant`, `to` and `from` are a variant id or the property values to change, kept relative to the variant shown:

```json
{ "id": "accordion", "component": true, "...": "...",
  "transition": { "type": "spring", "stiffness": 400, "damping": 30 },
  "interactions": [
    { "on": "tap", "to": { "State": "Open" } },
    { "on": "press", "to": { "State": "Pressed" }, "transition": { "type": "instant" } },
    { "on": "mouseEnter", "from": { "State": "Closed" }, "to": { "State": "Peek" } },
    { "on": "mouseLeave", "from": { "State": "Peek" }, "to": { "State": "Closed" } },
    { "on": "delay", "from": { "Slide": "1" }, "to": { "Slide": "2" }, "delay": 3000 },
    { "on": "inView", "to": { "State": "Shown" }, "replay": true },
    { "on": "scroll", "offset": 300, "to": { "Style": "Compact" } },
    { "on": "tap", "overlay": "signup-modal" }
  ] }
```

| `on` | What happens |
| --- | --- |
| `tap` | Goes to `to`. A second tap goes back unless `"toggle": false` (an interaction that leaves `to` wins over going back). With `overlay`, opens that overlay instead |
| `press` | Shows `to` while the pointer is down |
| `mouseEnter`, `mouseLeave` | One-way changes when the pointer enters or leaves; pair them to come back |
| `delay` | After `delay` ms in `from`, goes to `to`; chain several for an auto-advancing carousel |
| `inView` | When the instance scrolls into view; `replay: true` goes back when it leaves |
| `scroll` | When the page is scrolled past `offset` px; goes back above it |

- `from` limits an interaction to one variant; without it the interaction applies in any variant where `to` is a change.
- Each interaction may have its own `transition`; otherwise the instance's or main's `transition`, otherwise the default spring. Position, size, color, and opacity of matching layers animate between variants; layers that only show in the new variant and changed text fade in.
- An instance with `interactions` uses its own list instead of the main's. A tap is handled by the innermost instance that reacts to it.
- Interactions are part of the main and its instances, not of variants or breakpoints. Opening a page again starts its instances over from their own variant.
- Variant state CSS is computed against the page's largest layout, as for `hoverVariant`.

## Text lint (문구 점검)

The editor's 문구 점검 checks that copy fits, like ESLint for text. It renders the design at larger font sizes and with longer copy, then measures every text layer on every page, breakpoint, and variant. Rules are set for the whole document with a top-level `textLint`, and per layer with `lint`:

```json
{
  "version": 2,
  "textLint": {
    "rules": { "max-lines": ["error", 2], "no-clip": "error", "no-overflow": "error", "no-escape": "warn", "min-font-size": ["warn", 12], "max-length": "off" },
    "fontScales": [1, 1.5, 2],
    "lengthScales": [1, 1.5]
  },
  "nodes": []
}
```

- A rule is `"off"`, `"warn"`, `"error"`, or `[severity, number]` for rules that take a number. Omitted rules keep their defaults (shown above).
- `max-lines` (lines), `no-clip` (a parent frame hides part of the copy), `no-overflow` (copy is bigger than its text box), `no-escape` (copy runs outside its parent frame), `min-font-size` (px), `max-length` (characters).
- `fontScales` and `lengthScales` are the multiples of font size and copy length to check at, between 1 and 4. `min-font-size` and `max-length` are checked on the real design only.
- On a text layer, `"lint": { "max-lines": 1 }` sets that rule's number for this layer (turning it on as an error if the document has it off); `"lint": { "no-escape": "off" }` or `["warn", 3]` sets it fully.
- The check never changes the saved copy or fonts. When writing copy, keep it within the layer's `max-lines` and `max-length`.

## Rules

- Keep the existing nodes unless the request says to replace them.
- Prefer stacks (`layout`) over hand-computed coordinates. Children of a stack ignore `x` and `y`, but those fields are still required; use 0.
- For a page that adapts to the window, give the top-level frame a `layout` and its sections `"widthMode": "fill"`.
- Later items in an array are drawn on top of earlier ones.
- Make each `id` descriptive, for example `pricing-card-1-title`.
- Keep the file valid JSON. An invalid file shows an error in the editor, which keeps its last valid state.


## Design toolkit extensions

The toolbar's **도구** opens offline icons/fonts, QR/chart/palette generation, batch editing, shared styles, data/forms/locales, vector tools, prototype variables, local review notes, static export and history. Existing version-2 documents remain valid.

### Extended layout and images

`layout.direction` also accepts `grid`; `columns` is an integer from 1 to 100. Stacks accept `wrap: true`. `rowGap`, `paddingTop`, `paddingRight`, `paddingBottom`, and `paddingLeft` override the shared gap/padding. All spacing values are nonnegative numbers. Use `widthMode: "fill"` on grid children to fill a column.

Image nodes accept `imageFit` (`cover`, `contain`, `fill`), `imagePosition` (e.g. `"20% 70%"`), `imageZoom` (1–10), and `alt`. `style.clipPath` masks an image. CSS effects, individual corners, minimum/maximum dimensions, and blend modes are supported through `style`.

### Shared styles and fonts

The document may contain `tokens: [{ "id": "brand", "name": "Brand", "kind": "color", "value": "#6366f1", "dark": "#a5b4fc" }]` and `theme: "light" | "dark"`. Token kind is `color`, `number` (px), or `string`. Bind a style property with `"var(--token-brand)"`. Gap/padding token bindings in `style` override the numeric layout value; changing that numeric control detaches the binding.

`textStyles` entries have `id`, `name`, `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`. Their CSS variable names are `--text-<id>-<property>`. IDs must contain only letters, digits, underscores, or hyphens. `fonts: [{ "name": "My Font", "src": "data:font/woff2;base64,..." }]` embeds custom fonts in previews and exported HTML.

### Rich text

A text node may have `textRuns: [{ "start": 0, "end": 5, "bold": true, "italic": false, "color": "#6366f1", "href": "https://example.com", "underline": true }]`. Indices are zero-based, end-exclusive UTF-16 string indices. Use non-overlapping ranges inside `text`. Inline plain-text editing clears runs; set `textRuns: []` to clear inherited instance runs. Rich text and image options can be overridden inside instances.

### Data, locales, forms, and prototype state

- `collections: [{ "id": "team", "name": "Team", "rows": [{ "name": "Kim", "role": "Designer" }] }]` stores imported CSV/TSV data. The UI fills selected text or creates editable copies of a template using `{{column}}` placeholders. Generated copies are snapshots, not a remote CMS subscription.
- `locales: { "ja": { "headline-id": "こんにちは" } }` and `locale: "ja"` select translated text for the canvas and HTML output. The base text remains in each node. Language URL routing and automatic translation are not included.
- A frame may contain `form: { "action": "https://your-server.example/contact", "method": "POST", "button": "Send", "fields": [{ "id": "email", "name": "email", "label": "Email", "type": "email", "required": true }] }`. Field types: `text`, `email`, `number`, `textarea`, `select` (with `options`), `checkbox`. Export uses native form submission and validation. Empty action disables submission. Receiving/storing submissions requires the user's endpoint.
- `prototypeVariables: { "count": 0 }` initializes preview state. A node can have `prototype: { "text": "count" }`, `prototype: { "actions": [{ "variable": "count", "operation": "add", "value": 1 }] }`, or `prototype: { "visible": { "variable": "count", "operator": "gt", "value": 0 } }`. Operations are `set`, `add`, `toggle`; conditions use `eq`, `neq`, `gt`, `lt`. An action may have a `when` condition. State resets on reload. Variable text bindings should target text nodes.

### Local history and exchange

Desktop history lives under `design/.history/`, separate from page.json. It keeps eight automatic checkpoints plus named/manual versions. A restore first saves the current document. Browser development uses IndexedDB. These are local history and document notes, not online collaboration.

Static PNG/JPG/SVG/PDF export is in **도구 → 파일·버전**. SVG embeds HTML through foreignObject; PDF contains a rasterized image. Motion export remains separate. Component library JSON keeps component IDs and includes shared styles/fonts; importing a matching ID explicitly updates that component. General layers are preserved.

### Verification

In the editor source folder, `npm run test:toolkit` runs isolated browser regression tests in Chrome. It starts its own temporary design workspace on port 1423 and never edits the user's design file. `cargo test --manifest-path src-tauri/Cargo.toml --workspace` includes disk history round-trip and retention checks.
