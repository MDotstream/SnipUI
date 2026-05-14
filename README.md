# 🚀 SnipUI

SnipUI is a lightweight JavaScript library for displaying beautiful code snippets with:

- 🌈 Syntax highlighting (HTML / JS / CSS)
- 📋 Copy button with icon + feedback
- ↔ Horizontal scroll (clean UX)
- 💅 Modern dark UI (GitHub-like)

---

# 📦 Installation

### CDN (recommended)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MDotstream/SnipUI@main/snipui.css">
<script src="https://cdn.jsdelivr.net/gh/MDotstream/SnipUI@main/snipui.js"></script>
```

# ⚙️ Dependencies
SnipUI automatically loads highlight.js, so you don’t need to install anything else.

# 🚀 Usage
## Basic example
```html
<div id="app"></div>

<script>
SnipUI.create("#app", `
function hello() {
  console.log("Hello SnipUI 🚀");
}
`);
</script>
```

# 🧠 Auto language detection
- HTML → <html>, <!DOCTYPE>
- CSS → { color: ... }
- JavaScript → function, const, console

## You can also force it:
```html
SnipUI.create("#app", code, {
  lang: "html"
});
```

# 📋 Features
## Copy button
- Click to copy code
- Icon changes to ✔️ when copied

# Scroll system
Long code automatically becomes scrollable:
- No line wrapping
- Smooth horizontal scroll
- Clean thin scrollbar

# Syntax highlighting
## Powered by highlight.js (auto-loaded)

Supports:
- JavaScript
- html
- css

# 🎨 Example
```html
<div id="demo"></div>

<script>
SnipUI.create("#demo", `
<!DOCTYPE html>
<html>
  <body>
    <h1>Hello World</h1>
  </body>
</html>
`);
</script>
```
