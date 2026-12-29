// The desktop/web renderer exposes Unistyles variables. All contributed dark
// themes share pluginDark, so check the palette too, including on a live switch.
const enabled = ':not(:disabled, [aria-disabled="true"], [aria-busy="true"], [data-menu-disabled="true"])';
const selected = ':is([aria-expanded="true"], [aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [data-state="open"], [data-owl-open], [data-highlighted="true"])';
const button = ':is(button, [role="button"])';
const pill = `[data-testid="composer-track-scroll"] ${button}:not([data-testid="composer-diff-stat-pill"])${enabled}`;
const toolbar = `:is([data-testid="agent-controls-toolbar"] ${button}, [data-testid="message-input-attach-button"])${enabled}`;
// Paseo has no test ID for the regular send action. Prefer the exposed
// action names, and accept either submit glyph for other locales. React
// Native Web may wrap the SVG or change how its paths are serialized.
const send = `[data-testid="message-input-root"] ${button}:is(
  [aria-label="메시지 보내기"], [aria-label="메시지 대기열에 추가"],
  [aria-label="보내고 지시 추가"], [aria-label="보내고 중단"],
  [aria-label="Send message"], [aria-label="Queue message"],
  [aria-label="Send and steer"], [aria-label="Send and interrupt"],
  :has(svg path[d="M12 19V5"], svg path[d="M20 4v7a4 4 0 0 1-4 4H4"])
)`;
const popup = '[data-testid="combobox-desktop-container"]';
const option = `:is([data-model-browser-row="true"], ${popup} [role="option"])${enabled}`;
const menu = `[data-menu-item="true"]${enabled}`;
const workspace = `[data-testid^="sidebar-workspace-row-"]${enabled}`;

// GenUI renders inline colors through React Native Web. Match the fill only,
// never a blue label, a link, a destructive button or an arbitrary border.
const primary = `${button}:is(
  [style*="background-color: rgb(130, 170, 255)"],
  [style*="background-color: var(--colors-accent)"],
  [style*="background-color: #82aaff" i]
)`;
// GenUI's secondary actions have the same small radius and an explicit border.
// Leave other surface2 controls, including the stepper and media tools, alone.
const secondary = `${button}:is(
  [style*="border-radius: 8px"], [style*="border-top-left-radius: 8px"]
):is(
  [style*="padding-left: 12px"], [style*="padding: 7px 12px"]
):is(
  [style*="background-color: rgb(11, 37, 58)"], [style*="background-color: var(--colors-surface2)"]
)${enabled}`;
const controls = `:is(${pill}, ${secondary}, ${toolbar})`;
const neutralStroke = 'svg:is([stroke="#89A4BB" i], [stroke="#D6DEEB" i], [stroke="var(--colors-foreground-muted)"], [stroke="var(--colors-foreground)"])';
const label = ':is([dir="auto"], span, svg)';
const white = `
  color: #fff !important;
  --colors-foreground: #fff;
  --colors-foreground-muted: #fff;
`;
const activePill = `
  ${white}
  background-color: #0E293F !important;
  border-color: #385974 !important;
`;
const highlight = `
  ${white}
  --colors-foreground-sidebar-hover: #fff;
  --colors-foreground-sidebar-selected: #fff;
`;

// Keep the model description and checkmark at their original contrast.
// The picker can mark the provider and the model active at the same time.
const optionHighlight = `
  --colors-foreground: #fff;
  background-color: #0B253A !important;
`;

export const buttonStyles = `
@container style(--colors-surface0: #011627) and (style(--colors-accent: #82AAFF) or style(--colors-accent: #82aaff)) {
  :root.pluginDark body {
    ${send} {
      --colors-accent-foreground: #fff;
      & > div {
        background-color: #6546A3 !important;
        box-shadow: inset 0 0 0 1px #896CCC;
      }
      & svg, & svg path { color: white !important; stroke: white !important; }
    }
    ${primary} {
      ${white}
      background-color: #6546A3 !important;
      border-color: #896CCC !important;
      --colors-accent-foreground: #fff;
    }
    ${primary} ${label} { color: #fff !important; }
    ${primary} svg:is([stroke="#011627"], [stroke="var(--colors-accent-foreground)"]) {
      stroke: currentColor !important;
    }
    ${controls}:is(:active, :focus-visible, ${selected}) ${neutralStroke} {
      stroke: #fff !important;
    }

    @media (hover: hover) {
      ${send}${enabled}:hover > div, ${primary}${enabled}:hover { background-color: #7956BA !important; }
      ${controls}:hover { ${activePill} }
      ${controls}:hover ${label} { color: #fff !important; }
      ${controls}:hover ${neutralStroke} { stroke: #fff !important; }
      ${toolbar}:hover svg[stroke]:not([stroke="none"]) { stroke: white !important; }
      ${option}:hover { ${optionHighlight} }
      ${menu}:hover, ${workspace}:hover { ${highlight} }
    }

    ${option}:is(:focus-visible, [data-active="true"], [data-owl-current], [aria-selected="true"]) {
      ${optionHighlight}
    }
    ${option}[aria-selected="true"] { background-color: #112F48 !important; }
    ${controls}:is(:focus-visible, :active, ${selected}) { ${activePill} }
    ${controls}:is(:focus-visible, :active, ${selected}) ${label} { color: #fff !important; }
    ${controls}${selected} {
      background-color: #112F48 !important;
      border-color: #41627E !important;
    }
    ${toolbar}:is(:active, :focus-visible, ${selected}) svg[stroke]:not([stroke="none"]) {
      stroke: white !important;
    }

    ${controls}:active { background-color: #143450 !important; }
    ${send}${enabled}:active > div, ${primary}${enabled}:active {
      background-color: #513687 !important;
    }
    ${menu}:is(:focus, :active, ${selected}), ${workspace}:is(:focus-visible, ${selected}) {
      ${highlight}
    }
    ${send}${enabled}:focus-visible > div, ${primary}${enabled}:focus-visible, ${controls}:focus-visible {
      outline: 1px solid #89A4BB !important;
      outline-offset: -3px;
    }
    /* Never animate a theme swap, menu opening or plugin reload. */
    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
      ${send}${enabled}:hover > div, ${controls}:hover:not(${selected}), ${primary}${enabled}:hover {
        transition: background-color 140ms ease, border-color 140ms ease;
      }
      ${controls}:hover:not(${selected}) ${label} { transition: color 120ms ease; }
    }
  }
}`;

