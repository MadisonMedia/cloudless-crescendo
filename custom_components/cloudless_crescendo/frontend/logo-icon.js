// The logo as an icon of Home Assistant, "cloudless:crescendo": in one color, the way Home Assistant draws icons,
// and as soon as the picture is there, in color on top of it.
// Apart from ICON, the same file is part of every Cloudless building block with an entry in the sidebar.
const ICON = {
  name: "crescendo",
  picture: "logo.svg",
  path: "M175.8 465.2L171.2 465.4L165.8 463.2L162.2 459.7L160.1 454.8L160 449.8L161.1 446.2L163.8 442.6L168.2 439.6L221.2 429.3L226.2 430.1L228.8 431.5L231.4 433.8L233.4 436.8L234.7 442.2L233.8 447.8L230.8 452.4L226.8 455ZM147.3 427.2L143.8 427L138.2 424.3L135.2 421.1L133.6 417.2L133.2 412.8L135.1 406.8L137.2 404.1L142.2 401.1L231.8 383.8L236.8 384.6L239.2 386.1L241.8 388.2L244.3 392.2L245.2 397.2L244.3 402.2L241.3 406.8L237.2 409.5ZM139.6 383.8L133.8 384L129.2 381.8L126.1 377.8L122.3 367.8L118 362.2L107.8 354.2L85.2 340.9L71.8 331.4L56.8 317.2L44.6 301.8L34.1 282.8L26.6 261.8L24.1 250.2L22.6 238.2L22.6 217.8L24.6 202.8L26.6 193.8L31.6 178.8L36.1 168.8L42.6 157.2L50.6 145.8L57.2 138L66.8 128.6L74.8 122.1L87.2 113.7L102.2 106L112.2 102.2L126.8 98.1L139.8 96.1L154.2 95.3L165.8 95.7L177.2 97.1L193.2 101L203.2 104.6L219.2 112.1L237.8 124.6L248.2 134.1L257.4 144.2L266.4 156.8L271.4 165.2L276.4 175.8L281.8 190.8L284.4 201.2L286.8 218.8L286.4 241.8L284.4 254.8L281.9 264.8L275.9 281.2L271.3 290.8L265.4 300.8L245.1 327.8L241 334.2L237.1 344.2L236.6 348.8L236.9 358.2L235.4 361.8L233.8 363.6L228.8 366.4Z",
  secondaryPath: "M343.3 425.2L336.2 424.9L287.2 415L283.2 412.4L280.2 407.8L279.3 402.8L280.1 397.8L282.6 393.8L285.2 391.5L287.8 390.1L292.8 389.3L345.8 399.6L350.2 402.6L352.8 406.2L354 409.8L354 414.2L352.8 417.8L350.2 421.5L346.2 424.4ZM368.4 387.2L364.2 386.9L276.8 369.5L272.6 366.8L269.7 362.2L268.7 357.2L269.7 352.2L272.1 348.2L274.8 346L277.2 344.6L282.2 343.8L371.8 361.1L376.8 364.1L378.9 366.8L380.4 370.2L380.9 375.2L379.8 379.2L376.8 383.5L373.2 385.8ZM381 343.8L375.2 344L285.2 326.4L281.8 324.9L279.1 322.2L286.4 311.8L292.8 300.8L300.9 282.8L304.9 270.8L308.4 255.8L310.4 239.8L310.8 226.2L309.4 206.8L307.4 195.2L304 182.2L296.9 163.2L291.9 153.2L285.9 143.2L274.9 128.2L264.9 117.2L254.2 107.2L264.1 95.8L272.8 87.6L280.2 81.6L292.2 73.6L311.8 64.2L327.2 59.1L337.2 57L348.2 55.7L359.8 55.3L370.2 55.7L384.8 57.6L401.8 62.2L411.8 66L424.8 72.6L435.8 79.5L448.2 89.6L457 98.2L467.4 111.2L473.9 121.2L479.8 132.8L484.9 145.8L487.9 155.8L490.4 168.8L491.8 189.8L489.8 210.8L487.9 219.8L482.9 235.8L477.3 248.2L471.9 257.8L459.4 274.8L445.2 288.8L428.8 300.9L404.8 315.1L395.8 322.2L390.6 329.2L387 339.2L383.8 342.5Z",
};

const shared = (window.cloudlessIcons ??= {});

if (!shared.add) {
  const icons = new Map();
  const waiting = new Map();
  const sheets = new Map();
  const ours = new WeakSet();
  let drawn = [];

  // Home Assistant asks here for icons that start with "cloudless:". Those of a script that is still loading come later.
  (window.customIcons ??= {}).cloudless = {
    getIcon: (name) =>
      icons.has(name)
        ? Promise.resolve(icons.get(name))
        : new Promise((resolve) => waiting.set(name, [...(waiting.get(name) || []), resolve])),
  };

  /** Put the picture over an icon that shows a logo, or take it away when it now shows something else. */
  const paint = (el) => {
    try {
      const sheet = sheets.get(el.path);
      const now = el.shadowRoot.adoptedStyleSheets;
      if (sheet ? now.includes(sheet) : !now.some((s) => ours.has(s))) return;
      el.shadowRoot.adoptedStyleSheets = [...now.filter((s) => !ours.has(s)), ...(sheet ? [sheet] : [])];
    } catch (_err) {
      // The icon stays in one color.
    }
  };

  const colorize = (path, url) => {
    const img = new Image();
    img.onload = () => {
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(
          `:host { background-image: url("${url}"); background-position: center; background-size: contain; background-repeat: no-repeat; background-origin: content-box; } svg { visibility: hidden; }`,
        );
        ours.add(sheet);
        sheets.set(path, sheet);
        drawn = drawn.filter((ref) => ref.deref());
        drawn.forEach((ref) => paint(ref.deref()));
      } catch (_err) {
        // The icon stays in one color.
      }
    };
    img.src = url;
  };

  /** Entries of the sidebar that were drawn before "cloudless:" was known stay empty, so they ask again. */
  const askAgain = (name) => {
    const main = document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main");
    for (const el of main?.shadowRoot?.querySelector("ha-sidebar")?.shadowRoot?.querySelectorAll("ha-icon") || []) {
      if (el.icon !== `cloudless:${name}` || el.shadowRoot?.querySelector("ha-svg-icon")?.path) continue;
      el.icon = undefined;
      // Home Assistant remembers that it did not know the icon.
      el._legacy = false;
      el.updateComplete?.then(() => (el.icon = `cloudless:${name}`));
    }
  };

  shared.get = (name) => icons.get(name);
  shared.add = ({ name, path, secondaryPath }, url) => {
    if (icons.has(name)) return;
    const icon = { path, secondaryPath, viewBox: "0 0 512 512" };
    icons.set(name, icon);
    waiting.get(name)?.forEach((resolve) => resolve(icon));
    waiting.delete(name);
    colorize(path, url);
    askAgain(name);
  };

  customElements
    .whenDefined("ha-svg-icon")
    .then(() => {
      const proto = customElements.get("ha-svg-icon").prototype;
      const updated = proto.updated;
      proto.updated = function (...args) {
        updated?.apply(this, args);
        // Remembered only until the picture is there.
        if (!sheets.has(this.path) && [...icons.values()].some((i) => i.path === this.path)) drawn.push(new WeakRef(this));
        paint(this);
      };
    })
    .catch(() => {});
}

shared.add(ICON, new URL(ICON.picture, import.meta.url).href + new URL(import.meta.url).search);
