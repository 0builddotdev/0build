import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { InputMixin } from '$js/hwc/mixins/input';
import { Hwc } from '$js/hwc/hwc';

export type InputFileRejectReason = 'accept' | 'max-size' | 'max-files' | 'duplicate';

const SIZE_UNITS: Record<string, number> = {
  b: 1,
  kb: 1024,
  mb: 1024 ** 2,
  gb: 1024 ** 3,
};

/** Parses `5mb`, `500 KB`, `1.5gb` or plain bytes. Returns 0 (no limit) when invalid. */
export function parseFileSize(raw: string): number {
  const match = raw
    .trim()
    .toLowerCase()
    .match(/^(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?$/);

  if (!match) {
    return 0;
  }

  return Math.round(parseFloat(match[1]) * SIZE_UNITS[match[2] ?? 'b']);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let i = 0;

  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }

  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[i]}`;
}

/** Same rules as the native `accept` attribute: `.ext`, `type/*` or an exact MIME type. */
export function matchesAccept(file: File, accept: string): boolean {
  const tokens = accept
    .split(',')
    .map(t => t.trim().toLowerCase())
    .filter(Boolean);

  if (tokens.length === 0) {
    return true;
  }

  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();

  return tokens.some(token => {
    if (token.startsWith('.')) {
      return name.endsWith(token);
    }

    if (token.endsWith('/*')) {
      return type.startsWith(token.slice(0, -1));
    }

    return type === token;
  });
}

const fileKey = (f: File) => `${f.name}:${f.size}:${f.lastModified}`;

@customElement('z-input-file')
export class InputFile extends InputMixin(Hwc) {
  protected readonly 'cls-default-element' = 'host-inner';

  protected readonly 'stl-default-element' = 'host-inner';

  protected readonly 'input-event' = 'z-input-file:input';

  protected readonly 'reject-event' = 'z-input-file:reject';

  @property({ type: Boolean })
  multiple = false;

  @property({ type: String })
  accept = '';

  @property({ type: String, attribute: 'max-size' })
  'max-size' = '';

  @property({ type: Number, attribute: 'max-files' })
  'max-files' = 0;

  @state()
  protected $cls: Record<string, string> = {
    'host-inner': '',
    /** Classes added to the dropzone while files are dragged over it (headless: none by default). */
    dragover: '',
  };

  private readonly defaultI18n = {
    remove: 'Remove {name}',
    browse: 'Choose files',
  };

  private $files: File[] = [];

  private previewUrls = new Map<File, string>();

  private itemTemplate: HTMLTemplateElement | null = null;

  private dragDepth = 0;

  private boundFormReset = () => this.clear();

  private formEl: HTMLFormElement | null = null;

  /** The selected files, in order. */
  get files(): File[] {
    return [...this.$files];
  }

  protected get $value(): string[] {
    return this.$files.map(f => f.name);
  }

  protected get $text(): string {
    return this.$value.join(', ');
  }

  protected initializeValue(): void {
    this.itemTemplate = this.querySelector(':scope > template[data-fn="item"]');
  }

  disconnectedCallback(): void {
    this.formEl?.removeEventListener('reset', this.boundFormReset);
    this.formEl = null;
    this.revokeAll();
    super.disconnectedCallback();
  }

  protected firstUpdated(changed: PropertyValues): void {
    super.firstUpdated(changed);

    this.formEl = this.nativeInput?.form ?? null;
    this.formEl?.addEventListener('reset', this.boundFormReset);

    this.decorateHooks();
    this.renderList();
  }

  private get nativeInput(): HTMLInputElement | null {
    return this.querySelector<HTMLInputElement>(':scope [data-part="native"]');
  }

  private get hostInner(): HTMLElement | null {
    return this.querySelector<HTMLElement>(':scope > [data-host-inner]');
  }

  /** A dropzone with no separate browse button acts as the button itself. */
  private get dropzoneIsTrigger(): boolean {
    const inner = this.hostInner;

    return !!inner && !inner.querySelector('[data-browse]');
  }

  private get dropzone(): HTMLElement | null {
    const inner = this.hostInner;

    return inner?.querySelector<HTMLElement>('[data-dropzone]') ?? inner;
  }

  private decorateHooks(): void {
    const zone = this.dropzone;

    if (zone && this.dropzoneIsTrigger && zone !== this.hostInner) {
      if (!zone.matches('button, a[href], input') && !zone.hasAttribute('tabindex')) {
        zone.setAttribute('tabindex', '0');
      }

      if (!zone.hasAttribute('role')) {
        zone.setAttribute('role', 'button');
      }

      if (!zone.hasAttribute('aria-label') && !zone.textContent?.trim()) {
        zone.setAttribute('aria-label', this.getI18nText('browse', this.defaultI18n));
      }
    }

    this.syncDisabled();
  }

