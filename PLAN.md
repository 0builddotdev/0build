# `plan.md` — Data-Driven Documentation for 0build

> **End goal:** JSON is the source of truth. Nobody hand-authors MDX component pages.
> API facts are **extracted** from source. Descriptions, recipes, and guides are **authored as JSON + real `.html` files**. Everything else (per-page Markdown, `llms.txt`, registry JSON, VS Code data) is **compiled** into one raw documentation bundle. The website only renders that bundle.
> Markdown is a build artifact fed to AI. It is never edited by hand.
>
> **Scope:** the component library, CSS, and playground are already built and live. This plan modernizes **documentation only**. Components do not change, except where a small source-level convention makes extraction more reliable.
>
> **Setup:** two local sibling directories, `0build` and `0build.dev`. Nothing is published to npm.

---

## 0. Quick Map: Workflow, Owners, and Where the AI Starts

### 0.1 Two phases, two local directories

```text
<parent-folder>/
  0build/       # PHASE 1: library source + all raw documentation (data, examples, Markdown, llms.txt)
  0build.dev/   # PHASE 2: Astro site; holds no documentation content of its own
```

| Phase | Where | Output | Done when |
| --- | --- | --- | --- |
| **1. Build the raw documentation** | `0build` | The bundle in `0build/registry/kit/` | `pnpm docs:release` passes for every component |
| **2. Sync it and build the website** | `0build.dev` | The site | Every component renders from the bundle and the legacy MDX is removed |

There is no npm step. `0build.dev` pulls the bundle from `../0build/registry/kit` with `pnpm sync:docs` and **commits** the result (§2.2), so the site builds and deploys without needing the sibling directory.

### 0.2 Who does what

**AI** is an AI coding agent (for example Claude Code) running inside the repo. **You** review and decide. **✋** marks a checkpoint where the AI stops and waits for you.

#### Phase 1: raw documentation (`0build`)

| Step | Owner | What happens | Output |
| --- | --- | --- | --- |
| **1.1** | **AI** ← *starts here* | Skeleton, `AGENTS.md`, and the Zod schemas for every shape in §4 | `src/docs/schema/*`, tests |
| **1.2** | **AI**, then ✋ **You (A)** | Extractors for **one** component (`z-accordion`). You compare the extracted JSON with the source file | `registry/kit/extracted/accordion.json` |
| **1.3** | **AI**, then ✋ **You (B)** | Extend the extractors to `button` (css), `calendar` (hwc), `command` (hwc, dialog). You spot-check each archetype | Golden test files |
| **1.4** | **AI** | `pnpm docs:validate` and `pnpm docs:todo` | Validator, to-do list |
| **1.5** | **AI**, then ✋ **You (C)** | AI drafts descriptions for the four pilots from the to-do list. You review, especially CSS variables, tokens, and keyboard maps | `src/docs/overrides/*.json` |
| **1.6** | **AI** | Recipes and guides for the four pilots, migrated from the legacy pages (including `command.md`) | `src/docs/recipes/**`, `src/docs/guides/**`, parity report |
| **1.7** | **AI**, then ✋ **You (D)** | Markdown renderer, `llms*.txt`, registry JSON, VS Code data, manifest. You read the generated `command.md` next to your hand-written one | `registry/kit/` bundle |
| **1.8** | **AI** per component, ✋ **You (E)** | Roll out to every other component, one component (or one batch of similar ones) per AI session. You review each generated `.md` | All components in the bundle |
| **1.9** | **AI** per batch, ✋ **You (E2)** | Rebuild recipes from the `0.7.x/` legacy corpus; runtime recipe harness (`docs:verify`) available for optional smoke. You audit the regenerated pages **in Astro (Phase 2)** and report recipe + framework bugs | Every recipe rebuilt from the corpus, then executed in Astro — not just name-checked |

**Phase 1 is done** when `pnpm docs:release` passes, `manifest.json` says `validated: true`, and you have reviewed every component's generated `.md`.

#### Phase 2: website (`0build.dev`)

| Step | Owner | What happens | Output |
| --- | --- | --- | --- |
| **2.1** | **AI** | `sync:docs` and `sync:check` scripts | `src/data/0build/`, `public/` |
| **2.2** | **AI**, then ✋ **You (F)** | Astro Content Layer, page template, API tables, recipe stage (Preview/Code tabs, Copy, Playground). You open 2–3 pages in the browser | Pilot pages |
| **2.3** | **AI** | Resizable preview test bed, light/dark sync, sidebar from `registry.json`, Copy Markdown button, `alternate` link | Full page chrome |
| **2.4** | **AI**, then ✋ **You (G)** | All components render, legacy MDX deleted after parity, build passes. You review and deploy | Live site |

**Phase 2 is done** when every component page is generated from the bundle and no hand-written component page remains.

> If you want to see the site sooner, Steps 2.1–2.2 can run right after Step 1.7 using only the four pilots. Nothing else changes.

#### After launch (not a phase): the maintenance loop

1. Change a component in `0build`.
2. `pnpm docs:todo` lists exactly what is new, removed, or undescribed.
3. **AI** drafts only those items. **You** review.
4. `pnpm docs:release` (build + validate) in `0build`.
5. `pnpm sync:docs` in `0build.dev`, then commit both repos.

### 0.3 Where the AI starts

**At Step 1.1, in the `0build` repo, not on the website.** Everything depends on the schemas and on extraction being right, so the website comes last. After 1.1, the first real test is Step 1.2: extracting **one** component end to end, which is the cheapest place to catch wrong assumptions.

**Before you start:**

1. Copy this file to the root of `0build` as `plan.md`.
2. Tell the AI (or put it in `AGENTS.md`) where the TypeScript sources live, where the CSS lives, your Node and pnpm versions, and that the legacy docs in `../0build.dev` are **read-only references**.
3. Run one step per AI session. Each prompt ends with "stop and report".

**Kickoff prompt for Step 1.1** (paste into the AI in the `0build` directory):

```text
You are working in the `0build` repository. Read `plan.md` completely, focusing on §0, §4, §6, §7, and §10.

Do Step 1.1 only:
1. Create `AGENTS.md` from the "Agent operating rules" in plan.md §10.
2. Create the folder skeleton from §8 (empty folders get a .gitkeep).
3. Implement Zod schemas in `src/docs/schema/` for every shape in §4 (component record and sub-schemas, overrides, shared overrides, recipe, guide, registry index, manifest) and export their TS types.
4. Add JSON Schema generation and a `pnpm docs:schema` script.
5. Add unit tests that validate the JSON examples shown in plan.md §4 against your schemas.

Do not write extractors yet. Do not edit components or CSS.
When finished, run the tests, then stop and report: files created, any ambiguity you found in §4, and what you propose for Step 1.2.
```

**Prompt for Step 1.2:**

```text
Do Step 1.2 only. Implement `tools/docs/extract-ts.ts`, `extract-css.ts`, and `build-registry.ts` per plan.md §6, and run them for `z-accordion` only.
Output `registry/kit/extracted/accordion.json` and `registry/kit/components/accordion.json` (descriptions left empty).
Never guess. If a fact cannot be extracted from the source, list it under "gaps" in your report instead of inventing it.
Add a golden test. Run the build twice and confirm the output is byte-identical.
Then stop and wait for my review.
```

**Pattern for every later step:** "Do Step X.Y only. Follow plan.md §N. Run `pnpm docs:validate`. Stop and report: what you did, what failed, what you need from me."

---

## 1. Principles

1. **Facts are extracted, never typed.** Attributes, defaults, types, `cls`/`stl` part keys, i18n keys, icon keys, events, methods, `data-*` hooks, CSS classes, and CSS variables come from the TypeScript AST and PostCSS.
2. **Words are authored, but only where code cannot speak.** Descriptions, notes, keyboard maps, and recipes are JSON/HTML. CI rejects any authored entry that points at something that no longer exists.
3. **Every public item must explain itself.** No empty descriptions on public attributes, parts, CSS variables, i18n keys, icons, or events (see §5 rules).
4. **Code samples are real `.html` files**, never escaped strings inside JSON.
5. **One pipeline, many outputs.** Astro HTML, `.md`, `llms*.txt`, `/registry/*.json`, `vscode.html-data.json` all come from the same records.
6. **Plain Markdown, not MDX, for LLM output.** MDX adds JSX noise. The legacy `.mdx` / `.md` pages are retired after migration.
7. **AI runs at authoring time, never in the build.** The build is deterministic and offline. AI drafts descriptions and recipes; humans review; the results are committed as JSON/HTML.
8. **API changes are infrequent, so the work is delta-driven.** When something changes, `pnpm docs:todo` lists exactly which items are new, stale, or undescribed, and only those are drafted or edited. Nothing is regenerated wholesale.
9. **The website holds no documentation content.** `0build.dev` renders the bundle it is given. If a sentence, example, or table is missing on the site, the fix is in `0build`, never in an Astro file.

### Who produces what

The answer to "machine or AI?" is **both, split by field**. The machine owns *what exists*, AI assists with *what it means*, and the build refuses to ship if the two disagree.

| Layer | Producer | Examples | Trust model |
| --- | --- | --- | --- |
| **Facts** (what exists) | Machine, deterministic (AST + PostCSS) | CSS var names/defaults/scope, `cls`/`stl` keys, i18n keys + defaults, icon keys, events, methods, attributes + types, child-content skeleton, ARIA roles | Correct by construction; CI fails on drift |
| **Meaning** (what it does) | AI drafts, human reviews, committed as JSON | Descriptions for every item above, summaries, keyboard map, accessibility notes, micro-syntax token meanings | Every key must exist in the facts; no empty descriptions |
| **Teaching** (how to use it) | AI drafts or human writes, committed as `recipe.json` + `.html` | Recipes, guides | Every tag, attribute, and key used in `code.html` must exist in the facts |
| **Raw bundle** | Compiled in `0build` | `.md`, `llms*.txt`, registry JSON, VS Code data | Never edited |
| **Website** | Rendered in `0build.dev` | Astro pages | Never holds content |

---

## 2. Repo Ownership and Local Sync

**Rule of thumb:** if it is *content or data*, it lives in `0build`. If it is *pixels*, it lives in `0build.dev`.

| Artifact | Repo | Phase |
| --- | --- | --- |
| Zod schemas, generated JSON Schema | `0build` | 1 |
| Extractors (`extract-ts`, `extract-css`) and bundle builder | `0build` | 1 |
| API overrides (`src/docs/overrides/<id>.json`) and `_shared` base descriptions | `0build` | 1 |
| Recipes (`recipe.json`, `code.html`, `preview.html`, `snippet-*`) | `0build` | 1 |
| Guides (`src/docs/guides/*.json` + sample `.html`) | `0build` | 1 |
| All validation (API, overrides, recipes, guides, bundle) | `0build` | 1 |
| Markdown renderer, `llms*.txt`, registry JSON, `vscode.html-data.json` | `0build` | 1 |
| The bundle itself, `registry/kit/`, and its `manifest.json` | `0build` | 1 |
| `sync-docs.ts`, `sync-check.ts` | `0build.dev` | 2 |
| Astro pages, doc components, preview test bed, sidebar, theme sync | `0build.dev` | 2 |
| Playground URL encoding | `0build.dev` | 2 |
| Playwright visual/a11y checks on `/preview/*` (later) | `0build.dev` | later |

**Why recipes live in `0build`:** a recipe's markup is validated against the API of the *same commit*. If recipes lived in the website repo, an API change and its example fixes could land in different places and drift apart again.

### 2.1 Data flow

```text
0build (Phase 1)
  src/** (TS + CSS) ──► extract-ts / extract-css ──► facts ───────┐
  src/docs/overrides/**  (descriptions) ──────────────────────────┤
  src/docs/recipes/**, src/docs/guides/**  (JSON + .html) ────────┤
                                                                   ▼
                                               build-registry + render-markdown + build-bundle
                                                                   ▼
                                                  registry/kit/   (the raw documentation bundle)
                                                                   │   pnpm sync:docs  (local copy, no npm)
0build.dev (Phase 2)                                               ▼
  src/data/0build/   (bundle data, committed)
  public/            (generated .md, llms*.txt, registry/*.json, committed)
  Astro pages ──────────────────────────────────────► the website
```

### 2.2 Local sync (no npm)

- **Layout assumption:** `0build` and `0build.dev` are sibling folders. The source path is configurable with `DOCS_SOURCE` (default `../0build/registry/kit`).
- **`pnpm sync:docs`** (in `0build.dev`):
  1. Reads `../0build/registry/kit/manifest.json`. Refuses to continue if `validated` is not `true` or any file hash does not match.
  2. Mirrors `registry/kit/data/**` into `src/data/0build/`.
  3. Mirrors `registry/kit/public/**` into `public/`.
  4. Deletes only files that the **previous** manifest listed and the new one does not, so nothing else in `public/` is ever touched.
- **Commit the synced files.** Deploys then do not need `../0build` to exist.
- **`manifest.json`** records `{ package, version, commit, dirty, builtAt, validated, files: { path: sha256 } }`. The site can show `version` and `commit`.
- **`pnpm sync:check`** (in `0build.dev`): when `../0build/registry/kit` exists, warns if the committed manifest differs from it. It silently skips when the sibling is absent, so it is safe in CI.
- **`dirty: true` bundles** (built from uncommitted changes) are fine while developing, but `sync:docs --release` refuses them.
- Synced files are generated. Never edit `src/data/0build/` or the synced files in `public/` by hand.

