import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  AccessibilitySchema,
  AttributeSchema,
  ChildContentSchema,
  ComponentRecordSchema,
  CssClassSchema,
  CssVarSchema,
  DataHookSchema,
  EventSchema,
  I18nKeySchema,
  IconKeySchema,
  KeyboardEntrySchema,
  MethodSchema,
  PartsSchema,
} from './component.schema.ts';

// §4.2 attributes
const markedDates = {
  name: 'marked-dates',
  property: 'markedDates',
  type: 'string',
  values: null,
  tokens: null,
  default: '""',
  reflect: true,
  from: 'BaseCalendarMixin',
  description: 'Comma-separated ISO dates (YYYY-MM-DD) rendered with an indicator dot.',
};

const shortcut = {
  name: 'shortcut',
  property: 'shortcut',
  type: 'string',
  values: null,
  tokens: [
    { token: 'mod', aliases: [], meaning: '⌘ on macOS/iOS, Ctrl on Windows/Linux.' },
    { token: 'ctrl', aliases: ['control'], meaning: 'Ctrl modifier.' },
    { token: 'meta', aliases: ['cmd'], meaning: '⌘ / Windows key modifier.' },
    { token: 'alt', aliases: ['option'], meaning: 'Alt / Option modifier.' },
    { token: 'shift', aliases: [], meaning: 'Shift modifier.' },
  ],
  default: '""',
  reflect: true,
  from: 'Cmd',
  description: 'Global keyboard shortcut that toggles the palette, e.g. `mod+k` or `/`.',
};

// §4.3 parts
const parts = {
  defaultClsTarget: 'host-inner',
  defaultStlTarget: 'host-inner',
  items: [
    {
      key: 'host-inner',
      defaultCls: 'z-cal',
      supportsCls: true,
      supportsStl: true,
      foundIn: ['$cls', 'render'],
      description: 'Outer calendar wrapper. Default target when no key is given.',
    },
    {
      key: 'day-marked',
      defaultCls: 'z-cal-marked',
      supportsCls: true,
      supportsStl: false,
      foundIn: ['$cls'],
      description: 'Cell wrapper for dates listed in `marked-dates`.',
    },
    {
      key: 'grid',
      defaultCls: '',
      supportsCls: true,
      supportsStl: true,
      foundIn: ['render'],
      description: 'Element that lays out the weekday header and week rows.',
    },
  ],
};

// §4.4 i18n
const i18nKey = {
  key: 'prev-month',
  default: 'Previous month',
  placeholders: [],
  usedIn: ['previous-button'],
  description: 'Accessible label (aria-label) of the previous-month button.',
};

// §4.5 icons
const iconKey = {
  key: 'search',
  usedIn: ['search-icon'],
  builtin: true,
  configuredBy: 'icon',
  description: 'Icon in the search field. Replace it by setting the `icon` attribute to another key.',
};

// §4.6 events
const event = {
  name: 'z-calendar:change',
  cancelable: false,
  bubbles: true,
  detail: {
    type: '{ value: string }',
    fields: [{ name: 'value', type: 'string', description: 'Selected date (YYYY-MM-DD, UTC).' }],
  },
  description: 'Fired when the selected date changes via click, keyboard, or API.',
};

// §4.7 methods
const method = {
  name: 'open',
  params: [{ name: 'target', type: 'number | HTMLElement', optional: false, default: null }],
  returns: 'void',
  static: false,
  description: 'Opens the given item.',
};

// §4.8 data hooks
const dataHook = {
  attribute: 'data-accordion-item',
  values: ['open-all', 'close-all', 'next', 'previous', '<target>'],
  appliesTo: 'descendant',
  selector: 'button, a',
  role: 'trigger',
  description: 'Turns the element into an accordion control.',
};

const externalTrigger = {
  attribute: 'data-toggle',
  values: ['#<id>'],
  appliesTo: 'external-trigger',
  selector: 'button, a',
  role: 'trigger',
  from: 'Dialog',
  description:
    'Clicking the element toggles the component whose `id` matches. `data-open` opens it without toggling.',
};

