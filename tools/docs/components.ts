export interface ComponentSource {
  id: string;
  ts: string | null;
  css: string[];
  cssSelectors: string[];
}

export const components: ComponentSource[] = [
  {
    id: 'accordion',
    ts: 'src/js/controllers/components/accordion.ts',
    css: ['src/css/kit-components/accordion.css'],
    cssSelectors: ['.z-accordion', '.z-accordion-*'],
  },
  {
    id: 'button',
    ts: null,
    css: ['src/css/kit-components/button.css'],
    cssSelectors: ['.z-button', '.z-button-*'],
  },
  {
    id: 'calendar',
    ts: 'src/js/hwc/components/calendar.ts',
    css: ['src/css/kit-components/date.css'],
    cssSelectors: ['.z-cal', '.z-cal-*'],
  },
  {
    id: 'command',
    ts: 'src/js/hwc/components/cmd.ts',
    css: ['src/css/kit-components/cmd.css'],
    cssSelectors: ['.z-cmd', '.z-cmd-*'],
  },
  {
    id: 'avatar',
    ts: null,
    css: ['src/css/kit-components/avatar.css'],
    cssSelectors: ['.z-avatar', '.z-avatar-*'],
  },
  {
    id: 'badge',
    ts: null,
    css: ['src/css/kit-components/badge.css'],
    cssSelectors: ['.z-badge', '.z-badge-*'],
  },
  {
    id: 'breadcrumb',
    ts: null,
    css: ['src/css/kit-components/breadcrumb.css'],
    cssSelectors: ['.z-breadcrumb', '.z-breadcrumb-*'],
  },
  {
    id: 'card',
    ts: null,
    css: ['src/css/kit-components/card.css'],
    cssSelectors: ['.z-card', '.z-card-*'],
  },
  {
    id: 'label',
    ts: null,
    css: ['src/css/kit-components/label.css'],
    cssSelectors: ['.z-label', '.z-label-*'],
  },
  {
    id: 'divider',
    ts: null,
    css: ['src/css/kit-components/divider.css'],
    cssSelectors: ['.z-divider', '.z-divider-*', '.z-hr'],
  },
  {
    id: 'link',
    ts: null,
    css: ['src/css/kit-components/link.css'],
    cssSelectors: ['.z-link', '.z-link-*'],
  },
  {
    id: 'list',
    ts: null,
    css: ['src/css/kit-components/list.css'],
    cssSelectors: ['.z-list', '.z-list-*'],
  },
  {
    id: 'progress',
    ts: null,
    css: ['src/css/kit-components/progress.css'],
    cssSelectors: ['.z-progress', '.z-progress-*'],
  },
  {
    id: 'table',
    ts: null,
    css: ['src/css/kit-components/table.css'],
    cssSelectors: ['.z-table', '.z-table-*'],
  },
];