---

## 3. Component Archetypes (`kind`)

`kind` is **extracted** (never authored) and decides which sections exist.

| `kind` | Detection | Examples | Sections populated |
| --- | --- | --- | --- |
| `css` | No custom element; only `@layer components` CSS | `button`, `badge`, `input` | cssClasses, cssVars |
| `controller` | `extends Controller` | `z-accordion`, `z-tabs` | css + attributes, parts (`$cls`), dataHooks, events, methods, keyboard |
| `hwc` | `extends …Mixin(Hwc)` | `z-calendar`, `z-datepicker` | controller + `data-part` targets (`cls`/`stl`), i18n, icons, form mixin props |

Empty sections are omitted automatically from both the HTML page and the Markdown output.

Components that share a base (for example every dialog-based `hwc`, such as `z-cmd`) inherit attributes, events, and methods from it. Those items carry `from: "<Base>"`, and their descriptions are written **once** in `src/docs/overrides/_shared/<Base>.json` instead of per component (§4.12).

---

## 4. JSON Shapes (the contracts)

All shapes are defined once in Zod (`src/docs/schema/`) and exported as TS types. Sections below show the **compiled** shapes. Fields marked `auto` are extracted; `authored` comes from the overrides file.

### 4.1 Compiled component record — `registry/kit/components/<id>.json`

```json
{
  "$schema": "[https://0build.dev/schema/component.v1.json](https://0build.dev/schema/component.v1.json)",
  "schemaVersion": 1,
  "id": "calendar",
  "title": "Calendar",
  "category": "inputs",
  "kind": "hwc",
  "tag": "z-calendar",
  "summary": "Accessible date grid with keyboard navigation, month/year jumper, marked dates, and i18n/icon overrides.",
  "inherits": ["BaseCalendarMixin", "InputMixin", "Hwc"],
  "sources": {
    "ts": "src/js/hwc/calendar.ts",
    "css": ["src/css/components/datepicker.css"],
    "cssSelectors": [".z-cal", ".z-cal-*"]
  },
  "attributes": [],
  "parts": {},
  "i18n": [],
  "icons": [],
  "events": [],
  "methods": [],
  "dataHooks": [],
  "children": [],
  "cssClasses": [],
  "cssVars": [],
  "keyboard": [],
  "accessibility": { "aria": [], "notes": [] },
  "notes": [],
  "related": ["datepicker", "input-time"]
}
```

`sources.singleton` (optional, additive — no `schemaVersion` bump): for css-kind components whose behavior lives in a singleton rather than a component class, `{ "file": "src/js/singletons/close.ts", "scope": ".z-alert", "api": "ZToast" (optional) }` names the driving file, the class scope used to filter its events/hooks, and an exported API interface whose members are extracted as `methods`. The record stays `kind: "css"` with `tag: null`.

### 4.2 Attributes — `attributes[]`

```json
{
  "name": "marked-dates",
  "property": "markedDates",
  "type": "string",
  "values": null,
  "tokens": null,
  "default": "\"\"",
  "reflect": true,
  "from": "BaseCalendarMixin",
  "description": "Comma-separated ISO dates (YYYY-MM-DD) rendered with an indicator dot."
}
```

| Field | Source | Notes |
| --- | --- | --- |
| `name` | auto | Attribute name (honors `@property({ attribute: 'no-collapsible' })`) |
| `property` | auto | JS property name |
| `type` | auto | TS type as written (`boolean`, `number`, `string`, `"a" \| "b"`) |
| `values` | auto | Array of allowed literals if the type is a string-literal union, else `null` |
| `tokens` | authored | For attributes with a mini-syntax (e.g. `shortcut="mod+k"`): the recognized tokens and their meanings, else `null` |
| `default` | auto | Initializer source text |
| `reflect` | auto | From `@property({ reflect })` |
| `from` | auto | Class or mixin that declared it |
| `description` | authored | **Required** |

**Inherited attributes.** An attribute whose `from` is a shared base (`Hwc`, a dialog base, `InputMixin`, …) is described once in `src/docs/overrides/_shared/<Base>.json`. Component pages render component-specific attributes first, then one collapsed group per base. For example, `z-cmd` lists `placeholder`, `shortcut`, `icon`, `prevent-close`, and `no-footer` itself, and shows `open`, `center`, `container`, `full`, `stack`, `inline`, `no-bg-close`, `no-esc-close`, and `unmount` under "Inherited from Dialog". Universal attributes (`cls`, `stl`, `i18n`) are inherited from `Hwc`, documented once, and link to their shared guide.

**Attributes with micro-syntax.** Some attribute values are small languages. Their recognized tokens live in `tokens[]`, authored in the overrides file under `attributeTokens`:

```json
{
  "name": "shortcut",
  "property": "shortcut",
  "type": "string",
  "default": "\"\"",
  "from": "Cmd",
  "tokens": [
    { "token": "mod", "aliases": [], "meaning": "⌘ on macOS/iOS, Ctrl on Windows/Linux." },
    { "token": "ctrl", "aliases": ["control"], "meaning": "Ctrl modifier." },
    { "token": "meta", "aliases": ["cmd"], "meaning": "⌘ / Windows key modifier." },
    { "token": "alt", "aliases": ["option"], "meaning": "Alt / Option modifier." },
    { "token": "shift", "aliases": [], "meaning": "Shift modifier." }
  ],
  "description": "Global keyboard shortcut that toggles the palette, e.g. `mod+k` or `/`."
}
```

The extractor cannot prove that a token list is complete, so `docs:validate` only warns when `tokens` is set on a non-string attribute or on one whose source has no matching string literals. Behavioral notes about the syntax (for example, "unmodified shortcuts are ignored while focus is in an input") go in `notes`.

### 4.3 `cls` / `stl` parts — `parts`

This is the list of **available keys** for `cls="key: classes"` and `stl="key: …"` customization.

```json
{
  "defaultClsTarget": "host-inner",
  "defaultStlTarget": "host-inner",
  "items": [
    {
      "key": "host-inner",
      "defaultCls": "z-cal",
      "supportsCls": true,
      "supportsStl": true,
      "foundIn": ["$cls", "render"],
      "description": "Outer calendar wrapper. Default target when no key is given."
    },
    {
      "key": "day-marked",
      "defaultCls": "z-cal-marked",
      "supportsCls": true,
      "supportsStl": false,
      "foundIn": ["$cls"],
      "description": "Cell wrapper for dates listed in `marked-dates`."
    },
    {
      "key": "grid",
      "defaultCls": "",
      "supportsCls": true,
      "supportsStl": true,
      "foundIn": ["render"],
      "description": "Element that lays out the weekday header and week rows."
    }
  ]
}
```

- `foundIn: ["$cls"]` means the key has a default class in `$cls`. `["render"]` means it was found only via `this.$cls['…']`, `this.partStyle('…')`, or `data-part="…"` inside `render()` (so default is empty but the key is still valid).
- `description` is **required** for every item.

### 4.4 i18n keys — `i18n[]`

```json
{
  "key": "prev-month",
  "default": "Previous month",
  "placeholders": [],
  "usedIn": ["previous-button"],
  "description": "Accessible label (aria-label) of the previous-month button."
}
```

`placeholders` is auto-extracted from tokens like `{count}` in the default string. `description` is **required**.

The override syntax is documented once in the shared `i18n` guide, not per component: per instance with `i18n="key: text; key: text"`, or globally with `<script id="z-i18n" type="application/json">`. Component Markdown emits a one-line pointer to that guide, and a recipe demonstrates it.

### 4.5 Icon keys — `icons[]`

```json
{
  "key": "search",
  "usedIn": ["search-icon"],
  "builtin": true,
  "configuredBy": "icon",
  "description": "Icon in the search field. Replace it by setting the `icon` attribute to another key."
}
```

`usedIn` lists the `data-part` keys that enclose the `this.$icons('…')` call (auto). `description` is **required**. The Astro page renders a live `<z-icon>` preview from `key`.

`builtin` is `true` when the key has a built-in fallback (for `z-cmd`: `search`, `arrow-up`, `arrow-down`, `corner-down-left`). `configuredBy` names the attribute that swaps the key (for example `icon`), or `null`. Both are extracted when the call has a shape like `this.$icons(this.icon || 'search')`, and otherwise set through overrides.

The **resolution order** (page-level `<template id="z-icons">`, then instance-level `<template data-fn="icons">`, then built-ins) is a framework concept, documented once in the shared `icons` guide. Icon keys that users supply from child content (such as `data-icon` on an `<option>`) are not component icons; they are described in `children[]` (§4.8b).

### 4.6 Events — `events[]`

```json
{
  "name": "z-calendar:change",
  "cancelable": false,
  "bubbles": true,
  "detail": {
    "type": "{ value: string }",
    "fields": [{ "name": "value", "type": "string", "description": "Selected date (YYYY-MM-DD, UTC)." }]
  },
  "description": "Fired when the selected date changes via click, keyboard, or API."
}
```

Auto: `name` (from `eventPrefix` + `this.emit(...)` or `input-event`), `cancelable`, `bubbles`, `detail.type`. Authored: `description` (required) and optional `detail.fields[].description`.

### 4.7 Methods — `methods[]`

```json
{
  "name": "open",
  "params": [{ "name": "target", "type": "number | HTMLElement", "optional": false, "default": null }],
  "returns": "void",
  "static": false,
  "description": "Opens the given item."
}
```

Auto: everything except `description` (**required**). Lifecycle hooks (`connectedCallback`, `render`, `updated`, …) and `private`/`protected` members are excluded.

### 4.8 Child `data-*` hooks — `dataHooks[]`

```json
{
  "attribute": "data-accordion-item",
  "values": ["open-all", "close-all", "next", "previous", "<target>"],
  "appliesTo": "descendant",
  "selector": "button, a",
  "role": "trigger",
  "description": "Turns the element into an accordion control."
}
```

`role` is one of `trigger | marker | read-only | config`. `appliesTo` is one of `host`, `descendant`, `child-option`, `external-trigger`, `document`; `selector` is an optional hint. Auto: `attribute`, `values` (best effort from string comparisons), `appliesTo` and `selector` (from selector context), and `from` when inherited. `description` is **required**.

Hooks that live on elements *outside* the component use `appliesTo: "external-trigger"`:

```json
{
  "attribute": "data-toggle",
  "values": ["#<id>"],
  "appliesTo": "external-trigger",
  "selector": "button, a",
  "role": "trigger",
  "from": "Dialog",
  "description": "Clicking the element toggles the component whose `id` matches. `data-open` opens it without toggling."
}
```

### 4.8b Child content contract — `children[]`

Some components read **markup you place inside them** as configuration. `z-cmd` reads a hidden `<select data-fn="data-source">` with `<optgroup>` and `<option>` children, plus an optional `<template data-fn="icons">`. That contract is part of the API, so it is documented and validated like attributes.

```json
[
  {
    "id": "data-source",
    "selector": "select[data-fn=\"data-source\"]",
    "element": "select",
    "required": true,
    "description": "Hidden source of commands. Nothing is rendered until the palette opens.",
    "attributes": [
      { "name": "data-fn", "required": true, "values": ["data-source"], "description": "Marks the element as the data source." },
      { "name": "hidden", "required": false, "type": "boolean", "description": "Convention: keeps the source out of the visible page. The component reads the select whether or not it is hidden, so this is not extracted as required." }
    ],
    "children": [
      {
        "element": "optgroup",
        "repeatable": true,
        "description": "Groups commands under a header and inserts a separator before later groups.",
        "attributes": [
          { "name": "label", "type": "string", "required": true, "description": "Group header text." },
          { "name": "disabled", "type": "boolean", "required": false, "description": "Makes the group non-selectable and skipped by keyboard navigation." }
        ],
        "children": [
          {
            "element": "option",
            "repeatable": true,
            "description": "One command.",
            "attributes": [
              { "name": "value", "type": "string", "required": true, "description": "Command identifier emitted in `event.detail.value`." },
              { "name": "data-description", "type": "string", "required": false, "description": "Muted secondary text; also used in search matching." },
              { "name": "data-keywords", "type": "comma-separated string", "required": false, "description": "Extra search terms." },
              { "name": "data-icon", "type": "icon key", "required": false, "description": "Icon key resolved through `$icons`." },
              { "name": "data-kbd", "type": "string", "required": false, "description": "Shortcut hint on the right. `⌘+K` renders multiple keys; `G S` renders spaced keycaps." },
              { "name": "disabled", "type": "boolean", "required": false, "description": "Non-selectable; skipped by keyboard navigation." }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "icons",
    "selector": "template[data-fn=\"icons\"]",
    "element": "template",
    "required": false,
    "description": "Instance-level icon repository.",
    "attributes": [
      { "name": "data-fn", "required": true, "values": ["icons"], "description": "Marks the template as an icon source." }
    ],
    "children": [
      {
        "element": "svg",
        "repeatable": true,
        "description": "One icon.",
        "attributes": [
          { "name": "data-key", "type": "string", "required": true, "description": "Icon key referenced by `data-icon` or the `icon` attribute." }
        ]
      }
    ]
  }
]
```

