# jr-hartono.github.io

Portfolio site, built with [Astro](https://astro.build)
and served by GitHub Pages at <https://jr-hartono.github.io>.

## Run locally

Needs Node.js 22.23.4 or later.

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # static site in dist/
npm run cv       # compile the CV button's PDF from ../typst_cv
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). The build checks out the private `typst_cv`
repo and compiles the CV into `public/CV_Justinus_Riandy_Hartono.pdf`. The PDF
is never committed. When `typst_cv` changes, it sends a `cv-updated` event to
this repo, which starts a rebuild.

Secrets:

- `TYPST_CV_DEPLOY_KEY` (this repo): private half of a read-only deploy key on
  `typst_cv`.
- `SITE_DISPATCH_TOKEN` (`typst_cv`): fine-grained token for this repo only,
  with *Contents: read and write*. It expires, so renew it when GitHub warns you.

## Add a project

Each project is a folder in `src/content/projects/`, named `<order>-<id>`, with
the text in `index.md` and its photos next to it:

```text
src/content/projects/
└── 3-ctrl-weld/
    ├── index.md
    ├── cover.jpg
    └── pipeline.png
```

- `order` sets the position on the home page: the highest number comes first.
- `id` becomes the page address, e.g. `10-master-thesis/` is served at
  `/projects/master-thesis/`.

The front matter fields are defined in `src/content.config.ts`:

```yaml
---
title: Rebar Cage Welding Robot
summary: One or two sentences, also used in search results and link previews.
start: 2026-11            # month the project started
end: 2026-12              # optional: month it ended, or "present"
context: Construction Robotics Hackathon, CTRL e.V. # optional
repo: https://github.com/jr-hartono/ctrl_weld      # optional
tags: [ROS 2, Point Clouds]
cover: ./cover.jpg       # optional, in the project's folder
coverAlt: Robot arm welding a rebar cage
hidden: true             # optional: leave off the site, e.g. while drafting
---
```

The cover image is also used as the page's link preview image. Photos in the
text use Markdown, e.g. `![Point cloud matched to the CAD model](./pipeline.png)`,
and Astro resizes and compresses them during the build.

## Edit the rest

- Experience and education: `src/data/cv.ts`
- Intro, contact section and page layout: `src/pages/index.astro`
- Colors, fonts and the background grid: `src/styles/global.css`
- Header, footer and page tags: `src/layouts/Base.astro`

## Icons and link preview image

The icons and the link preview image `public/og.png` are generated with:

```sh
uv run scripts/make_images.py
```

[uv](https://docs.astral.sh/uv/) installs the Python dependencies listed at the
top of the script.

## Credits

Icons from [Font Awesome Free](https://fontawesome.com), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
