window.zRuntime = window.zRuntime || {};

// Enable per-plugin console diagnostics during development
window.zRuntime.debug = true;

// Pre-generate classes that are not in the initial DOM
window.zRuntime.safelist = [
  'opacity:hover',
  {
    class: 'bg',
    states: [':hover', ':focus-visible'],
    prefixes: ['md', 'lg'],
    dark: true,
  },
];

// Add or override utility rules (applied via @layer)
window.zRuntime.customRules = [
  {
    selector: 'shadow-box',
    properties: 'box-shadow',
    values: ['0 0 0 __size__ __color__'],
    placeholders: {
      __size__: 'shadow-size',
      __color__: 'shadow-color',
    },
    layer: 'utilities',
  },
];