- **Auto (skeleton):** the extractor reads `data-fn="…"` values and the selectors, `.dataset.*`, and `getAttribute('data-…')` reads performed on child elements to build the element tree and attribute names. `required`, `type`, and `repeatable` are inferred where possible and otherwise authored.
- **Authored:** every `description`. Override keys are `>`-joined paths starting at the child `id`, with `@` for attributes: `data-source`, `data-source>optgroup`, `data-source>optgroup@label`, `data-source>optgroup>option@data-kbd`, `icons>svg@data-key`.
- A shared `data-source` guide explains the `<select data-fn="data-source" hidden>` convention once for every component that uses it.

### 4.9 CSS classes — `cssClasses[]`

```json
{
  "class": ".z-cal-divider",
  "role": "modifier",
  "appliesTo": ".z-cal",
  "description": "Adds a divider line between week rows."
}
```

`role`: `root | element | modifier | state | utility`. Inferred from selector shape (`.z-cal` = root, `.z-cal.z-x` = modifier, `.z-active` / `:where([aria-*])` = state); overridable in the overrides file. `description` is **required**.

### 4.10 CSS variables — `cssVars[]`

Every public variable carries **scope** (where it applies) and **description** (what it does). Both are mandatory.

```json
{
  "name": "--z-cal-cell-size",
  "default": "2.5rem",
  "scope": ".z-cal",
  "kind": "base",
  "syntax": "<length>",
  "affects": ["width", "height", "max-width"],
  "description": "Width and height of each day cell. Also drives the calendar's max width (`× 7`).",
  "file": "src/css/components/datepicker.css"
}
```

| Field | Source | Notes |
| --- | --- | --- |
| `name` | auto | `--z-*` custom property |
| `default` | auto | Declared value, or the `var()` fallback when `kind` is `hook` |
| `scope` | auto | Selector where the variable is declared or consumed (e.g. `.z-cal`, `.z-cal-marked`) |
| `kind` | auto | `base` = declared in a `/* Base Variables */` block; `hook` = only consumed via `var(--z-x, fallback)` and meant to be overridden |
| `syntax` | auto (best effort) / authored | Hint such as `<length>`, `<color>`, `<number>`, `<shadow>`; empty if unknown |
| `affects` | auto | CSS properties whose declarations consume the variable (gives a sanity check for descriptions) |
| `description` | authored | **Required** (CI error if empty) |
| `file` | auto | Source file |

Excluded automatically: variables matching `/--.*-computed$/` and anything declared after a `/* Computed value(s) */` comment.

### 4.11 Keyboard — `keyboard[]` (authored)

```json
{ "keys": ["ArrowLeft", "ArrowRight"], "action": "Move focus to the previous / next enabled day.", "when": "Focus is on a day" }
```

Keyboard behavior is not reliably extractable, so it is authored in the overrides file and spot-checked by Playwright later.

### 4.11b Accessibility — `accessibility`

Roles and ARIA wiring are mostly present in `render()` templates, so they are extracted. Behavioral notes are authored. Keyboard interaction stays in `keyboard[]` (§4.11).

```json
{
  "aria": [
    {
      "part": "dialog",
      "attributes": [
        { "name": "role", "value": "dialog" },
        { "name": "aria-modal", "value": "true" }
      ],
      "description": "Modal dialog container."
    },
    {
      "part": "search-input",
      "attributes": [
        { "name": "role", "value": "combobox" },
        { "name": "aria-autocomplete", "value": "list" },
        { "name": "aria-controls", "value": "dynamic" }
      ],
      "description": "Search field that drives the listbox."
    },
    {
      "part": "list",
      "attributes": [{ "name": "role", "value": "listbox" }],
      "description": "Option list; the active option is announced via `aria-activedescendant`."
    },
    {
      "part": "empty",
      "attributes": [
        { "name": "role", "value": "status" },
        { "name": "aria-live", "value": "polite" }
      ],
      "description": "Announces the empty message when no command matches."
    }
  ],
  "notes": [
    "Disabled options receive `aria-disabled=\"true\"` and are skipped by arrow-key navigation."
  ]
}
```

Auto: `part` (the enclosing `data-part`) and `attributes` (`role` / `aria-*` literals; bound values are recorded as `"dynamic"`). Authored: each part's `description` (override key `aria.<part>`) and `accessibilityNotes`.

### 4.12 Authored overrides — `0build/src/docs/overrides/<id>.json`

This is the only authored file for a component's **API descriptions**. (Recipes and guides are the other authored content, §4.13–4.14.) It contains no types, defaults, or values.

```json
{
  "$schema": "../schema/override.v1.json",
  "id": "calendar",
  "title": "Calendar",
  "category": "inputs",
  "summary": "Accessible date grid with keyboard navigation, month/year jumper, marked dates, and i18n/icon overrides.",
  "sources": {
    "ts": "src/js/hwc/calendar.ts",
    "css": ["src/css/components/datepicker.css"],
    "cssSelectors": [".z-cal", ".z-cal-*"]
  },
  "descriptions": {
    "attributes": { "jumpable": "Replaces prev/next buttons with a month dropdown and 4-digit year input." },
    "parts":      { "host-inner": "Outer calendar wrapper. Default target when no key is given." },
    "i18n":       { "prev-month": "Accessible label of the previous-month button." },
    "icons":      { "chevron-left": "Icon on the previous-month button." },
    "events":     { "z-calendar:change": "Fired when the selected date changes." },
    "methods":    {},
    "dataHooks":  { "data-iso": "ISO timestamp bound to each day button." },
    "cssClasses": { ".z-cal-divider": "Adds a divider line between week rows." },
    "cssVars":    { "--z-cal-cell-size": "Width and height of each day cell." }
  },
  "roleOverrides": { "cssClasses": { ".z-cal-oom": "state" } },
  "syntaxOverrides": { "cssVars": { "--z-cal-cell-size": "<length>" } },
  "keyboard": [],
  "notes": ["Dates are parsed and emitted in UTC (`YYYY-MM-DD`) to prevent timezone off-by-one shifts."],
  "related": ["datepicker", "input-time"]
}
```

#### Excerpt: overrides for a component with child content (`command`)

Paths, categories, and wording are illustrative.

```json
{
  "id": "command",
  "title": "Command",
  "category": "overlays",
  "summary": "Lazy-mounted modal command palette with live search, grouped actions, descriptions, and keycap hints.",
  "descriptions": {
    "attributes": {
      "placeholder": "Overrides the default search placeholder from `i18n`.",
      "shortcut": "Global keyboard shortcut that toggles the palette.",
      "icon": "Icon key that replaces the default `search` icon.",
      "prevent-close": "Keeps the palette open after an item is selected.",
      "no-footer": "Hides the keyboard hint and close bar."
    },
    "children": {
      "data-source": "Hidden source of commands. Nothing is rendered until the palette opens.",
      "data-source>optgroup": "Groups commands under a header.",
      "data-source>optgroup@label": "Group header text.",
      "data-source>optgroup>option@data-kbd": "Shortcut hint on the right.",
      "icons>svg@data-key": "Icon key referenced by `data-icon` or the `icon` attribute."
    },
    "aria": {
      "dialog": "Modal dialog container.",
      "search-input": "Search field that drives the listbox."
    }
  },
  "attributeTokens": {
    "shortcut": [
      { "token": "mod", "aliases": [], "meaning": "⌘ on macOS/iOS, Ctrl on Windows/Linux." }
    ]
  },
  "accessibilityNotes": [
    "Disabled options receive `aria-disabled=\"true\"` and are skipped by arrow-key navigation."
  ],
  "keyboard": [
    { "keys": ["ArrowDown", "ArrowUp"], "action": "Move to the next / previous enabled item, wrapping at the ends." },
    { "keys": ["Home", "End"], "action": "Jump to the first / last enabled item." },
    { "keys": ["Enter"], "action": "Select the active item (`z-cmd:select`)." },
    { "keys": ["Escape"], "action": "Close and restore focus to the opener." }
  ]
}
```

#### Shared base descriptions — `0build/src/docs/overrides/_shared/<Base>.json`

Inherited attributes, events, and methods are described once per base class or mixin, using the same `descriptions` shape:

```json
{
  "base": "Dialog",
  "descriptions": {
    "attributes": {
      "open": "Opens the dialog on first render.",
      "center": "Vertically centers the panel.",
      "no-esc-close": "Disables closing with the Esc key.",
      "unmount": "Removes the rendered DOM after closing."
    },
    "events": {
      "before-show": "Fires before opening. Call `preventDefault()` to abort.",
      "shown": "Fires after the open transition completes."
    },
    "methods": {
      "show": "Opens the dialog.",
      "hide": "Closes the dialog.",
      "toggle": "Opens the dialog if closed, otherwise closes it."
    }
  }
}
```

- Event keys in shared files are **suffixes** (`before-show`), because the prefix (`z-cmd:`) belongs to each component.
- **Resolution order** for any description: component override, then each `_shared/<Base>.json` along `inherits` (nearest base first). A component may override an inherited description when its behavior differs.

### 4.13 Recipe — `0build/src/docs/recipes/<component>/<NN-slug>/`

Recipes replace MDX. Each recipe is one folder:

```text
02-jumpable/
  recipe.json     # metadata + ordered prose/code blocks
  code.html       # clean, copy-pasteable source of truth
  preview.html    # optional display-only wrapper
