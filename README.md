# hzobin.com

Personal website of Zhuobin Huang. Plain HTML, CSS and JavaScript, no build step.

## Editing

All text, projects and papers live in `content.js`, each in English (`en`) and Chinese (`zh`).
Project images go in `images/projects/`. The page layout is `index.html`, the look is `style.css`.

House rules: white paper and black text; no dashes, no small print, no all caps.

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000 (add `?lang=zh` for Chinese).

## Hosting

Served by GitHub Pages from the `main` branch, root folder. The `CNAME` file binds the site to `hzobin.com`.
DNS for `hzobin.com`: four A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153,
and a CNAME record for `www` to `zobinhuang.github.io`.

The legacy site lives in the zobinHuang/legacy repository, served at https://legacy.hzobin.com/.