// Paseo 0.23 moves focus into the picker and omits aria-expanded on the
// model/effort/mode triggers. Observe only the open picker, never the messages.
function watchPicker(doc: Document) {
  const win = doc.defaultView!;
  let last: Element | null = null;
  let open: Element | null = null;
  let current: Element | null = null;
  let panel: Element | null = null;
  const sync = () => {
    const id = panel?.getAttribute("aria-activedescendant") ||
      panel?.querySelector("[aria-activedescendant]")?.getAttribute("aria-activedescendant");
    const row = id ? doc.getElementById(id) : null;
    current?.removeAttribute("data-owl-current");
    current = row && panel?.contains(row) ? row : null;
    current?.setAttribute("data-owl-current", "");
  };
  const observer = new win.MutationObserver(sync);
  function close() {
    observer.disconnect();
    current?.removeAttribute("data-owl-current");
    open?.removeAttribute("data-owl-open");
    current = open = panel = null;
  }
  function remember(event: Event) {
    const target = event.target;
    if (!(target instanceof win.Element) || target.closest(popup)) return;
    last = target.closest(toolbar);
  }
  function focus(event: Event) {
    const target = event.target;
    if (!(target instanceof win.Element)) return;
    const next = target.closest(popup);
    if (next === panel && next) return;
    close();
    if (!next) return remember(event);
    panel = next;
    const theme = win.getComputedStyle(doc.documentElement);
    if (theme.getPropertyValue("--colors-surface0").trim() !== "#011627") {
      close();
      return;
    }
    const model = !!next.querySelector('[data-testid="model-picker"]');
    const mode = !!next.querySelector('[data-testid="mode-search-input"]');
    const testID = model ? "combined-model-selector" : mode ? "mode-control" : null;
    if (testID) {
      const triggers = doc.querySelectorAll(`[data-testid="agent-controls-toolbar"] [data-testid="${testID}"]`);
      open = triggers.length === 1 ? triggers[0] : last?.getAttribute("data-testid") === testID ? last : null;
    } else if (last?.isConnected && last.matches(toolbar)) {
      open = last;
    }
    last = null;
    open?.setAttribute("data-owl-open", "");
    sync();
    observer.observe(next, { subtree: true, attributes: true, attributeFilter: ["aria-activedescendant"] });
  }
  function blur() {
    if (panel) win.queueMicrotask(() => {
      if (panel && !panel.contains(doc.activeElement)) close();
    });
  }
  doc.addEventListener("pointerdown", remember, { capture: true });
  doc.addEventListener("focusin", focus, { capture: true });
  doc.addEventListener("focusout", blur, { capture: true });
  return () => {
    doc.removeEventListener("pointerdown", remember, { capture: true });
    doc.removeEventListener("focusin", focus, { capture: true });
    doc.removeEventListener("focusout", blur, { capture: true });
    close();
  };
}

// Each connected host may load its own client bundle in this window.
// Share the picker listeners so only the last host clears an open menu.
const pickerKey = Symbol.for("paseo-night-owl.picker.v1");
type PickerDocument = Document & {
  [pickerKey]?: { users: number; stop: () => void };
};

function retainPicker(doc: PickerDocument) {
  if (!doc.defaultView?.MutationObserver) return;
  const picker = doc[pickerKey] ??= { users: 0, stop: watchPicker(doc) };
  picker.users++;
  return () => {
    if (--picker.users === 0) {
      picker.stop();
      delete doc[pickerKey];
    }
  };
}

export function installInteractions() {
  if (typeof document === "undefined" || !document.head) return () => {};
  const style = document.createElement("style");
  style.textContent = buttonStyles;
  document.head.appendChild(style);
  const release = retainPicker(document);
  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    release?.();
    style.remove();
  };
}