```

`recipe.json`:

```json
{
  "$schema": "../../../schema/recipe.v1.json",
  "id": "02-jumpable",
  "component": "calendar",
  "title": "Jumpable Month & Year",
  "description": "Enables direct month select and 4-digit year input instead of arrow-only stepping.",
  "order": 2,
  "preview": {
    "mode": "inline",
    "resizable": false,
    "minHeight": 320,
    "layout": "center",
    "playground": true
  },
  "blocks": [
    { "type": "text", "md": "Add `jumpable` to replace the arrow buttons with a month dropdown and year input." },
    { "type": "code", "file": "code.html" },
    { "type": "note", "variant": "tip", "md": "Combine with `starts-with=\"1\"` for Monday-first calendars." }
  ]
}
```

Block types (shared by recipes and guides):

| Type | Fields | Rendered on the site as | In `.md` output |
| --- | --- | --- | --- |
| `text` | `md` | Paragraph | Paragraph |
| `note` | `variant` (`note`, `tip`, or `warning`), `md` | Callout (replaces hand-written `<span class="z-label">Note</span>`) | Blockquote: `> **Note:** …` |
| `code` | `file` (default `code.html`) | **Live demo:** Preview + Code tabs, Copy, Playground | Fenced block with the file contents |
| `snippet` | `file` (e.g. `snippet-shortcut.html`, `snippet-events.js`) | **Illustrative code:** highlighted with Copy; never rendered, never sent to Playground | Fenced block, language from file extension |
| `table` | `columns[]`, `rows[][]` (cells are inline Markdown) | Table | Table |
| `list` | `ordered` (boolean), `items[]` (inline Markdown) | List | List |

- `md` and table/list cells allow **inline Markdown only**: code, emphasis, links, and `<kbd>`. No headings, no other raw HTML, no JSX. `<kbd>X</kbd>` renders as a keycap on the site and as `` `X` `` in Markdown output.
- A recipe may contain any number of `code` and `snippet` blocks. Use `snippet` for the short "how you'd write it" example and `code` for the full interactive demo. This is the pair of consecutive code blocks the legacy pages built by hand.
- Code is never embedded in JSON. Every `code` and `snippet` block points at a real file in the recipe folder.
- Tables that merely restate the API (attributes, events, i18n keys, `cls`/`stl` keys) do **not** belong in recipes; they are generated from the registry. Recipes keep prose that explains behavior.
- `preview.mode`: `inline` (default) or `iframe`. `iframe` renders the bare route `/preview/<component>/<recipe>` inside a resizable frame (viewport presets 375 / 768 / 100%). Use it for anything driven by `@media` breakpoints or `position: fixed`.
- **`code.html`** is the only text a developer copies. It drives the Code tab, Copy button, Playground link, and the fenced `html` block in `.md` output. It never contains preview hacks.
- **`preview.html`** (optional) has two modes:
  - **Wrapper mode:** contains `<!-- @code -->`, which the build replaces with `code.html`. Display-only classes (`isolate`, `hidden sm:block`, padding, fake backgrounds) live here.
  - **Full override:** omit `<!-- @code -->` to render `preview.html` verbatim. Code tab and Markdown still use `code.html`.
  - If absent, Preview renders `code.html` in the default stage.
- Any element in `code.html` marked `data-docs-only` (typically a demo `<script>` or an output `<span>`) is stripped from Copy, Markdown, and Playground output but kept in Preview. Example: the Command demo's `<span id="cmd-example-output">` and its `z-cmd:select` listener exist only to show the event firing.

### 4.14 Guide — `0build/src/docs/guides/<slug>.json`

```json
{
  "id": "styling",
  "title": "Styling with cls and stl",
  "order": 3,
  "summary": "How the cls and stl attributes target internal parts.",
  "blocks": [
    { "type": "text", "md": "Every `hwc` exposes named parts you can target with `cls` and `stl`." },
    { "type": "code", "file": "styling/01-cls.html" },
    { "type": "table", "columns": ["Syntax", "Meaning"], "rows": [["`cls=\"part: a b\"`", "Add classes `a b` to `part`."]] }
  ]
}
```

Guides use the same block types as recipes and live next to their `.html` samples in `src/docs/guides/<slug>/`.

**Shared concept guides.** Behaviors that apply to many components are documented once and linked from each component's Markdown, instead of being re-explained per component (as the hand-written Command page does for icons and i18n). This starting set is derived from the Command page; add guides as patterns recur:

| Guide | Covers |
| --- | --- |
| `styling` | `cls` / `stl` syntax and how part keys work |
| `i18n` | `i18n="key: text; …"` per instance, and global `<script id="z-i18n" type="application/json">` |
| `icons` | `$icons()` resolution order: `<template id="z-icons">`, then `<template data-fn="icons">`, then built-ins |
| `data-source` | The `<select data-fn="data-source" hidden>` convention for components that read options as data |
| `triggers` | `data-toggle="#id"` / `data-open="#id"` openers and `element.show()` |
| `dialogs` | Shared dialog attributes and focus/Esc behavior inherited by dialog-based components |

### 4.15 Registry index — `registry/kit/registry.json`

```json
{
  "schemaVersion": 1,
  "package": "0build",
  "version": "x.y.z",
  "generatedAt": "ISO-8601",
  "components": [
    { "id": "calendar", "title": "Calendar", "tag": "z-calendar", "kind": "hwc", "category": "inputs", "summary": "…", "path": "components/calendar.json" }
  ],
  "icons": [{ "key": "chevron-left", "usedBy": ["calendar", "datepicker"] }],
  "cssVars": [{ "name": "--z-cal-cell-size", "component": "calendar", "scope": ".z-cal" }]
}
```

The `icons` and `cssVars` flat indexes power search and the `search_css_variables` MCP tool without loading every component.

### 4.16 Public record — `registry/kit/public/registry/<id>.json`

`build-bundle.ts` merges the compiled component record with its recipes into the public record:

```json
{
  "...compiled component record": "…",
  "recipes": [
    {
      "id": "02-jumpable",
      "title": "Jumpable Month & Year",
      "description": "…",
      "order": 2,
      "blocks": [
        { "type": "text", "md": "…" },
        { "type": "code", "lang": "html", "code": "<z-calendar jumpable …></z-calendar>" }
      ]
    }
  ]
}
```

Here (and only here) the HTML is inlined as a string, because it is a compiled artifact.

---

## 5. Validation Rules

All content validation lives in `0build` and runs with **`pnpm docs:validate`**. Run it locally before every commit (a git pre-commit hook is recommended, and CI can run the same command if you add it). `0build.dev` has nothing to validate except `sync:check` and `astro build`, because it holds no content.

### Overrides and facts

| Rule | Level |
| --- | --- |
| Overrides, `_shared` files, recipes, and guides validate against their Zod schemas | error |
| Any override key (attribute, part, i18n key, icon key, event, method, data hook, child-content path, ARIA part, class, CSS var) not present in extracted facts or in a `_shared` base it inherits | **error** (catches stale docs and AI hallucination) |
| Public attribute, part, i18n key, icon key, event, method, data hook, child-content element/attribute, ARIA part, or CSS class missing a `description` **after resolution** (component override, then `_shared/<Base>.json`) | **error** |
| Public CSS var missing a `description` | **error** |
| Public CSS var missing a `scope` (extractor could not resolve a selector) | **error** |
| `description` that only repeats the name (e.g. "Jumpable.") | warning |
| Declared `sources.cssSelectors` match zero rules | error |
| `related` id does not exist | error |
| A base class or mixin that contributes API has no `_shared/<Base>.json` | error |
| `attributeTokens` set on a non-string attribute or one whose source has no matching literals | warning |
| Component has no override file | error |

### Recipes and guides

| Rule | Level |
| --- | --- |
| Every `code` / `snippet` block references an existing file in the recipe folder | error |
| Every `z-*` tag in `code.html` and in `snippet-*` files exists in the registry | error |
| Every attribute on a `z-*` tag exists on that component (or is a global HTML attribute) | error |
| Every key in `cls="key: …"` / `stl="key: …"` exists in that component's `parts.items` and supports it | error |
| Every referenced i18n/icon key exists | error |
| Every element/attribute inside a component's `children[]` contract (e.g. `<option data-kbd>` under `<z-cmd>`) exists in that contract, and required ones are present | error |
| Every `data-toggle` / `data-open` target resolves to an `id` in the same file | error |
| `<!-- @code -->` appears at most once in `preview.html` | error |
| `md` or table/list cells contain headings, raw HTML other than `<kbd>`, or JSX | error |
| Component has no recipes | warning |

### Bundle

| Rule | Level |
| --- | --- |
| Every link in `llms.txt` resolves to a file in the bundle | error |
| Generated Markdown contains no `preview.html` content and no `data-docs-only` elements | error |
| Building twice produces byte-identical files (except `manifest.builtAt`) | error |
| `manifest.validated` is set to `true` **only** when every check above passes | error |

---

## 6. Extraction Rules (`0build`)

### `tools/docs/extract-ts.ts` (`ts-morph`)

1. **Tag and inheritance:** read `@customElement('z-*')`; walk `extends BaseCalendarMixin(InputMixin(Hwc))` recursively with the type checker; record the chain in `inherits` and tag each inherited `@property` with `from`.
2. **Attributes:** every `@property(...)`: attribute override, JS name, TS type (expand string-literal unions into `values`), initializer default, `reflect`.
3. **Parts:** read `cls-default-element` / `stl-default-element`; read keys and defaults from `$cls`; scan `this.$cls['…']`, `this.partStyle('…')`, and `data-part="…"` in `render()` for additional keys with empty defaults.
4. **i18n:** keys and default strings from `defaultI18n` plus `this.getI18nText('…')` calls; extract `{placeholder}` tokens; record enclosing `data-part` as `usedIn`.
5. **Icons:** every `this.$icons('…')` call, with the enclosing `data-part` as `usedIn`.
6. **Events:** `eventPrefix` + `this.emit(name, detail, cancelable)`; also `input-event`.
7. **Methods:** public class members with param names/types/optional/default and return type; skip lifecycle hooks.
8. **Data hooks:** `data-*` patterns in `querySelector`, `closest`, `matches`, `hasAttribute`, `getAttribute` selector strings.
9. **Kind detection:** `css` (no TS source), `controller` (`extends Controller`), `hwc` (`…Mixin(Hwc)`).
10. **Child content contract:** from `data-fn="…"` selectors and from `querySelector(All)`, `.dataset.*`, and `getAttribute('data-…')` reads on child elements (`option`, `optgroup`, `svg[data-key]`), build a `children[]` skeleton (element tree + attribute names). Infer `required`/`type`/`repeatable` where possible.
11. **ARIA:** scan `role="…"` and `aria-*` in `render()` templates. Record static values literally and bound values as `"dynamic"`, keyed by the enclosing `data-part`.
12. **Micro-syntax candidates:** string attributes parsed with `split` or regex (e.g. `shortcut`) are flagged as "needs `tokens`" in `docs:todo`.
13. **Shared bases:** report every base class or mixin that contributes attributes, events, or methods, so `_shared/<Base>.json` stubs exist.
14. **External triggers:** hooks such as `data-toggle` and `data-open` found in shared base code surface as `dataHooks` with `appliesTo: "external-trigger"`.
15. **Singleton sources (`sources.singleton`):** for css-kind components driven by a singleton, extract from the driving file: (a) `CustomEvent` literals and function-wrapper templates whose names start with the scope-derived prefix (`.z-alert` → `z-alert:`); (b) `data-*` reads/writes — read-only reads are `config`/`external-trigger`, attributes the singleton sets are `marker`/`descendant`; (c) shared toggle-delegate trigger attributes whose `if (x !== null)` branch calls a function referencing the scope class, plus marker attributes co-occurring with the scope class in delegate selectors; (d) when `api` names an exported interface, its call signatures become `methods` (the interface is recorded in `sources.singleton.api`, not as an inherited base, so no `_shared` override is required). Event `detail` identifiers resolve to their object initializer (including shorthand `{ detail }`). Covered by `__fixtures__/singleton-*` and real-source tests for close/tooltip/toast.

### `tools/docs/extract-css.ts` (`postcss`)

1. Parse each file in `sources.css`.
2. Walk `@layer components` rules matching `sources.cssSelectors` (default `.z-<id>`, with `*` as a prefix wildcard).
3. Collect `--z-*` declarations with default and selector (`scope`); record `affects` from consuming declarations.
4. Detect `hook` variables from `var(--z-x, fallback)` usages with no local declaration.
5. Exclude computed internals (`/--.*-computed$/` or after a `/* Computed value(s) */` comment).
6. Build `cssClasses` from selectors in scope and infer `role`.

### `tools/docs/build-registry.ts` and `build-bundle.ts`

`build-registry.ts` merges extracted facts + overrides + `_shared` descriptions into compiled component records. `build-bundle.ts` then adds recipes and guides, renders Markdown (`render-markdown.ts`, §7.2), emits every file in §7.1, and writes `manifest.json` last. The build is **deterministic**: sorted keys, stable ordering, and no timestamps except `manifest.builtAt`. Line endings are normalized to LF when copying recipe/guide sources into `data/` and before hashing, so a Windows autocrlf (CRLF) checkout produces the same bundle bytes and manifest hashes as an LF checkout; `.gitattributes` keeps the pipeline paths LF on disk.

---

## 7. The Raw Documentation Bundle (`0build/registry/kit/`)

### 7.1 Layout

```text
registry/kit/
  manifest.json
  extracted/<id>.json               # facts only; for review and debugging, NOT synced
  data/                             # synced to 0build.dev/src/data/0build/
    registry.json
    components/<id>.json            # compiled API record (§4.1)
    recipes/<component>/<NN-slug>/{recipe.json,code.html,preview.html,snippet-*}
    guides/<slug>.json
    guides/<slug>/*.html
  public/                           # synced to 0build.dev/public/
    llms.txt
    llms-full.txt
    llms-css.txt
    llms-controllers.txt
    llms-hwc.txt
    vscode.html-data.json
    docs/components/<id>.md
    docs/components/<id>.compact.md
    docs/components/<id>/<section>.md   # css-vars | css-classes | accessibility shards
    docs/guides/<slug>.md
    registry/index.json
    registry/<id>.json              # component record + recipes (§4.16)
```

`src/docs/docs.config.json` supplies the values used for absolute links in `llms.txt` and the Markdown files:

```json
{
  "siteUrl": "https://0build.dev",
  "playgroundUrl": "https://play.0build.dev",
  "componentsPath": "/docs/components",
  "guidesPath": "/docs/guides"
}
```

### 7.2 LLM Markdown (generated in `0build`)

`tools/docs/render-markdown.ts` exports one pure function, `renderComponentMarkdown(record, recipes): string`, with no Astro, JSX, or UI chrome. It runs during `docs:build`, so the website never has to generate Markdown:

````markdown
# Calendar (`<z-calendar>`)

> Accessible date grid with keyboard navigation…

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** BaseCalendarMixin, InputMixin, Hwc

## Examples

### Jumpable Month & Year

Add `jumpable` to replace the arrow buttons…

```html
<z-calendar jumpable value="2026-11-29" starts-with="1"></z-calendar>
```

> **Tip:** Combine with `starts-with="1"`…

## Attributes
| Attribute | Type | Default | From | Description |

## Styling Parts (`cls` / `stl`)
Default `cls` target: `host-inner`. Default `stl` target: `host-inner`.
| Key | Default class | cls | stl | Description |

## CSS Variables
| Variable | Default | Scope | Affects | Description |

## i18n Keys
| Key | Default | Description |

## Icon Keys
| Key | Used in | Description |

## Events
| Event | Cancelable | Detail | Description |

## Methods
## Data Hooks
## Child Content
## CSS Classes
## Keyboard
## Accessibility
## Notes
## Related
````

- Sections are omitted when empty.
- Attributes are grouped: component-specific first, then one compact table per inherited base (e.g. "Inherited from Dialog").
- `attributes[].tokens` render as a nested table under the attribute (e.g. the `shortcut` tokens).
- `children[]` renders as a nested outline of elements with an attribute table per element.
- Shared guides (`styling`, `i18n`, `icons`, …) are linked in one line each, not repeated.
- `<kbd>X</kbd>` becomes `` `X` ``; `note` blocks become blockquotes.
- `preview.html` and preview flags are never emitted.
- Output the same content as `/docs/components/<id>.md`, `/llms-full.txt`, and scoped bundles.
- A `compact` profile omits the CSS Variables, CSS Classes, and Accessibility sections and links their section shards instead; full output remains the canonical `<id>.md`.

### 7.3 Bundle files and the URLs they serve

| URL on the site | Bundle file | Content |
| --- | --- | --- |
| `/docs/components/<id>.md` | `public/docs/components/<id>.md` | Per-component Markdown |
| `/docs/guides/<slug>.md` | `public/docs/guides/<slug>.md` | Per-guide Markdown |
| `/docs/components/<id>.compact.md` | `public/docs/components/<id>.compact.md` | Token-efficient page; inventories linked as shards |
| `/docs/components/<id>/<section>.md` | `public/docs/components/<id>/<section>.md` | Section shards: `css-vars`, `css-classes`, `accessibility` |
| `/llms.txt` | `public/llms.txt` | llmstxt.org index: overview, installation, core concepts, one-line links to every `.md` and `/registry/<id>.json` |
| `/llms-full.txt` | `public/llms-full.txt` | All guides + all components concatenated |
| `/llms-css.txt`, `/llms-controllers.txt`, `/llms-hwc.txt` | `public/llms-<kind>.txt` | Scoped bundles by `kind` |
| `/registry/index.json`, `/registry/<id>.json` | `public/registry/**` | Public JSON API (§4.15, §4.16) |
| `/vscode.html-data.json` | `public/vscode.html-data.json` | VS Code HTML custom data |

These are plain static files. Once synced into `public/`, the host serves them as they are. Only two small things remain for the website: the `<link rel="alternate" type="text/markdown">` tag and, if the host supports it, an `Accept: text/markdown` rewrite.

### 7.4 What the website does (Phase 2)

- Astro Content Layer loads `src/data/0build/components/*.json`, `recipes/**/recipe.json`, and `guides/*.json`.
- `docs/components/[id].astro` renders: header (title, category, `kind` badge, tag, **Copy Markdown**, **View JSON**), recipes in `order` (text → `<RecipeStage>` → text), then conditional API sections (Attributes, Custom Styling with `cls`/`stl` parts, CSS Variables with scope + description + search/filter, i18n, Icons with live `<z-icon>`, Events, Methods, Data Hooks, Child Content, CSS Classes, Keyboard, Accessibility).
- `<RecipeStage>` shows Preview and Code tabs. Preview resolves `preview.html` (injecting `code.html` at `<!-- @code -->`) or falls back to `code.html`. **Copy** and **Open in Playground** use `code.html` with `data-docs-only` elements stripped.
- `preview/[component]/[recipe].astro` is the bare test bed for `iframe` recipes. It syncs the dark/light key used by `<z-lsh>` via `storage`/`postMessage`.
- The sidebar is built from `registry.json` categories (no manual lists).
- **Copy Markdown** copies the matching file from `public/docs/components/<id>.md`.
- No documentation text lives in `.astro` files.

---

## 8. Directory Maps

### `0build` (Phase 1)

```text
plan.md
AGENTS.md
src/docs/
  docs.config.json
  schema/
    component.schema.ts
    override.schema.ts
    recipe.schema.ts
    guide.schema.ts
    manifest.schema.ts
  overrides/                      # API descriptions (authored: AI drafts, you review)
    _shared/                      # descriptions for inherited items, written once
      Hwc.json
      Controller.json
      InputMixin.json
      BaseCalendarMixin.json
      …                           # one file per base/mixin that contributes API (e.g. the dialog base used by z-cmd)
    accordion.json
    button.json
    calendar.json
    command.json
  recipes/                        # teaching content (authored)
    accordion/
      01-basic/{recipe.json,code.html}
      02-nav-sidebar/{recipe.json,code.html,preview.html}
    button/
      01-basic/{recipe.json,code.html}
    calendar/
      01-basic/{recipe.json,code.html}
      02-jumpable/{recipe.json,code.html,preview.html}
    command/
      01-basic/{recipe.json,code.html,snippet-basic.html,snippet-events.js}
      02-shortcut/{recipe.json,code.html,snippet-shortcut.html}
      03-icons/{recipe.json,code.html,snippet-icons.html}
      04-compact/{recipe.json,code.html,snippet-compact.html}
      05-i18n/{recipe.json,code.html,snippet-i18n.html}
  guides/                         # shared concept docs (authored)
    installation.json
    styling.json
    styling/01-cls.html
    i18n.json
    icons.json
    data-source.json
    triggers.json
    dialogs.json
tools/docs/
  extract-ts.ts
  extract-css.ts
  build-registry.ts
  render-markdown.ts
  build-bundle.ts
  validate.ts
  todo.ts
  __fixtures__/                   # tiny fake components for extractor unit tests
  __golden__/                     # expected extracted JSON for the pilots
registry/kit/                   # GENERATED bundle (§7.1). Never edit.
```

### `0build.dev` (Phase 2)

```text
AGENTS.md
scripts/
  sync-docs.ts
  sync-check.ts
src/
  data/0build/                    # GENERATED by sync:docs. Never edit. Committed.
  lib/
    recipes.ts                    # loads recipe.json + files from src/data, resolves preview.html + <!-- @code -->
    playground-url.ts             # code.html -> play.0build.dev deep link
  components/docs/
    RecipeStage.astro             # Preview/Code tabs, Copy, Playground
    ResizableFrame.astro          # drag handle, presets, theme sync
    ApiTable.astro
    CopyMarkdownButton.astro
  pages/
    docs/components/[id].astro
    src/docs/guides/[slug].astro
    preview/[component]/[recipe].astro
public/                           # llms*.txt, docs/**/*.md, registry/**, vscode.html-data.json are
                                  # GENERATED by sync:docs. Never edit. Committed.
```

### Commands

| Command | Repo | Purpose |
| --- | --- | --- |
| `pnpm docs:schema` | `0build` | Generate JSON Schema files from Zod |
| `pnpm docs:extract` | `0build` | Facts into `registry/kit/extracted/` |
| `pnpm docs:todo` | `0build` | List only missing/stale items as JSON (input for AI drafting) |
| `pnpm docs:build` | `0build` | Build the bundle |
| `pnpm docs:validate` | `0build` | Run every check in §5; stamps `manifest.validated` |
| `pnpm docs:release` | `0build` | `docs:build` then `docs:validate` |
| `pnpm sync:docs` | `0build.dev` | Pull and mirror the bundle (§2.2) |
| `pnpm sync:check` | `0build.dev` | Warn if the committed bundle is stale |

---

## 9. AI Editorial Workflow

AI may write **only** the authored layer. It never writes extracted facts.

1. Run `pnpm docs:extract` in `0build`; this produces `registry/kit/extracted/<id>.json`.
2. Run `pnpm docs:todo`, which prints **only** the missing or stale items (new keys, removed keys, undescribed items, attributes needing `tokens`). Prompt the AI with that list, the extracted JSON, and the source file. Ask it to produce **only** those entries for `src/docs/overrides/<id>.json` (and `_shared/<Base>.json` for inherited items): `descriptions.*`, `attributeTokens`, `accessibilityNotes`, and, on first authoring, `summary`, `keyboard`, `notes`, `related`.
3. Run `pnpm docs:validate`. Fix every error (hallucinated keys and missing descriptions fail here).
4. Still in `0build`, prompt the AI with the compiled record (`registry/kit/components/<id>.json`) and, if one exists, the legacy page. Ask it to produce 3–5 recipe folders in `src/docs/recipes/<id>/` (`recipe.json` + `code.html`, optional `preview.html` and `snippet-*` files), following §9.1.
5. Run `pnpm docs:validate` again. The recipe rules check that every tag, attribute, `cls`/`stl` key, child-content element, and i18n/icon key in `code.html` and the snippets exists.
6. Run `pnpm docs:build` and **read the generated `registry/kit/public/docs/components/<id>.md`**. This is your review artifact: you can judge accuracy and wording from plain Markdown without running the website.

**Prompt rules the AI must follow:**

- Output valid JSON/HTML only, no prose around it.
- Never invent attribute, part, variable, event, or key names. Use only names present in the extracted JSON.
- CSS variable descriptions state **what visual/behavioral effect the variable has** and are consistent with `affects` and `scope`.
- Descriptions are one or two sentences, present tense, no repetition of the name or type.
- Recipes teach one idea each. `code.html` contains only copy-ready markup.
- Describe inherited attributes, events, and methods once, in `_shared/<Base>.json`. Never repeat them in a component override.
- For `children[]` and `accessibility.aria`, describe only the elements, attributes, and parts present in the extracted JSON. Do not invent elements or roles.

### 9.1 Migrating a legacy page (`.md` / `.mdx`)

Input: the legacy page plus the compiled component JSON. The legacy corpus lives in `0.7.x/kit-implementation/` (65 pages, **read-only references**). Output: recipe folders and any missing override descriptions.

**Translate the engine, not just the names.** The 0.7.x and 0.8 engines share features, not APIs: attribute-engine pages use `data-z-*` with option strings (`collapsible: false`) where 0.8 uses custom elements and controllers (`<z-accordion no-collapsible>`). Mine those pages for **scenarios and prose only** — author their demos fresh from the extracted facts and the source, then execute them (Step 1.9). Pure-CSS demos and legacy-hwc pages (the same custom element already existed) may be **lifted after an API diff**, per the Step 1.9 strategy table. Never copy attribute-engine markup.

1. Split the legacy page into teaching sections (usage, shortcut, icons, footer behavior, i18n, …). Each becomes a recipe.
2. For each pair of code blocks (a short example followed by a full demo), the short one becomes a `snippet` and the full one becomes `code`.
3. Move tables that only restate API (attributes, events, i18n keys, `cls`/`stl` keys) **out** of recipes, because they are generated from the registry. Keep only prose that explains behavior.
4. Reuse good legacy wording for descriptions when it matches the extracted facts.
5. Emit a **parity report** listing (a) facts the legacy page documents that are missing from the extracted JSON (for example a part key that no longer exists) and (b) extracted items the legacy page never mentioned. Every discrepancy is resolved by fixing the source, the extractor, or the docs, never by silently copying legacy prose.

---

## 10. Roadmap: Two Phases (agent-executable)

Each step lists its **tasks** and **acceptance checks**. An agent finishes a step, runs the checks, reports, and stops. **✋** means a human checkpoint before the next step.

### Agent operating rules (put in each repo's `AGENTS.md`)

1. Never hand-edit `dist/`, `src/data/0build/`, the synced files in `public/`, or any generated `.md`.
2. Change schemas first, then code, then data. Bump `schemaVersion` only for breaking schema changes.
3. Every extractor change must be covered by a golden-file test (`__golden__/`).
4. Never invent API names. If a fact is missing from the extracted JSON, fix the extractor, not the override.
5. Run `pnpm docs:release` before declaring a task done.
6. Do exactly **one step per session**, then report and stop. Never continue past a ✋.
7. Do not modify component source or CSS. If extraction needs a source convention (for example a comment or a naming rule), propose it in the report and wait.
8. Legacy docs (`0.7.x/kit-implementation/` and `../0build.dev`) are read-only references.

---

### Phase 1 — Build the raw documentation (`0build`)

#### Step 1.1 — Skeleton and contracts  ← the AI starts here

**Tasks**
1. Create `AGENTS.md` (rules above) and the folder skeleton from §8.
2. Write Zod schemas in `src/docs/schema/` for every shape in §4: component record and sub-schemas, overrides, `_shared` overrides, recipe, guide, registry index, manifest.
3. Generate JSON Schema (`pnpm docs:schema`) for editor autocomplete.
4. Add tests that validate every JSON example in §4 against the schemas.

**Acceptance**
- Tests pass.
- Every `cssVars[]` example has `scope` and `description`.
- No component source or CSS was changed.

#### Step 1.2 — Vertical slice: `z-accordion`  ✋ You (A)

**Tasks**
1. `extract-ts.ts` per §6 (tag and inheritance, attributes, parts, i18n, icons, events, methods, data hooks).
2. `extract-css.ts` per §6 (scoping, `hook` detection, `affects`, computed-variable filtering).
3. `build-registry.ts` for one component.
4. Golden test for `accordion`.

**Acceptance**
- `registry/kit/extracted/accordion.json` and `registry/kit/components/accordion.json` exist (descriptions empty).
- Two builds produce byte-identical output.
- The report has a **gaps** list: anything not extractable from source.

*Your checkpoint:* compare the extracted JSON with `accordion.ts` and its CSS. Anything wrong or missing goes back to the AI.

#### Step 1.3 — Remaining archetypes  ✋ You (B)

**Tasks**
1. Extend the extractors to `button` (`css`), `calendar` (`hwc`; mixin chain, `partStyle`, `defaultI18n`, `$icons`, `emit`), and `command` (`hwc`; dialog base, `children[]` contract, `role`/`aria-*`, `shortcut` micro-syntax, external triggers).
2. Add fixtures for each new source pattern in `__fixtures__/`.
3. Add golden files for all four pilots.

**Acceptance**
- Goldens match source after your review.
- Inherited items carry the right `from`.
- Every `cssVars[]` entry has a resolved `scope`.

#### Step 1.4 — Validator and to-do list

**Tasks**
1. `validate.ts` with the override and fact rules in §5 (recipe, guide, and bundle rules are added in Steps 1.6–1.7).
2. `todo.ts` (`pnpm docs:todo`): prints only missing or stale items as JSON, including attributes that need `tokens`.

**Acceptance**
- Validation fails when an override references a removed attribute.
- Validation fails when a public CSS variable has no description or no scope.
- `docs:todo` on an empty override file lists every public item.

#### Step 1.5 — Descriptions for the four pilots  ✋ You (C)

**Tasks**
1. For each pilot, run the §9 workflow: `docs:todo`, AI drafts, `docs:validate`.
2. Create the needed `src/docs/overrides/_shared/<Base>.json` files.

**Acceptance**
- `docs:validate` shows zero errors and zero warnings.
- No empty `description` fields in the compiled records.

*Your checkpoint:* review CSS-variable descriptions, `tokens`, keyboard maps, and summaries.

#### Step 1.6 — Recipes and guides for the four pilots

**Tasks**
1. Author 2–5 recipes per pilot following §4.13, including one `iframe`/`resizable` recipe (the accordion nav sidebar).
2. Rebuild the Command page from the legacy `command.md` using the §9.1 migration prompt. Five recipes: basic + events, shortcut, icons, compact/close behavior, i18n.
3. Author the starting guides from §4.14 (`styling`, `i18n`, `icons`, `data-source`, `triggers`, `dialogs`).
4. Add the recipe and guide rules from §5 to the validator.

**Acceptance**
- `docs:validate` passes, including a deliberately wrong `cls` key in a temporary test recipe, which must fail.
- A **parity report** exists for `command` (§9.1).

#### Step 1.7 — Bundle, Markdown, and LLM files  ✋ You (D)

**Tasks**
1. `render-markdown.ts` per §7.2 — per-section renderers with `full` and `compact` profiles — and snapshot tests for the four pilots.
2. `build-bundle.ts` emitting everything in §7.1 and §7.3, plus `docs.config.json`.
3. Token-efficient layer: `<id>.compact.md` omits CSS Variables, CSS Classes, and Accessibility; each omitted section ships as a shard `<id>/<section>.md` linked from the compact page. Full Markdown stays canonical at `<id>.md` for consumers with token budget.
4. Add the bundle rules from §5 and write `manifest.json` last.

**Acceptance**
- `command.md` regenerates every API section (attributes including inherited dialog attributes, shortcut tokens, child content, `cls`/`stl` parts, i18n, events, methods, accessibility, keyboard). Hand-written content is limited to recipe prose; `src/docs/recipes/command/PARITY.md` records the legacy page's unavailability and the coverage map.
- `calendar.md` has prose, fenced `code.html`, and all non-empty API tables; no wrappers or preview flags.
- Every link in `llms.txt` resolves.
- Compact pages omit the three inventory sections and every shard link resolves; full pages keep them.
- Two builds are byte-identical.

*Your checkpoint:* read the generated `command.md` and `calendar.md`, plus `command.compact.md`.

#### Step 1.8 — Roll out to every component  ✋ You (E)

**Tasks, per component** (one AI session each, or a batch of 3–5 similar ones)
1. `docs:extract`, then `docs:todo`.
2. AI drafts overrides (and `_shared` files if a new base appears).
3. AI drafts recipes, migrating from the legacy page via §9.1.
4. `docs:validate`, then read the generated `.md`.
5. Extractor gaps found along the way get a new fixture and golden before the fix.

**Acceptance**
- Every component passes `docs:validate`.
- `llms-full.txt` includes every component.
- You have reviewed each generated `.md`.

**Rollout inventory** — the authoritative tracker. Update the Status column as each batch lands; every registered component needs an override, recipes, goldens (extracted + component + `.md`), and a clean `docs:validate`.

| Component | Kind | CSS | Status |
| --- | --- | --- | --- |
| accordion | controller | accordion.css | ✅ pilot |
| filter | controller | filter.css | ✅ batch 5 |
| scrollspy | controller | scrollspy.css | ✅ batch 3 |
| slider | controller | slider.css | ✅ batch 5 |
| slideshow | controller | slideshow.css | ✅ batch 5 |
| sortable | controller | sortable.css | ✅ batch 5 |
| sticky | controller | sticky.css | ✅ batch 3 |
| switcher | controller | switcher.css | ✅ batch 3 |
| tab | css | tab.css | ✅ batch 3 |
| calendar | hwc | date.css | ✅ pilot |
| command | hwc | cmd.css | ✅ pilot |
| chart | hwc | — (ApexCharts) | ✅ batch 8 |
| dialog | hwc | modal.css | ✅ batch 6 |
| drawer | hwc | drawer.css, offcanvas.css | ✅ batch 6 |
| drop | hwc | drop.css | ✅ batch 6 |
| icon | hwc | icon.css, svg.css | ✅ batch 8 |
| input-date | hwc | date.css | ✅ batch 7 |
| input-pin | hwc | input-pin.css | ✅ batch 7 |
| input-range | hwc | input-range.css | ✅ batch 7 |
| input-tag | hwc | input-tag.css | ✅ batch 7 |
| input-time | hwc | date.css | ✅ batch 7 |
| keyval | hwc | keyval.css | ✅ batch 8 |
| lightbox | hwc | lightbox.css | ✅ batch 6 |
| lsh | hwc | — | ✅ batch 8 |
| rte | hwc | — (TipTap) | ✅ batch 8 |
| select | hwc | select.css | ✅ batch 7 |
| button | css | button.css | ✅ pilot |
| avatar | css | avatar.css | ✅ batch 1 |
| badge | css | badge.css | ✅ batch 1 |
| breadcrumb | css | breadcrumb.css | ✅ batch 1 |
| card | css | card.css | ✅ batch 1 |
| label | css | label.css | ✅ batch 1 |
| divider | css | divider.css | ✅ batch 2 |
| link | css | link.css | ✅ batch 2 |
| list | css | list.css | ✅ batch 2 |
| progress | css | progress.css | ✅ batch 2 |
| table | css | table.css | ✅ batch 2 |
| comment | css | comment.css | ✅ batch 10 |
| dotnav | css | dotnav.css | ✅ batch 9 |
| form | css | form.css (native controls) | ✅ batch 3 |
| leader | css | leader.css | ✅ batch 10 |
| nav | css | nav.css | ✅ batch 9 |
| notification | css | notification.css | ⛔ excluded — retiring, replaced by toaster |
| pagination | css | pagination.css | ✅ batch 9 |
| placeholder | css | placeholder.css | ✅ batch 10 |
| slidenav | css | slidenav.css | ✅ batch 9 |
| spinner | css | spinner.css | ✅ batch 10 |
| tag | css | tag.css | ✅ batch 10 |
| thumbnav | css | thumbnav.css | ✅ batch 9 |
| alert | css + singleton | alert.css, `singletons/close.ts` | ✅ batch 4 |
| toast | css + singleton | toaster.css, `singletons/toast.ts` | ✅ batch 4 |
| tooltip | css + singleton | tooltip.css, `singletons/tooltip.ts` | ✅ batch 4 |

Notes:
- **⚠ modeling gap — RESOLVED 2026-11-30**: the singleton source model is implemented (`sources.singleton {file, scope, api?}`, §4.1/§6 rule 15) and proven by fixtures plus real-source tests for close.ts (alert), tooltip.ts, and toast.ts. Documented in batch 4 (2026-11-30): alert (2 recipes), toast (3), tooltip (2). API-interface methods carry no `from` (the interface is named in `sources.singleton.api`), so no `_shared` override is needed.
- Class reuse across components (e.g. `z-table` inside keyval, `z-card` inside lightbox, `z-nav` in accordion/cmd/select) is styling, not behavior — such components stay css-kind.
- Tab styling (`tab.css`) is its own css component (`tab`, batch 3). The `switcher` controller still lists `tab.css` as a source for the `z-switcher` host rule and drives the `--z-tab-indicator-*` hooks documented under `tab`.
- **Excluded** (utility/infrastructure layers, not components): animation, container, cover, position, transition, typography, skeleton (pre-mount layout reservation for hwc hosts).
- **Excluded by user decision 2026-11-30:** `notification` — it will be retired and replaced by `toaster`; do not document it.

**Open concerns** — every concern gets noted here so any session can pick it up (user instruction, 2026-11-29):

1. **Singleton-driven components (alert, toast, tooltip) — RESOLVED 2026-11-30.** Implemented the proposed direction: `sources.singleton {file, scope, api?}` (§4.1), extractor rule 15 (§6), fixtures `singleton-{driver,wrapper,delegate,api}` + real-source tests proving alert (`z-alert:before-hide`/`hide`, `data-close` trigger, `data-dismissible` marker), tooltip (`z-tooltip:show`/`hide`, `data-tooltip` config), and toast (ZToast API as methods, no DOM events). Schema additive, `schemaVersion` stays 1. **No longer blocks the alert/toast/tooltip batches.**
2. **CSS class discovery used only the first `cssSelector` root** (divider's `.z-hr` vars extracted but the class was missing). **FIXED 2026-11-29**: ownership now honors every exact root and wildcard prefix; covered by `__fixtures__/multi-root.css` + fixture test; divider goldens regenerated.
3. **`--z-cal-jumper-input-width` declared but unused — DECIDED 2026-11-30: keep.** The calendar override already describes it honestly ("declared … not consumed by any current rule"). Wiring or removing it is a component-source change outside the docs pipeline (rule 7); it stays a reserved token documented as unused.
4. **`optgroup@data-keywords` missing from the children contract — FIXED 2026-11-30.** `selectToObject` runs the same data-attribute processor on optgroup, so group-level `data-keywords` is part of the contract; the extractor now lists it (fixture `data-source-contract`, command goldens regenerated, override added). Premise corrected: group keywords are stored in `group.data.keywords` and carried with the group — they are **not** merged into option keywords in current code; the option override wording was fixed to match.
5. **`data-source@hidden` not extracted — DECIDED 2026-11-30: amended §4.8b.** `hwc.ts` queries `select[data-fn="data-source"]` without `[hidden]`, so hidden is a documentation convention, not a code requirement; extracting it as required would invent a fact (rule 4). §4.8b now shows `required: false` with the convention noted; the data-source guide already teaches it.
6. **Rollout resumed 2026-11-30 — batch 3 landed** (switcher, tab, sticky, scrollspy, form; table re-verified from batch 2). Bundle now at 19 components / 50 recipes, 173/173 tests, `docs:release` clean. `tab` was split out of `switcher` as its own css component, so the inventory is now 51 entries (8 controllers, 17 hwc, 23 css-only, 3 singleton-driven). Next: remaining controllers (filter, slider, slideshow, sortable), the hwc batch, and remaining css-only; alert/toast/tooltip still blocked by concern 1.
7. **CRLF/autocrlf line-ending fragility — FIXED 2026-11-30.** With `core.autocrlf=true`, git checks out the LF goldens and authored `code.html` as CRLF; `stripDocsOnly` then produced a spurious extra blank line (command) and the raw-string markdown golden test failed for all 14 existing components. Fix: `build-bundle.ts` `compileBlocks` normalizes CRLF→LF before `stripDocsOnly` (deterministic LF bundle on any platform), and `render-markdown.test.ts` normalizes both sides of the golden comparison. Goldens and public `.md` are LF-canonical.
8. **`--z-radio-card-checked-border-color` declared but unused — DECIDED 2026-11-30: keep.** Same resolution as concern 3: the form override already states it is declared but not consumed; wiring/removal is component-source work outside the docs pipeline (rule 7).
9. **Form CSS extraction gaps — FIXED 2026-11-30.** (a) `selectorClasses` now also reads class tokens from `[class=…]`/`[class*=…]`/`[class^=…]`/`[class~=…]` attribute selectors, so the `[class*='z-inline']` base rule is scoped. (b) `resolveAffects` follows every custom-property consumer (not just `-computed`), so `--z-form-input-padding-block`/`-inline` now resolve to `padding`. Fixture `css-attr-transitive.css` + test first (task 5); affected goldens regenerated (button, calendar, divider, form, scrollspy, sticky, switcher — mostly transitive `affects` gains and resolved event-detail fields).
10. **Switcher `data-toggle` / `data-open` modeling nuance — DECIDED 2026-11-30: keep current modeling.** The hooks are genuinely read by switcher code and the override descriptions already state the exclusion semantics accurately; an "exclusion check" role would add extractor complexity without improving the docs. No change.

11. **Concern-clearing session 2026-11-30.** Concerns 1/4/9 fixed in the extractors (fixture-first per task 5), 5 resolved by amending §4.8b, 3/8/10 decided as above. Schema gained additive `sources.singleton`; JSON schemas regenerated (`docs:schema`). Goldens regenerated through the pipeline code paths.

12. **Batch 4 landed 2026-11-30:** alert, toast, tooltip (the singleton-driven batch) — 22 documented, 57 recipes, 200/200 tests, `docs:release` clean. `notification` excluded by user decision (retiring, replaced by toaster).

13. **Batches 5–10 landed 2026-11-30 — Step 1.8 inventory COMPLETE** (user authorized finishing in sealed batches): batch 5 = filter/slider/slideshow/sortable (new `_shared/CarouselBase.json`); batch 6 = dialog/drawer/drop/lightbox; batch 7 = select/input-tag/input-pin/input-range/input-date/input-time; batch 8 = icon/keyval/chart/rte/lsh; batch 9 = nav/dotnav/slidenav/thumbnav/pagination; batch 10 = comment/leader/placeholder/spinner/tag. Final: **51 components / 86 recipes / 346 tests, `docs:release` clean (0 errors / 0 warnings)**; `notification` stays excluded (retiring → toaster). Pipeline refinements along the way: generic Hwc child contract moved into `_shared/Hwc.json`; `validate-content` allows free content children on hosts with a `target` attribute (regression-tested); `css-selectors-empty` skipped for CSS-less components (chart/rte/lsh); drop's cssSelectors widened to the dropbar/dropdown/dropnav roots; InputMixin event descriptions kept per-component (`input` vs `change` emitters differ). Next: checkpoint E review of the generated pages, then Phase 2 (website) per §8.

14. **Step 1.9 tasks 1–2 landed 2026-11-30 — runtime harness + legacy-engine guard.** `npm run docs:verify` (`tools/docs/verify.ts` + `tools/docs/verify/`) serves a Vite harness that loads the same CSS and dist IIFE packs as `index.html` (asset list is parsed from it, so it cannot drift). Each recipe's `code.html` is staged in a fresh iframe with `data-docs-only` kept; universal smoke captures console errors, unhandled rejections, failed asset loads, and `z-*` hosts that never reach `:defined`. Manual pass/fail + notes persist in localStorage; **Smoke all** (or `?audit=1`) runs every recipe and saves `tools/docs/verify/report.json` via the dev-server middleware; a built-in self-test stages the healthy calendar pilot plus a deliberately broken recipe (undefined tag + `console.error` + async throw) to prove the capture catches breakage. Static guard: `data-z-*` attributes or `zUIkit` references in any authored code/snippet/preview file → `legacy-engine` error in `docs:validate` (3 new tests; 349/349 pass, validator 0 errors / 0 warnings). No Playwright, no new devDependency. **The AI does not drive browsers for recipe testing — user decision 2026-11-30; the user runs any runtime checks personally.** Baseline-audit handoff superseded by concern 15. Rebuild batches R1–R8 remain unstarted.

15. **Step 1.9 re-sequenced — user decision 2026-11-30: rebuild first, audit once in Astro.** The baseline audit of the 86 pre-rebuild recipes is skipped (task 3): they were authored blind and are known-bad, so auditing them cannot separate example bugs from framework bugs. New sequence: **R1–R8 rebuild batches** (static gates only: `docs:test` + `docs:release` + legacy guard; parity notes; goldens via pipeline) → `npm run sync:docs` in `0build.dev` → **user's Astro audit** of every regenerated recipe page, reporting recipe bugs *and* framework bugs → AI fix batches (framework-source fixes explicitly authorized, scoped to reported bugs; then re-extract + `docs:todo` delta per the maintenance loop). **The Astro site already exists** (verified 2026-11-30: Astro 7, `sync:docs`/`sync:check`, component/guide pages, `/preview/[component]/[recipe]` routes, RecipeStage/ApiTable/Sidebar, synced `src/data/0build/`); the plan's earlier "empty scaffold" claims were outdated and are corrected. No Phase 2 build work blocks the audit — only the sync after each rebuild. The `docs:verify` harness stays available for optional one-click smoke (e.g. after R1) but gates nothing. E2-a retired; E2-b = the Astro audit. Tracker statuses: `✅ R<n>` on rebuild, then `audited ✅/❌`. **Next session: batch R1 (dialog, drawer, drop, lightbox) — inspiration strategy, legacy sources `0.7.x/kit-implementation/{modal,offcanvas,drop,lightbox}.md`.**

16. **Batch R1 landed 2026-11-30 — dialog/drawer/drop/lightbox rebuilt from the corpus.** 4 → 21 recipes (dialog 8, drawer 4, drop 4, lightbox 5), all markup authored fresh against extracted facts + component source (inspiration strategy); the four 1.8 `01-basic` recipes were kept with iframe preview mode added. Per-component `PARITY.md` maps every legacy section to kept/replaced/dropped. Notable parity decisions: offcanvas `push`/`reveal`/`none` modes dropped (drawer placement CSS wins over `.z-offcanvas-*` in the compiled layer — source-verified); `zUIkit.modal.alert/confirm/prompt` and drop events dropped (retired in 0.8); lightbox gallery autoplay and `data-attrs` dropped; lightbox defaults changed (dotnav + counter on). Goldens regenerated through the pipeline render path. **349/349 tests, `docs:release` clean: 51 components / 103 recipes / 0 errors / 0 warnings.** Also corrected stale "empty scaffold" claims: `0build.dev` is a live Astro site (Phase 2 pages/sync already built); after each batch only `npm run sync:docs` there is needed before the user's audit. Next: batch R2 (accordion, switcher, tab, nav) on user go.

17. **Batch R2 landed 2026-11-30 — accordion/switcher/tab/nav rebuilt.** 11 → 24 recipes (accordion 7, switcher 8, tab 5, nav 4); the 1.8 basics were kept (accordion gained indicator/parent icons, tab's disabled item lost its `href`). Tab and nav are CSS-only in 0.8 — behavior rewired onto `z-switcher`/`z-accordion`/`z-drop` and cross-linked. Key parity decisions: switcher activation default **flipped** (0.8 auto-activates on arrows; `manual` decouples — legacy defaulted to manual); `toggle`/`itemNav`/`swiping` options retired; `.z-nav-subtitle` and `.z-nav-primary` dropped (absent from 0.8 CSS, verified); animation presets source-verified in `shared/helpers/animation.ts`. Validator caught a real authoring error (`z-icon` takes `icon`, not `key`) — fixed. **Retracted finding (user correction 2026-11-30):** the report claimed `index.html` uses `<z-icon key="search">`; verified false — `index.html` contains no `<z-icon>` and neither repo has any `z-icon key=` usage. The only `key=` attributes in authored HTML are the correct `data-key` icon-repository markers. No code fix was needed; do not carry this "bug" into the audit list. 349/349 tests, `docs:release` clean: 51 components / 116 recipes / 0 errors / 0 warnings. Next: batch R3 (slider, slideshow, sortable, filter) on user go.

18. **Batch R3 landed 2026-11-30 — slider/slideshow/sortable/filter rebuilt.** 4 → 19 recipes (slider 5, slideshow 5, sortable 4, filter 5); all four 1.8 basics kept. Shared CarouselBase API (autoplay pausing, finite, show/next/previous, change events) taught once on slider and cross-linked from slideshow. Key parity decisions: parallax/content-parallax/advanced-effects dropped (no parallax component in 0.8); Ken Burns kept as `.z-animation-kenburns` (verified in animation.css); `.z-slider-container-offset` dropped (absent from slider.css); slider gap trick → flex `gap`; masonry dropped (filter is layout-agnostic); sortable cls-* options → `cls` parts; filter default group key `''` source-verified for the setState demo. 349/349 tests, `docs:release` clean: 51 components / 131 recipes / 0 errors / 0 warnings. Next: batch R4 (sticky, scrollspy, tooltip, alert) on user go.

19. **Step 1.9 REPLANNED + recipes WIPED — user directive 2026-11-30.** The R1–R3 "author fresh from facts" approach was rejected: invented demos (text cards instead of image slides, reimagined layouts) diverge from the legacy originals and block runtime debugging. New rules: (a) every recipe is a **near-1:1 lift** of the legacy demo markup with only API rewiring — images, overlays, dimensions, structure preserved (original `/images/*` are gone from both repos, verified → picsum fixed IDs at original dimensions); (b) **all 131 recipes deleted** from `src/docs/recipes/` (including PARITY files); (c) **fast gate**: `docs:release` only per batch — no `docs:test`, no golden regeneration until the final stage L7 (markdown goldens intentionally stale mid-phase); (d) larger batches L1–L6 + final L7, one shared parity log per batch; (e) recipe count follows the legacy page, prose = legacy heading + intro. Harness + legacy guard (tasks 1–2) stay. Tracker reset. Next: **L1** (slider/slideshow/sortable/filter/sticky/scrollspy) on user go.

20. **L1 started 2026-11-30 — slider + slideshow lifted near-1:1 (24 recipes).** User re-prioritized: controllers/singletons first; utilities/classes/styles preserved verbatim, only the JS/engine API rewired; unsupported behavior flagged, not silently substituted. Slider 13 recipes (usage, container, gap, center, autoplay, finite, sets, navigation, navigation-outside, card, content-overlays, toggle-hover, content-transitions), slideshow 11 (usage, animations×5, autoplay, finite, ratio, min/max-height, navigation, videos, ken-burns, content-overlays, content-transitions). Image slides restored (picsum fixed IDs at original dimensions; legacy remote video/iframe URLs kept). Rewired: hosts, option→attribute, `data-z-*-item`→`data-*-item`, slidenav auto-icon→`.z-slidenav`+svg, `data-z-cover`→inline cover. **Flagged:** slider `clsActivated` + slideshow transition auto-trigger (not in 0.8 API), `.z-slider-container-offset` (absent). **Dropped (parallax engine retired):** slider/slideshow parallax + content-parallax + slideshow advanced-effects. Shared log `src/docs/recipes/PARITY-L1.md`. Fast gate `docs:release` green: 24 recipes / 0 errors (49 no-recipes warnings expected). No docs:test/goldens (deferred to L7). Next: rest of L1 (sortable/filter/sticky/scrollspy) on user go.

#### Step 1.9 — Recipe rebuild from the 0.7.x corpus  ✋ You (E2)

**Why.** Step 1.8 recipes were authored from API facts alone — the legacy corpus was unavailable at the time (`../0build.dev` had been reset to a scaffold; it is now a live Astro site again — corrected 2026-11-30, see concern 15). Result: thin coverage (86 recipes, most components have only a `01-basic`) and demos that pass name validation but do not work at runtime. User verdict 2026-11-30: the API documentation is good; the recipes are lacking and mostly incorrect. The real legacy pages are now attached at `0.7.x/kit-implementation/` (65 files, read-only, currently untracked — kept as a local reference; not committed).

**What the corpus is.** Each page = usage + variant sections, each with a short-snippet/full-demo pair, an options table, and a JS API section — exactly the §9.1 shape. The 0.7.x and 0.8 engines share **features, not APIs**: the attribute-engine pages use `data-z-*` with option strings (`data-z-accordion="collapsible: false"`) where 0.8 uses custom elements and controllers (`<z-accordion no-collapsible>`, string-valued `active`, element methods instead of `zUIkit.*`). A corpus scan (2026-11-30) shows the split is per archetype, so the migration strategy is too:

**Migration strategy by archetype**

| Page class | Pages | 0.8 target | Strategy |
| --- | --- | --- | --- |
| Pure CSS demos (no `data-z-*` engine) | avatar, badge, breadcrumb, card, comment, dotnav, label, link, list, placeholder, progress, table | css components | **Lift.** Copy the demo markup, diff class names against extracted `cssClasses`, strip 0.7.x utilities (`[h]` wrappers, IE notes), runtime-verify. |
| Legacy hwc (same custom element already existed in 0.7.x) | calendar, chart, icon, input-date/pin/range/tag/time, kv→keyval, lsh, rte, select | the same hwc | **Lift + API diff.** The element and most attributes survived (e.g. `z-input-pin` `name`/`length`/`form` all still exist). Diff every attribute, the `cls` syntax (0.7.x bare-class strings → 0.8 `key: classes`), child contracts, and wrapper utilities against the facts; fix, then runtime-verify. |
| Attribute-engine → new controllers | accordion, switcher, slider, slideshow, sortable, filter, sticky, scrollspy | `src/js/controllers/components/` | **Near-1:1 lift + API rewire.** Lift the legacy demo markup; change only the engine wiring (host element, option strings → 0.8 attributes, hooks, methods). |
| Attribute-engine → new hwc | modal→dialog, offcanvas→drawer, drop, lightbox | dialog-family hwc | **Near-1:1 lift + API rewire.** Same lift rule; rewire through the 0.8 child contracts and `data-toggle`/`data-open`/`data-close` triggers. |
| Mixed: css markup + engine wiring | button (dropdown demos), form, nav, subnav, tab, pagination | css components driven by controllers/hwc | **Lift classes, rewire behavior.** Static markup lifts; anything `data-z-*`-driven is re-expressed through its 0.8 owner (nav → accordion nav-mode, tab → switcher, dropdowns → drop). Pagination's prev/next hooks have no 0.8 engine — parity note decides dropped vs consumer-driven. |
| Singletons | close→alert, alert, tooltip; toast (no legacy page) | close/toast/tooltip singletons | **Partial lift.** Hooks survived renamed: `data-z-close`→`data-close`, `data-z-tooltip`→`data-tooltip`, plus `data-dismissible`. Scenarios lift; API prose is authored from source (`ZToast`, …). |

**How the near-1:1 lift works (user directive 2026-11-30, supersedes the earlier "inspiration" method).** The R1–R3 batches authored fresh demos from facts; the user rejected the result — invented examples (text cards instead of image slides, reimagined layouts) diverge from the originals and make runtime debugging impossible. The corpus demos are now the **source of the examples**, not just a feature checklist:

1. Lift each legacy full-demo markup as the recipe `code.html` (and the short-snippet pair as the snippet block), changing **only** what the 0.8 API requires: `data-z-<name>` → host/controller, option strings → 0.8 attributes per the extracted facts (`collapsible: false` → `no-collapsible`, `active: 1` → `active="1"`), `data-z-*` hooks → 0.8 hooks, `zUIkit.*` → element methods.
2. Keep every class that exists in 0.8 (check extracted `cssClasses` / `constants.css`); replace only retired utilities (`[h]` wrappers, `[w]`-style 0.7 syntax) with the nearest 0.8 equivalent or inline style.
3. **Content fidelity:** keep images, overlays, dimensions, and structure. The original `/images/*` assets no longer exist in either repo (verified 2026-11-30) → use `picsum.photos` fixed IDs at the original dimensions (slider portrait 400×600, slideshow 16:9, …). Never substitute text cards for photo demos.
4. Retired features (parallax, masonry, …) drop the demo and get a "dropped: reason" entry in the batch parity log. Nothing else is dropped or reimagined.
5. Recipe prose = the legacy section heading + its intro sentence, trimmed. No invented scenarios, no API-restating prose (tables are generated).

**The verification gap.** `validate-content.ts` checks that names exist (tags, attributes, `cls`/`stl`/i18n/icon keys, child contracts, trigger ids). Nothing ever executes a demo, so "valid" ≠ "works". This step adds the missing runtime layer and rebuilds the recipes on top of it.

**Corpus triage** (user decisions 2026-11-30):

| Legacy page | Disposition |
| --- | --- |
| `modal` | → mine as `dialog` |
| `offcanvas` | → mine as `drawer` |
| `close` | → mine into `alert` (the close singleton) |
| `subnav` | → mine into `nav` |
| `kv` | → mine as `keyval` |
| `image`, `javascript`, `leader`, `masonry-grid`, `notification`, `parallax`, `video`, `svg`, `toggle`, `spinner` | ⛔ **skip — do not mine** (user decision). Behavior that survives elsewhere is unaffected: svg lives in `icon`, toggle's trigger mechanism in the `triggers` guide; `leader`/`spinner` keep their batch-10 recipes (runtime-verify only). |
| `transition`, `position` | ⛔ retiring CSS-only (backwards compatibility); no recipes |
| `animation`, `container`, `typography` | utility layers, already excluded from the inventory |
| `theming`, `web-components` | guide material, not recipes (`theming` → a future guide alongside `lsh`; `web-components` → framework guide) |
| `scroll` | ⛔ **sunset** — no matching 0.8 component (smooth scroll retired). |
| `thumbnav`, `slidenav` | ⛔ **leave alone / deferred** — user unsure about their future; do not mine for now. |
| all other pages with a matching inventory id | mine |
| *(no legacy page)* `command`, `divider`, `toast`, `tag` | keep existing recipes; runtime-verify only (`command` already has `PARITY.md`) |

**Tasks**

1. **Runtime harness — `npm run docs:verify`.** A lightweight Vite-served harness page (`tools/docs/verify/`) that loads the same dist IIFE packs as `index.html`, lists every recipe, and renders each recipe's `code.html` (with `data-docs-only` kept) in a fresh stage for **manual verification**.
   - *Universal smoke* (every recipe): the harness auto-captures console errors and unhandled rejections while a recipe is staged; every `z-*` host must reach `:defined`.
   - *Manual pass/fail*: each recipe has a pass/fail toggle and a notes field. The reviewer marks recipes after interacting with them.
   - No Playwright, no new devDependency. `docs:verify` stays out of the deterministic offline bundle build (principle 7); it launches the harness and validates static rules only.
2. **Static legacy-engine guard.** Add a validation rule and a test: `data-z-*` attributes or `zUIkit` references in any authored `code.html`/snippet → **error** (legacy-engine leakage). This guard runs in `pnpm docs:validate`.
3. ~~**Baseline audit.**~~ **SKIPPED — user decision 2026-11-30.** Auditing the pre-rebuild recipes is pointless: they were authored from API facts alone and are known to be mostly incorrect, so failures cannot distinguish bad examples from framework bugs. The runtime audit happens **once, in the Astro site (Phase 2), after all recipes are lifted/regenerated**: the user interacts with every recipe page and reports both recipe bugs and framework bugs; the AI then fixes them in batches. Framework-source fixes are explicitly authorized by this decision, scoped to reported bugs (the rule-7 freeze applies to docs-pipeline sessions, not to this bug-fix loop). The harness remains available for an optional one-click smoke (`Smoke all`) at any time — e.g. after R1 to catch systemic issues early — but it is not a batch gate. Batch order follows the proposed R1–R8 list below.
4. **Wipe — DONE 2026-11-30 (user directive).** Every recipe under `src/docs/recipes/` was deleted (the 131 recipes from 1.8 + R1–R3, including all PARITY files). The bundle rebuilds with zero recipes; the legacy corpus is the only source of examples. This task list supersedes the §9.1 per-batch golden/parity flow for the duration of the rebuild.
5. **Near-1:1 lift in large batches** (method above). One batch per session by default; the user may authorize continuing into the next batch in the same session. Per batch: lift every demo of every component in the batch → one shared parity log `src/docs/recipes/PARITY-L<n>.md` (rewired hooks/attributes + dropped sections only, no per-component files) → tracker update → report → stop.
   - Order (user directive 2026-11-30: **controllers and singletons first** — they are the new engines; the rest are pure lifts): **L1** slider/slideshow (first session) then sortable/filter/sticky/scrollspy · **L2** singletons alert(+close)/tooltip (+ toast facts-driven) · **L3** accordion/switcher/tab/nav(+subnav) · **L4** dialog/drawer/drop/lightbox · **L5** select/pagination/input-tag/input-pin/input-range/input-date/input-time/calendar/keyval · **L6** icon/lsh/rte/chart · **L7** css-only remainder (button, form, table, card, list, avatar, badge, breadcrumb, label, link, progress, comment, dotnav, placeholder) + no-legacy-page components (command, divider, tag, leader, spinner — minimal facts-driven demos, the only exception to the lift rule).
   - Recipe count follows the legacy page (one recipe per demo section), not a 3–8 target.
   - **Fidelity rule (user directive):** utilities and classes are preserved wherever they exist in 0.8; only the JS/engine API changes. Anything the 0.8 engine or CSS no longer supports is **flagged** in the batch parity log and the session report (never silently substituted). Verified 0.8 equivalents: `data-z-slider-item` → `data-slider-item` (accepts `previous`/`next`), slidenav arrows = `.z-slidenav` + inline svg, position classes survive (`z-position-center-left/right`, `z-position-small`, `z-position-relative`), responsive width utilities are `w-*`/`sm:w-*`/`md:w-*`. Flagged gone: `[w]`/`ml`/`pl`/`color` 0.7 utilities, `z-visible-toggle`/`z-hidden-hover`, `data-z-cover`, `--color-white` token, `z-slider-container-offset`, parallax.
6. **Fast gate.** Per batch: `npm run docs:release` (build + validate, ~30 s) green — includes the legacy-engine guard and content validation. **No `docs:test` and no golden regeneration mid-phase**: the markdown goldens are intentionally stale until the final stage (extraction/record goldens are unaffected by recipe changes). Runtime audit stays deferred to Astro (task 3).
7. **Final stage (L7).** Regenerate all markdown goldens through the pipeline code paths (never hand-edit) → full `docs:test` green → `docs:release` green → tracker complete → hand over to the user's Astro audit (E2-b).

**Acceptance**
- Every recipe is a near-1:1 lift of a legacy demo (only API rewiring), or a dropped entry in the batch parity log; no-legacy-page components have minimal facts-driven demos.
- Photo/overlay demos keep real images at the original dimensions and structure — no text-card substitutes.
- `docs:release` green per batch; no `data-z-*` / `zUIkit` leakage; no stale 0.7.x `cls` syntax or retired utilities.
- Final stage: all goldens regenerated via the pipeline and `docs:test` green.
- Every recipe is runtime-audited by the user **in Astro** after the final stage; reported recipe bugs and framework bugs are fixed and re-verified (task 3 decision).

*Your checkpoints:* **E2-a** — retired. **E2-b** — the user's Astro audit of the lifted pages (after the final stage + `sync:docs`): recipe bugs and framework bugs reported, then fixed in batches.

**Recipe rebuild tracker** — reset by the wipe; update as lift batches land. Status: `✅ L<n>` when lifted and `docs:release`-green, then `audited ✅/❌` from the user's Astro audit.

| Component | Legacy source | Strategy | Status |
| --- | --- | --- | --- |
| slider | slider.md | near-1:1 lift | ✅ L1 (13 recipes) |
| slideshow | slideshow.md | near-1:1 lift | ✅ L1 (11 recipes) |
| sortable | sortable.md | near-1:1 lift | ⬜ L1 |
| filter | filter.md | near-1:1 lift | ⬜ L1 |
| sticky | sticky.md | near-1:1 lift | ⬜ L1 |
| scrollspy | scrollspy.md | near-1:1 lift | ⬜ L1 |
| dialog | modal.md | near-1:1 lift | ⬜ L2 |
| drawer | offcanvas.md | near-1:1 lift | ⬜ L2 |
| drop | drop.md | near-1:1 lift | ⬜ L2 |
| lightbox | lightbox.md | near-1:1 lift | ⬜ L2 |
| tooltip | tooltip.md | near-1:1 lift | ⬜ L2 |
| alert | alert.md, close.md | near-1:1 lift | ⬜ L2 |
| accordion | accordion.md | near-1:1 lift | ⬜ L3 |
| switcher | switcher.md | near-1:1 lift | ⬜ L3 |
| tab | tab.md | near-1:1 lift (rewire switcher) | ⬜ L3 |
| nav | nav.md, subnav.md | near-1:1 lift (rewire accordion/drop) | ⬜ L3 |
| select | select.md | near-1:1 lift | ⬜ L3 |
| pagination | pagination.md | near-1:1 lift (prev/next parity decision) | ⬜ L3 |
| input-tag / input-pin / input-range / input-date / input-time | input-*.md | near-1:1 lift | ⬜ L4 |
| calendar | calendar.md | near-1:1 lift | ⬜ L4 |
| keyval | kv.md | near-1:1 lift | ⬜ L4 |
| icon | icon.md | near-1:1 lift | ⬜ L5 |
| lsh | lsh.md | near-1:1 lift | ⬜ L5 |
| rte | rte.md | near-1:1 lift | ⬜ L5 |
| chart | chart.md | near-1:1 lift | ⬜ L5 |
| css-only remainder | button/form/table/card/list/avatar/badge/breadcrumb/label/link/progress/comment/dotnav/placeholder.md | near-1:1 lift (rewire embedded dropdowns) | ⬜ L6 |
| command / divider / toast / tag | — (no legacy page) | minimal facts-driven demos | ⬜ L6 |
| leader / spinner | skipped pages | minimal facts-driven demos | ⬜ L6 |

**Phase 1 gate:** `pnpm docs:release` passes, `manifest.validated` is `true`, the review in Step 1.8 is complete, and every recipe is rebuilt from the corpus with static checks green (Step 1.9). The runtime audit moves to Phase 2: every recipe executed in Astro, reported recipe + framework bugs fixed.

---

### Phase 2 — Sync and build the website (`0build.dev`)

#### Step 2.1 — Sync

**Tasks**
1. `sync-docs.ts` and `sync-check.ts` per §2.2.
2. Run the first sync and commit `src/data/0build/` and the synced `public/` files.

**Acceptance**
- Running `sync:docs` twice produces no diff.
- It refuses an unvalidated bundle, a hash mismatch, and (with `--release`) a `dirty` bundle.
- It deletes only files that the previous manifest listed.

#### Step 2.2 — Page template  ✋ You (F)

**Tasks**
1. Astro Content Layer config over `src/data/0build/`.
2. `docs/components/[id].astro` with conditional sections by `kind` (§7.4).
3. `ApiTable.astro`, `RecipeStage.astro` (Preview/Code tabs, Copy, Playground), `recipes.ts`, `playground-url.ts`.
4. `src/docs/guides/[slug].astro`.

**Acceptance**
- Pages for the four pilots render entirely from data.
- **Copy** output equals `code.html` with `data-docs-only` elements removed.
- No documentation text exists in any `.astro` file.

*Your checkpoint:* open two or three pages in the browser.

#### Step 2.3 — Test bed and page chrome

**Tasks**
1. `ResizableFrame.astro` and `preview/[component]/[recipe].astro` with theme sync to `<z-lsh>`.
2. Sidebar generated from `registry.json`.
3. Copy Markdown button, `<link rel="alternate" type="text/markdown">`, version label from the manifest.
4. Optional `Accept: text/markdown` rewrite if the host supports it.

**Acceptance**
- The light/dark toggle updates both inline and iframe previews.
- Every `/docs/components/<id>.md` URL serves its file.

#### Step 2.4 — Full rollout and cutover  ✋ You (G)

**Tasks**
1. Confirm every component renders.
2. Delete the legacy `.mdx` component pages after parity is confirmed. Add redirects if URLs changed.
3. `astro build` passes.

**Acceptance**
- No hand-written component pages remain.
- `sync:check` is clean.
- You review and deploy.

**Phase 2 gate:** every component page and every `.md` / `llms*.txt` URL is generated from the bundle.

---

### Later (not phases)

1. **Token-budget tuning:** measure `.md` token budgets and tune the compact layer (compact variants and section shards ship in Step 1.7).
2. **MCP server:** a small local package in `0build` with `list_components`, `get_component_docs`, `get_component_examples`, and `search_css_variables`, reading `registry/kit/data/registry.json`.
3. **Visual/a11y regression:** Playwright over every `/preview/*` route, plus keyboard-map assertions from `keyboard[]`. The recipe smoke layer ships earlier, in Step 1.9 (manual `docs:verify`); this item adds visual and a11y coverage on the website routes.
4. **Theme builder integration:** `play.0build.dev/theme-builder` reads `registry.json#cssVars` (with `scope` and `description`) to build its controls.

---

## 11. Definition of Done (whole system)

- Adding a new `@property`, `$cls` key, i18n key, icon, event, method, or public CSS variable in `0build` **fails `pnpm docs:validate`** until its description is added to the overrides file.
- Removing or renaming any of those fails validation until the override (and any recipe using it) is updated.
- Every component page, `.md` file, `llms*.txt` bundle, registry JSON, and VS Code data file is generated from JSON + `.html` files.
- `0build.dev` contains no documentation content: only synced data and rendering code.
- No hand-authored MDX component pages exist.
- Child-content contracts (such as `z-cmd`'s `<select data-fn="data-source">` options), micro-syntax tokens (such as `shortcut`), and ARIA roles are extracted or validated, never left as unchecked prose.
- Every synced bundle records its version and commit in `manifest.json`, and `sync:check` warns when the site is behind `0build`.
- Because API changes are infrequent, the maintenance loop is: change the source, run `pnpm docs:todo`, let AI draft only the listed items, review, `pnpm docs:release`, `pnpm sync:docs`, commit.