// §4.8b child content contract
const children = [
  {
    id: 'data-source',
    selector: 'select[data-fn="data-source"]',
    element: 'select',
    required: true,
    description: 'Hidden source of commands. Nothing is rendered until the palette opens.',
    attributes: [
      {
        name: 'data-fn',
        required: true,
        values: ['data-source'],
        description: 'Marks the element as the data source.',
      },
      {
        name: 'hidden',
        required: true,
        type: 'boolean',
        description: 'Keeps the source out of the visible page.',
      },
    ],
    children: [
      {
        element: 'optgroup',
        repeatable: true,
        description:
          'Groups commands under a header and inserts a separator before later groups.',
        attributes: [
          { name: 'label', type: 'string', required: true, description: 'Group header text.' },
          {
            name: 'disabled',
            type: 'boolean',
            required: false,
            description: 'Makes the group non-selectable and skipped by keyboard navigation.',
          },
        ],
        children: [
          {
            element: 'option',
            repeatable: true,
            description: 'One command.',
            attributes: [
              {
                name: 'value',
                type: 'string',
                required: true,
                description: 'Command identifier emitted in `event.detail.value`.',
              },
              {
                name: 'data-description',
                type: 'string',
                required: false,
                description: 'Muted secondary text; also used in search matching.',
              },
              {
                name: 'data-keywords',
                type: 'comma-separated string',
                required: false,
                description: 'Extra search terms.',
              },
              {
                name: 'data-icon',
                type: 'icon key',
                required: false,
                description: 'Icon key resolved through `$icons`.',
              },
              {
                name: 'data-kbd',
                type: 'string',
                required: false,
                description:
                  'Shortcut hint on the right. `⌘+K` renders multiple keys; `G S` renders spaced keycaps.',
              },
              {
                name: 'disabled',
                type: 'boolean',
                required: false,
                description: 'Non-selectable; skipped by keyboard navigation.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'icons',
    selector: 'template[data-fn="icons"]',
    element: 'template',
    required: false,
    description: 'Instance-level icon repository.',
    attributes: [
      {
        name: 'data-fn',
        required: true,
        values: ['icons'],
        description: 'Marks the template as an icon source.',
      },
    ],
    children: [
      {
        element: 'svg',
        repeatable: true,
        description: 'One icon.',
        attributes: [
          {
            name: 'data-key',
            type: 'string',
            required: true,
            description: 'Icon key referenced by `data-icon` or the `icon` attribute.',
          },
        ],
      },
    ],
  },
];

// §4.9 css classes
const cssClass = {
  class: '.z-cal-divider',
  role: 'modifier',
  appliesTo: '.z-cal',
  description: 'Adds a divider line between week rows.',
};

// §4.10 css variables
const cssVar = {
  name: '--z-cal-cell-size',
  default: '2.5rem',
  scope: '.z-cal',
  kind: 'base',
  syntax: '<length>',
  affects: ['width', 'height', 'max-width'],
  description: "Width and height of each day cell. Also drives the calendar's max width (`× 7`).",
  file: 'src/css/components/datepicker.css',
};

// §4.11 keyboard
const keyboardEntry = {
  keys: ['ArrowLeft', 'ArrowRight'],
  action: 'Move focus to the previous / next enabled day.',
  when: 'Focus is on a day',
};

// §4.11b accessibility
const accessibility = {
  aria: [
    {
      part: 'dialog',
      attributes: [
        { name: 'role', value: 'dialog' },
        { name: 'aria-modal', value: 'true' },
      ],
      description: 'Modal dialog container.',
    },
    {
      part: 'search-input',
      attributes: [
        { name: 'role', value: 'combobox' },
        { name: 'aria-autocomplete', value: 'list' },
        { name: 'aria-controls', value: 'dynamic' },
      ],
      description: 'Search field that drives the listbox.',
    },
    {
      part: 'list',
      attributes: [{ name: 'role', value: 'listbox' }],
      description: 'Option list; the active option is announced via `aria-activedescendant`.',
    },
    {
      part: 'empty',
      attributes: [
        { name: 'role', value: 'status' },
        { name: 'aria-live', value: 'polite' },
      ],
      description: 'Announces the empty message when no command matches.',
    },
  ],
  notes: [
    'Disabled options receive `aria-disabled="true"` and are skipped by arrow-key navigation.',
  ],
};

// §4.1 compiled component record (empty sections as in the plan example)
const record = {
  $schema: 'https://0build.dev/schema/component.v1.json',
  schemaVersion: 1,
  id: 'calendar',
  title: 'Calendar',
  category: 'inputs',
  kind: 'hwc',
  tag: 'z-calendar',
  summary:
    'Accessible date grid with keyboard navigation, month/year jumper, marked dates, and i18n/icon overrides.',
  inherits: ['BaseCalendarMixin', 'InputMixin', 'Hwc'],
  sources: {
    ts: 'src/js/hwc/calendar.ts',
    css: ['src/css/components/datepicker.css'],
    cssSelectors: ['.z-cal', '.z-cal-*'],
  },
  attributes: [],
  parts: { defaultClsTarget: null, defaultStlTarget: null, items: [] },
  i18n: [],
  icons: [],
  events: [],
  methods: [],
  dataHooks: [],
  children: [],
  cssClasses: [],
  cssVars: [],
  keyboard: [],
  accessibility: { aria: [], notes: [] },
  notes: [],
  related: ['datepicker', 'input-time'],
};

test('§4.1 compiled component record', () => {
  assert.ok(ComponentRecordSchema.safeParse(record).success);
});

test('§4.1 sources accept a singleton behavior source', () => {
  const withSingleton = {
    ...record,
    kind: 'css',
    tag: null,
    sources: {
      ts: null,
      css: ['src/css/components/alert.css'],
      cssSelectors: ['.z-alert', '.z-alert-*'],
      singleton: { file: 'src/js/singletons/close.ts', scope: '.z-alert' },
    },
  };
  assert.ok(ComponentRecordSchema.safeParse(withSingleton).success);

  const withApi = {
    ...withSingleton,
    sources: {
      ...withSingleton.sources,
      singleton: { file: 'src/js/singletons/toast.ts', scope: '.z-toast', api: 'ZToast' },
    },
  };
  assert.ok(ComponentRecordSchema.safeParse(withApi).success);

  const missingScope = {
    ...withSingleton,
    sources: {
      ...withSingleton.sources,
      singleton: { file: 'src/js/singletons/close.ts' },
    },
  };
  assert.ok(!ComponentRecordSchema.safeParse(missingScope).success);
});

test('§4.1 record populated with every §4 example', () => {
  const populated = {
    ...record,
    attributes: [markedDates, shortcut],
    parts,
    i18n: [i18nKey],
    icons: [iconKey],
    events: [event],
    methods: [method],
    dataHooks: [dataHook, externalTrigger],
    children,
    cssClasses: [cssClass],
    cssVars: [cssVar],
    keyboard: [keyboardEntry],
    accessibility,
  };
  const result = ComponentRecordSchema.safeParse(populated);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('§4.2 attributes', () => {
  assert.ok(AttributeSchema.safeParse(markedDates).success);
  assert.ok(AttributeSchema.safeParse(shortcut).success);
});

test('§4.3 parts', () => {
  assert.ok(PartsSchema.safeParse(parts).success);
});

test('§4.4 i18n key', () => {
  assert.ok(I18nKeySchema.safeParse(i18nKey).success);
});

test('§4.5 icon key', () => {
  assert.ok(IconKeySchema.safeParse(iconKey).success);
});

test('§4.6 event', () => {
  assert.ok(EventSchema.safeParse(event).success);
  assert.ok(EventSchema.safeParse({ ...event, detail: null }).success);
  assert.ok(EventSchema.safeParse({ ...event, from: 'Controller' }).success);
});

test('§4.7 method', () => {
  assert.ok(MethodSchema.safeParse(method).success);
  assert.ok(MethodSchema.safeParse({ ...method, from: 'Dialog' }).success);
});

test('attribute default is null when the property has no initializer', () => {
  assert.ok(AttributeSchema.safeParse({ ...markedDates, default: null }).success);
});

test('§4.8 data hooks', () => {
  assert.ok(DataHookSchema.safeParse(dataHook).success);
  assert.ok(DataHookSchema.safeParse(externalTrigger).success);
});

test('§4.8b child content contract', () => {
  for (const child of children) {
    const result = ChildContentSchema.safeParse(child);
    assert.ok(result.success, JSON.stringify(result.error?.issues));
  }
});

test('§4.9 css class', () => {
  assert.ok(CssClassSchema.safeParse(cssClass).success);
});

test('§4.10 css variable has scope and description', () => {
  assert.ok(CssVarSchema.safeParse(cssVar).success);
  const { scope: _scope, ...noScope } = cssVar;
  assert.ok(!CssVarSchema.safeParse(noScope).success);
  const { description: _description, ...noDescription } = cssVar;
  assert.ok(!CssVarSchema.safeParse(noDescription).success);
});

test('§4.11 keyboard entry (when is optional)', () => {
  assert.ok(KeyboardEntrySchema.safeParse(keyboardEntry).success);
  const { when: _when, ...noWhen } = keyboardEntry;
  assert.ok(KeyboardEntrySchema.safeParse(noWhen).success);
});

test('§4.11b accessibility', () => {
  assert.ok(AccessibilitySchema.safeParse(accessibility).success);
});

test('record rejects invalid kind', () => {
  assert.ok(!ComponentRecordSchema.safeParse({ ...record, kind: 'widget' }).success);
});

test('attribute requires a description field', () => {
  const { description: _description, ...noDescription } = markedDates;
  assert.ok(!AttributeSchema.safeParse(noDescription).success);
});

test('css kind record allows null tag and ts source', () => {
  const cssRecord = {
    ...record,
    id: 'button',
    kind: 'css',
    tag: null,
    inherits: [],
    sources: { ts: null, css: ['src/css/components/button.css'], cssSelectors: ['.z-btn'] },
  };
  assert.ok(ComponentRecordSchema.safeParse(cssRecord).success);
});
