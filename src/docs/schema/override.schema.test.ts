import assert from 'node:assert/strict';
import { test } from 'node:test';

import { OverrideSchema, SharedOverrideSchema } from './override.schema.ts';

// §4.12 calendar overrides
const calendarOverride = {
  $schema: '../schema/override.v1.json',
  id: 'calendar',
  title: 'Calendar',
  category: 'inputs',
  summary:
    'Accessible date grid with keyboard navigation, month/year jumper, marked dates, and i18n/icon overrides.',
  sources: {
    ts: 'src/js/hwc/calendar.ts',
    css: ['src/css/components/datepicker.css'],
    cssSelectors: ['.z-cal', '.z-cal-*'],
  },
  descriptions: {
    attributes: {
      jumpable: 'Replaces prev/next buttons with a month dropdown and 4-digit year input.',
    },
    parts: { 'host-inner': 'Outer calendar wrapper. Default target when no key is given.' },
    i18n: { 'prev-month': 'Accessible label of the previous-month button.' },
    icons: { 'chevron-left': 'Icon on the previous-month button.' },
    events: { 'z-calendar:change': 'Fired when the selected date changes.' },
    methods: {},
    dataHooks: { 'data-iso': 'ISO timestamp bound to each day button.' },
    cssClasses: { '.z-cal-divider': 'Adds a divider line between week rows.' },
    cssVars: { '--z-cal-cell-size': 'Width and height of each day cell.' },
  },
  roleOverrides: { cssClasses: { '.z-cal-oom': 'state' } },
  syntaxOverrides: { cssVars: { '--z-cal-cell-size': '<length>' } },
  keyboard: [],
  notes: [
    'Dates are parsed and emitted in UTC (`YYYY-MM-DD`) to prevent timezone off-by-one shifts.',
  ],
  related: ['datepicker', 'input-time'],
};

// §4.12 command excerpt (child content paths, tokens, accessibility notes)
const commandOverride = {
  id: 'command',
  title: 'Command',
  category: 'overlays',
  summary:
    'Lazy-mounted modal command palette with live search, grouped actions, descriptions, and keycap hints.',
  descriptions: {
    attributes: {
      placeholder: 'Overrides the default search placeholder from `i18n`.',
      shortcut: 'Global keyboard shortcut that toggles the palette.',
      icon: 'Icon key that replaces the default `search` icon.',
      'prevent-close': 'Keeps the palette open after an item is selected.',
      'no-footer': 'Hides the keyboard hint and close bar.',
    },
    children: {
      'data-source': 'Hidden source of commands. Nothing is rendered until the palette opens.',
      'data-source>optgroup': 'Groups commands under a header.',
      'data-source>optgroup@label': 'Group header text.',
      'data-source>optgroup>option@data-kbd': 'Shortcut hint on the right.',
      'icons>svg@data-key': 'Icon key referenced by `data-icon` or the `icon` attribute.',
    },
    aria: {
      dialog: 'Modal dialog container.',
      'search-input': 'Search field that drives the listbox.',
    },
  },
  attributeTokens: {
    shortcut: [{ token: 'mod', aliases: [], meaning: '⌘ on macOS/iOS, Ctrl on Windows/Linux.' }],
  },
  accessibilityNotes: [
    'Disabled options receive `aria-disabled="true"` and are skipped by arrow-key navigation.',
  ],
  keyboard: [
    {
      keys: ['ArrowDown', 'ArrowUp'],
      action: 'Move to the next / previous enabled item, wrapping at the ends.',
    },
    { keys: ['Home', 'End'], action: 'Jump to the first / last enabled item.' },
    { keys: ['Enter'], action: 'Select the active item (`z-cmd:select`).' },
    { keys: ['Escape'], action: 'Close and restore focus to the opener.' },
  ],
};

// §4.12 shared base descriptions
const sharedDialog = {
  base: 'Dialog',
  descriptions: {
    attributes: {
      open: 'Opens the dialog on first render.',
      center: 'Vertically centers the panel.',
      'no-esc-close': 'Disables closing with the Esc key.',
      unmount: 'Removes the rendered DOM after closing.',
    },
    events: {
      'before-show': 'Fires before opening. Call `preventDefault()` to abort.',
      shown: 'Fires after the open transition completes.',
    },
    methods: {
      show: 'Opens the dialog.',
      hide: 'Closes the dialog.',
      toggle: 'Opens the dialog if closed, otherwise closes it.',
    },
  },
};

test('§4.12 calendar override', () => {
  const result = OverrideSchema.safeParse(calendarOverride);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('§4.12 command override excerpt', () => {
  const result = OverrideSchema.safeParse(commandOverride);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('§4.12 shared base override', () => {
  assert.ok(SharedOverrideSchema.safeParse(sharedDialog).success);
});

test('override descriptions must be strings', () => {
  const bad = {
    ...calendarOverride,
    descriptions: { attributes: { jumpable: 42 } },
  };
  assert.ok(!OverrideSchema.safeParse(bad).success);
});

test('override rejects unknown css class role', () => {
  const bad = {
    ...calendarOverride,
    roleOverrides: { cssClasses: { '.z-cal-oom': 'widget' } },
  };
  assert.ok(!OverrideSchema.safeParse(bad).success);
});

test('shared override requires base', () => {
  const { base: _base, ...noBase } = sharedDialog;
  assert.ok(!SharedOverrideSchema.safeParse(noBase).success);
});