  private syncDisabled(): void {
    const inner = this.hostInner;

    if (!inner) {
      return;
    }

    inner.querySelectorAll<HTMLElement>('[data-browse], [data-remove]').forEach(el => {
      if ('disabled' in el) {
        (el as HTMLButtonElement).disabled = this.disabled;
      } else {
        el.setAttribute('aria-disabled', String(this.disabled));
      }
    });
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    if (changed.has('disabled') && this.hasUpdated) {
      this.syncDisabled();
    }
  }

  /** Opens the native file picker. */
  browse(): void {
    if (!this.disabled) {
      this.nativeInput?.click();
    }
  }

  /** Adds files as if they were picked or dropped; invalid ones are rejected. */
  addFiles(incoming: Iterable<File>): void {
    if (this.disabled) {
      return;
    }

    const list = Array.from(incoming);
    const maxSize = parseFileSize(this['max-size']);
    const limit = this.multiple ? this['max-files'] || Infinity : 1;
    const next = this.multiple ? [...this.$files] : [];
    const keys = new Set(next.map(fileKey));
    let changed = !this.multiple && this.$files.length > 0 && list.length > 0;

    for (const file of list) {
      if (this.accept && !matchesAccept(file, this.accept)) {
        this.reject(file, 'accept');
        continue;
      }

      if (maxSize && file.size > maxSize) {
        this.reject(file, 'max-size');
        continue;
      }

      if (keys.has(fileKey(file))) {
        this.reject(file, 'duplicate');
        continue;
      }

      if (next.length >= limit) {
        this.reject(file, 'max-files');
        continue;
      }

      next.push(file);
      keys.add(fileKey(file));
      changed = true;
    }

    if (!changed) {
      this.syncNative();

      return;
    }

    this.setFiles(next);
  }

  /** Removes the file at `index`. */
  removeAt(index: number): void {
    if (this.disabled || index < 0 || index >= this.$files.length) {
      return;
    }

    const next = [...this.$files];

    next.splice(index, 1);
    this.setFiles(next);
  }

  /** Removes all files. */
  clear(): void {
    if (this.$files.length === 0) {
      return;
    }

    this.setFiles([]);
  }

