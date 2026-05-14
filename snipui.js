
const SnipUI = (() => {

  // ---------------------------
  // Load external script
  // ---------------------------
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  let hljsReady = false;

  async function ensureHighlight() {
    if (hljsReady || window.hljs) return;

    await loadScript("https://unpkg.com/@highlightjs/cdn-assets/highlight.min.js");
    hljsReady = true;
  }

  // ---------------------------
  // Detect language (simple but effective)
  // ---------------------------
  function detectLanguage(code) {
    const c = code.trim();

    if (c.startsWith("<!DOCTYPE") || c.includes("<html")) return "html";
    if (c.includes("{") && c.includes(":") && c.includes(";")) return "css";
    if (
      c.includes("function") ||
      c.includes("console") ||
      c.includes("const ") ||
      c.includes("let ") ||
      c.includes("=>")
    ) return "javascript";

    return "plaintext";
  }

  // ---------------------------
  // MAIN
  // ---------------------------
  async function create(target, code, options = {}) {

    const el = typeof target === "string"
      ? document.querySelector(target)
      : target;

    const lang = options.lang || detectLanguage(code);

    const wrapper = document.createElement("div");
    wrapper.className = "snipui";

    // HEADER
    const header = document.createElement("div");
    header.className = "snipui-header";

    const label = document.createElement("span");
    label.className = "snipui-lang";
    label.textContent = lang.toUpperCase();

    const btn = document.createElement("button");
    btn.className = "snipui-copy";

    const copyIcon = `
      <svg viewBox="0 0 24 24">
        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 18H8V7h11v16z"/>
      </svg>
    `;

    const checkIcon = `
      <svg viewBox="0 0 24 24">
        <path d="M9 16.2l-3.5-3.5L4 14.2 9 19l12-12-1.5-1.5z"/>
      </svg>
    `;

    btn.innerHTML = copyIcon;

    btn.onclick = async () => {
      await navigator.clipboard.writeText(code);

      btn.innerHTML = checkIcon;

      setTimeout(() => {
        btn.innerHTML = copyIcon;
      }, 1200);
    };

    header.appendChild(label);
    header.appendChild(btn);

    // CODE BLOCK
    const pre = document.createElement("pre");
    const codeEl = document.createElement("code");

    codeEl.textContent = code;
    codeEl.className = `language-${lang}`;

    pre.appendChild(codeEl);

    wrapper.appendChild(header);
    wrapper.appendChild(pre);
    el.appendChild(wrapper);

    // ---------------------------
    // Highlight
    // ---------------------------
    await ensureHighlight();

    if (window.hljs) {
      window.hljs.highlightElement(codeEl);
    }
  }

  return { create };

})();