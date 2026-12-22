---
'playroom': patch
---

webpack: Minify production builds with Terser

webpack 5.114 replaced Terser with its own minifier by default, which can emit invalid JavaScript and leave Playroom as a blank page.
