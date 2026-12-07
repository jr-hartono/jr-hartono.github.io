# jr-hartono.github.io

Portfolio site, built with [Astro](https://astro.build)
and served by GitHub Pages at <https://jr-hartono.github.io>.

## Run locally

Needs Node.js 22.23.4 or later.

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # static site in dist/
```

## Add a project

Add a Markdown file to `src/content/projects/`, named `<order>-<id>.md`:

- `order` sets the position on the home page: the highest number comes first.
- `id` becomes the page address, e.g. `10-master-thesis.md` is served at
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
cover: ./images/ctrl-weld.jpg   # optional, relative to the Markdown file
coverAlt: Robot arm welding a rebar cage
---
```

The cover image is also used as the page's link preview image.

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
