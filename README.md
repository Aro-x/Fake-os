<div align="center">

![header](https://capsule-render.vercel.app/api?type=waving&color=6378ff,a78bfa&height=220&section=header&text=WebOS%20101&fontSize=72&fontColor=ffffff&fontAlignY=38&desc=A%20fake%20OS%20built%20to%20teach%20HTML%20%26%20CSS&descAlignY=58&descSize=18&animation=fadeIn)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](.)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](.)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](.)
[![No Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen?style=for-the-badge)](.)
[![License](https://img.shields.io/badge/license-MIT-purple?style=for-the-badge)](.)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&size=16&pause=1000&color=A78BFA&center=true&vCenter=true&width=600&lines=Learn+HTML+%26+CSS+by+building+a+fake+OS...;No+frameworks.+No+libraries.+Just+the+web.;6+modules+%E2%80%94+one+semester+%E2%80%94+zero+excuses.)](https://git.io/typing-svg)

</div>

---

## 📖 About

**WebOS 101** is a class project for **CSC 102 — Intro to Web Systems**.  
Students build a fake desktop operating system — windows, taskbar, apps, themes — entirely from scratch using HTML, CSS, and Vanilla JS.

The goal isn't to ship a real OS. It's to **understand the web** at a fundamental level. Every feature maps to a real concept: flexbox, CSS variables, DOM events, animations, and responsive design.

> 💡 The source code is heavily commented. The comments *are* the lesson.

| | |
|---|---|
| **Course** | CSC 102 — Intro to Web Systems |
| **Professor** | Dr. Nora Khalil |
| **Semester** | Spring 2025 |
| **Grade** | 18 / 20 ⭐ |
| **Stack** | HTML · CSS · Vanilla JS — Zero Dependencies |

---

## 📁 Project Structure

```
webos-101/
├── index.html                  ← main entry point
├── css/
│   ├── reset.css               ← normalize browser styles
│   ├── desktop.css             ← wallpaper & layout
│   ├── windows.css             ← draggable window styles
│   ├── taskbar.css             ← bottom bar
│   └── themes.css              ← CSS variables & dark mode
├── js/
│   ├── app.js                  ← boot logic
│   ├── window-manager.js       ← open / close / drag windows
│   └── taskbar.js              ← clock & icon logic
├── apps/
│   ├── notepad.html            ← text editor app
│   ├── explorer.html           ← fake file explorer
│   └── settings.html           ← theme switcher
└── README.md
```

---

## 🗂️ Curriculum — 6 Modules

Each module is a separate Git branch (`module-01` → `module-06`).

| # | Module | Concepts Covered |
|---|--------|-----------------|
| 01 | **The Blank Screen** | HTML structure, DOCTYPE, semantic elements |
| 02 | **Painting the Desktop** | Flexbox, CSS custom properties, backgrounds |
| 03 | **Pop-up Windows** | `position: absolute`, z-index, JS DOM events |
| 04 | **Smooth Animations** | `@keyframes`, transitions, `classList` API |
| 05 | **Dark Mode & Themes** | CSS variable overrides, `localStorage` |
| 06 | **Responsive Layout** | Media queries, CSS Grid, mobile-first design |

---

## 💻 Code Sample

Here's how a window is opened dynamically using the DOM:

```js
// js/window-manager.js

function openWindow(appName) {
  const win = document.createElement('div');
  win.className = 'os-window';

  win.innerHTML = `
    <div class="titlebar">
      <span>${appName}</span>
      <button class="close-btn" onclick="closeWindow(this)">✕</button>
    </div>
    <iframe src="apps/${appName}.html"></iframe>
  `;

  // Animate in using CSS class
  win.classList.add('entering');
  document.body.appendChild(win);
  makeDraggable(win);
}
```

And the matching CSS animation:

```css
/* css/windows.css */

.os-window {
  position: absolute;
  width: 480px;
  background: var(--window-bg);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  transform-origin: top center;
}

.os-window.entering {
  animation: windowOpen 0.25s ease forwards;
}

@keyframes windowOpen {
  from { opacity: 0; transform: scale(0.92) translateY(-10px); }
  to   { opacity: 1; transform: scale(1)    translateY(0); }
}
```

---

## 🚀 Getting Started

**1. Clone the repo**
```bash
git clone https://github.com/csc102-team/webos-101.git
cd webos-101
```

**2. Open in your browser**  
No build step needed. Just open `index.html` — or use the **Live Server** extension in VS Code.

**3. Follow the modules**  
Switch branches to follow the learning path:
```bash
git checkout module-01   # Start here
git checkout module-02   # Add styles
# ... and so on
```

**4. Read the comments**  
Every file is annotated. Browse the code and read as you go.

---

## 🛠️ Built With

<p align="left">
  <img src="https://skillicons.dev/icons?i=html,css,js,vscode,git&theme=dark" />
</p>

- **HTML5** — structure and semantics  
- **CSS3** — layout, animations, theming  
- **Vanilla JS** — DOM manipulation, events  
- **Zero dependencies** — no npm, no build tools, no frameworks  

---

## 👥 Contributors

<table align="center">
  <tr>
    <td align="center">
      <img src="https://ui-avatars.com/api/?name=Abderrahman&background=6378ff&color=fff&size=96&bold=true&rounded=true" width="72" /><br/>
      <strong>Abderrahman</strong><br/>
      <sub>Lead · JS &amp; Architecture</sub>
    </td>
    <td align="center">
      <img src="https://ui-avatars.com/api/?name=Soufiane&background=a78bfa&color=fff&size=96&bold=true&rounded=true" width="72" /><br/>
      <strong>Soufiane</strong><br/>
      <sub>CSS &amp; Animations</sub>
    </td>
  </tr>
</table>

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with 💜 for CSC 102 · Spring 2025

![footer](https://capsule-render.vercel.app/api?type=waving&color=6378ff,a78bfa&height=100&section=footer)

</div>