  private setFiles(next: File[]): void {
    for (const [file, url] of this.previewUrls) {
      if (!next.includes(file)) {
        URL.revokeObjectURL(url);
        this.previewUrls.delete(file);
      }
    }

    this.$files = next;
    this.syncNative();
    this.renderList();
    this.dispatchEvent(
      new CustomEvent(this['input-event'], {
        detail: { files: this.files, value: this.$value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  /** Mirrors the selection into the real `<input type="file">` so plain form posts carry the files. */
  private syncNative(): void {
    const input = this.nativeInput;

    if (!input || typeof DataTransfer === 'undefined') {
      return;
    }

    const dt = new DataTransfer();

    this.$files.forEach(f => dt.items.add(f));
    input.files = dt.files;
  }

  private reject(file: File, reason: InputFileRejectReason): void {
    this.dispatchEvent(
      new CustomEvent(this['reject-event'], {
        detail: { file, reason },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private revokeAll(): void {
    this.previewUrls.forEach(url => URL.revokeObjectURL(url));
    this.previewUrls.clear();
  }

  private previewUrl(file: File): string {
    let url = this.previewUrls.get(file);

    if (!url) {
      url = URL.createObjectURL(file);
      this.previewUrls.set(file, url);
    }

    return url;
  }

  private renderList(): void {
    const inner = this.hostInner;

    if (inner) {
      inner.toggleAttribute('data-has-files', this.$files.length > 0);
      inner.setAttribute('data-count', String(this.$files.length));
    }

    const list = inner?.querySelector<HTMLElement>('[data-list]');

    if (!list || !this.itemTemplate) {
      return;
    }

    const fragment = document.createDocumentFragment();

    this.$files.forEach((file, index) => {
      const content = this.itemTemplate!.content.cloneNode(true) as DocumentFragment;
      const root = content.firstElementChild as HTMLElement | null;

      if (root) {
        root.setAttribute('data-index', String(index));
        root.setAttribute('data-file-type', file.type || 'unknown');
      }

      content.querySelectorAll('[data-name]').forEach(el => (el.textContent = file.name));
      content
        .querySelectorAll('[data-size]')
        .forEach(el => (el.textContent = formatFileSize(file.size)));
      content.querySelectorAll('[data-type]').forEach(el => (el.textContent = file.type));

      content.querySelectorAll<HTMLElement>('[data-preview]').forEach(el => {
        if (file.type.startsWith('image/') && el instanceof HTMLImageElement) {
          el.src = this.previewUrl(file);
          el.alt = el.alt || file.name;
        } else {
          el.hidden = true;
        }
      });

      content.querySelectorAll<HTMLElement>('[data-remove]').forEach(el => {
        if (!el.hasAttribute('aria-label')) {
          el.setAttribute(
            'aria-label',
            this.getI18nText('remove', this.defaultI18n, { name: file.name }),
          );
        }

        if (el instanceof HTMLButtonElement) {
          el.type = 'button';
          el.disabled = this.disabled;
        }
      });

      fragment.appendChild(content);
    });

    list.replaceChildren(fragment);
  }

  // ---- events (delegated on host-inner so they survive template re-renders) ----

  private onClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;

    const remove = target.closest<HTMLElement>('[data-remove]');

    if (remove) {
      e.preventDefault();
      const item = remove.closest<HTMLElement>('[data-index]');

      if (item) {
        this.removeAt(Number(item.dataset.index));
      }

      return;
    }

    if (target.closest('[data-browse]')) {
      e.preventDefault();
      this.browse();

      return;
    }

    if (
      this.dropzoneIsTrigger &&
      target.closest('[data-dropzone]') &&
      !target.closest('[data-list], a, button, input, label')
    ) {
      this.browse();
    }
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== 'Enter' && e.key !== ' ') {
      return;
    }

    const target = e.target as HTMLElement;

    if (this.dropzoneIsTrigger && target.matches('[data-dropzone]')) {
      e.preventDefault();
      this.browse();
    }
  };

  private isFileDrag(e: DragEvent): boolean {
    return !!e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files');
  }

  private setDragover(on: boolean): void {
    const zone = this.dropzone;

    zone?.toggleAttribute('data-dragover', on);
    this.hostInner?.toggleAttribute('data-dragover', on);

    if (zone) {
      this.toggleClasses(zone, this.$cls['dragover'], on);
    }
  }

  private onDragEnter = (e: DragEvent): void => {
    if (this.disabled || !this.isFileDrag(e) || !this.inDropzone(e)) {
      return;
    }

    e.preventDefault();
    this.dragDepth++;
    this.setDragover(true);
  };

  private onDragOver = (e: DragEvent): void => {
    if (this.disabled || !this.isFileDrag(e) || !this.inDropzone(e)) {
      return;
    }

    e.preventDefault();
    e.dataTransfer!.dropEffect = 'copy';
  };

  private onDragLeave = (e: DragEvent): void => {
    if (!this.isFileDrag(e) || !this.inDropzone(e)) {
      return;
    }

    this.dragDepth = Math.max(0, this.dragDepth - 1);

    if (this.dragDepth === 0) {
      this.setDragover(false);
    }
  };

  private onDrop = (e: DragEvent): void => {
    if (!this.isFileDrag(e) || !this.inDropzone(e)) {
      return;
    }

    e.preventDefault();
    this.dragDepth = 0;
    this.setDragover(false);

    if (!this.disabled && e.dataTransfer?.files.length) {
      this.addFiles(e.dataTransfer.files);
    }
  };

  private inDropzone(e: DragEvent): boolean {
    const zone = this.dropzone;

    return !!zone && zone.contains(e.target as Node);
  }

  private onNativeChange = (e: Event): void => {
    e.stopPropagation();
    const input = e.target as HTMLInputElement;
    const picked = Array.from(input.files ?? []);

    // Some browsers clear the input when the picker is cancelled; restore the selection.
    if (picked.length === 0) {
      this.syncNative();

      return;
    }

    this.addFiles(picked);
  };

  render() {
    return html`
      <div
        data-part="host-inner"
        data-host-inner
        class="${this.$cls['host-inner'] || nothing}"
        style=${this.partStyle('host-inner')}
        data-disabled="${this.disabled}"
        @click=${this.onClick}
        @keydown=${this.onKeyDown}
        @dragenter=${this.onDragEnter}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
      >
        ${unsafeHTML(this.$template)}
        <input
          data-part="native"
          type="file"
          tabindex="-1"
          aria-hidden="true"
          style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; overflow: hidden; clip-path: inset(50%);"
          name="${ifDefined(
            this.name ? (this.multiple ? `${this.name}[]` : this.name) : undefined,
          )}"
          form="${ifDefined(this.form || undefined)}"
          accept="${ifDefined(this.accept || undefined)}"
          ?multiple=${this.multiple}
          ?required=${this.required}
          ?disabled=${this.disabled}
          @change=${this.onNativeChange}
          @input=${(e: Event) => e.stopPropagation()}
        />
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'z-input-file': InputFile;
  }
}
