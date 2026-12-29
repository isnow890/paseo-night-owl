import test from "node:test";
import assert from "node:assert/strict";
import contribute from "../index.client.ts";

const themes = [];
contribute({ addTheme(theme) { themes.push(theme); return () => {}; } });

function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(a, b) {
  const [low, high] = [a, b].map(luminance).sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

test("both themes are registered independently with the VS Code editor colors", () => {
  assert.deepEqual(themes.map(t => [t.id, t.name, t.appearance, t.colors.background, t.colors.foreground]), [
    ["night-owl", "Night Owl", "dark", "#011627", "#D6DEEB"],
    ["light-owl", "Light Owl", "light", "#FBFBFB", "#403F53"],
  ]);
});

test("native actions keep the desktop purple hue with a readable navy arrow", () => {
  const { colors } = themes.find(theme => theme.id === "night-owl");
  assert.equal(colors.accent, "#B495F2");
  assert.equal(colors.ring, "#82AAFF");
  // Paseo uses the app background as the foreground on accent buttons.
  assert.ok(contrast(colors.background, colors.accent) >= 7);
  assert.ok(contrast(colors.surface4, colors.accent) >= 4.5);
});

test("web keeps blue links, purple actions and the same surfaces as native", () => {
  const web = [];
  globalThis.document = {
    head: { appendChild() {} },
    createElement() { return { remove() {} }; },
  };
  try {
    contribute({ addTheme(theme) { web.push(theme); } })();
    assert.deepEqual(web[0].colors, { ...themes[0].colors, accent: "#82AAFF" });
    assert.deepEqual(web[1], themes[1]);
  } finally {
    delete globalThis.document;
  }
});

for (const { name, colors } of themes) {
  test(name + " has readable labels on the workspace, controls and sidebar", () => {
    assert.equal(Object.keys(colors).length, 14);
    for (const value of Object.values(colors)) assert.match(value, /^#[A-F0-9]{6}$/i);
    assert.ok(contrast(colors.background, colors.raised) > 1.03);
    if (name === "Night Owl") {
      // The cards touch in Detailed mode. Keep a subtle tint, not a solid band.
      const cardContrast = contrast(colors.background, colors.raised);
      assert.ok(cardContrast >= 1.05 && cardContrast <= 1.09);
      assert.ok(contrast(colors.raised, colors.border) >= 1.5);
      assert.ok(contrast(colors.raised, colors.control) >= 1.1);
    }
    assert.equal(new Set([colors.sidebar, colors.sidebarHover, colors.sidebarSelected]).size, 3);
    for (const surface of ["background", "raised", "control", "surface3", "sidebar", "sidebarHover", "sidebarSelected"]) {
      for (const text of ["foreground", "mutedForeground", "foregroundExtraMuted", "accent"]) {
        const ratio = contrast(colors[text], colors[surface]);
        assert.ok(ratio >= 4.5, [surface, text, ratio].join(" "));
      }
      assert.ok(contrast(colors.ring, colors[surface]) >= 3);
    }
  });
}

test("Night Owl action labels remain readable while hovering, pressing and selecting", async () => {
  const { buttonStyles } = await import("../client/interactions.ts");
  const fills = Array.from(buttonStyles.matchAll(/background-color: (#[0-9A-F]{6}) !important/gi), m => m[1]);
  assert.ok(fills.includes("#6546A3"));
  assert.ok(fills.includes("#112F48"));
  assert.ok(!buttonStyles.includes("box-shadow: inset 0 0 0 1px #82AAFF"));
  assert.ok(buttonStyles.includes("message-input-root"));
  assert.equal(fills.filter(color => color === "#6546A3").length, 2);
  assert.ok(contrast(themes[0].colors.mutedForeground, "#112F48") >= 4.5);
  for (const fill of fills) assert.ok(contrast(fill, "#FFFFFF") >= 4.5, fill);
  assert.ok(buttonStyles.includes("style(--colors-surface0: " + themes[0].colors.background + ")"));
  assert.ok(buttonStyles.includes("style(--colors-accent: #82AAFF)"));
});

test("each host removes only its own web styles and native clients need no DOM", () => {
  const client = { addTheme() {} };
  contribute(client)();
  const styles = new Set();
  globalThis.document = {
    head: { appendChild(el) { styles.add(el); } },
    createElement(tag) {
      assert.equal(tag, "style");
      return { remove() { styles.delete(this); } };
    },
  };
  try {
    const removeA = contribute(client);
    const removeB = contribute(client);
    removeA();
    assert.equal(styles.size, 1);
    const css = [...styles][0].textContent;
    for (const state of [":hover", ":focus-visible", ":active", "aria-expanded", "aria-selected",
      "aria-pressed", "aria-checked", "aria-disabled", "prefers-reduced-motion"]) {
      assert.ok(css.includes(state), state);
    }
    removeB();
    assert.equal(styles.size, 0);
  } finally {
    delete globalThis.document;
  }
});

test("Korean and English send actions work independently of SVG path serialization", async () => {
  const { buttonStyles } = await import("../client/interactions.ts");
  for (const action of ["메시지 보내기", "보내고 지시 추가", "보내고 중단", "메시지 대기열에 추가",
    "Send message", "Send and steer", "Send and interrupt", "Queue message"]) {
    assert.ok(buttonStyles.includes('[aria-label="' + action + '"]'), action);
  }
  assert.ok(!buttonStyles.includes('[aria-label="에이전트 중지"]'));
  assert.ok(!buttonStyles.includes('[aria-label="받아쓰기 시작"]'));
});

test("disconnecting one host preserves the other host's open model picker", () => {
  const events = new EventTarget();
  class Element {
    attrs = new Set();
    closest(selector) { return selector.includes("combobox-desktop-container") ? this : null; }
    querySelector(selector) { return selector.includes("model-picker") ? this : null; }
    getAttribute() { return null; }
    setAttribute(key) { this.attrs.add(key); }
    removeAttribute(key) { this.attrs.delete(key); }
  }
  const trigger = new Element();
  const panel = new Element();
  globalThis.document = Object.assign(events, {
    defaultView: {
      Element,
      MutationObserver: class { observe() {} disconnect() {} },
      getComputedStyle: () => ({ getPropertyValue: () => "#011627" }),
    },
    querySelectorAll: () => [trigger],
    head: { appendChild() {} },
    createElement: () => ({ remove() {} }),
  });
  try {
    const a = contribute({ addTheme() {} });
    const b = contribute({ addTheme() {} });
    const focus = new Event("focusin");
    Object.defineProperty(focus, "target", { value: panel });
    events.dispatchEvent(focus);
    assert.ok(trigger.attrs.has("data-owl-open"));
    a();
    a();
    assert.ok(trigger.attrs.has("data-owl-open"));
    b();
    assert.ok(!trigger.attrs.has("data-owl-open"));
    events.dispatchEvent(focus);
    assert.ok(!trigger.attrs.has("data-owl-open"));
  } finally {
    delete globalThis.document;
  }
});
