# Mino

A quiet, text-first [Hugo](https://gohugo.io) theme for news, notes and updates. The newest post leads the home page, older posts follow in a clean dated list with their category on the same line, and everything else stays out of the way.

![Mino home page](images/screenshot.png)

## Features

- **Text-first home page:** the newest post as a large hero, then a "Latest" list showing the full date, title and category on one line.
- **Light by default, dark on request:** the site always opens in light mode. A moon button switches to dark and remembers the visitor's choice.
- **Built-in search:** instant, in the browser, no service needed. Open it from the header magnifier, with `/`, or with Ctrl/Cmd+K. Results show highlighted matches and a snippet.
- **Tags and categories:** a tags index with counts, and pages for each tag and category that list their posts (paginated).
- **Optional contents box:** add `toc: true` to a post for a collapsible "On this page" list built from its headings.
- **Reading time and Older / Newer links** on every post.
- **SEO basics:** meta description, canonical link, Open Graph and Twitter card tags, article date and tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and a per-post `noindex` switch.
- **Google Analytics 4 and Google Search Console verification:** each is a single setting. Analytics loads only in the live build, never in `hugo server`.
- **Footer social icons:** seven thin line icons (X, Facebook, Instagram, YouTube, LinkedIn, Telegram, WhatsApp), configured as a simple list.
- **Works on sub-paths:** correct links when hosted at `https://user.github.io/repo/`, including `/images/...` links written inside posts.
- **Light on code:** no framework and no build step. About 100 lines of JavaScript for search and the dark toggle.
- **Responsive**, with RSS included.

| Dark mode | Search |
| --- | --- |
| ![Dark mode](images/dark.png) | ![Search](images/search.png) |

![A post with the contents box](images/post.png)

## Requirements

Hugo (the standard edition is enough). Tested with Hugo 0.147.7.

## Installation

Pick one.

**Git submodule (recommended)**
```bash
git submodule add https://github.com/yourusername/mino.git themes/mino
```

**Copy the files:** download this repository and put it in `themes/mino` inside your site.

**Hugo Modules**
```toml
[module]
  [[module.imports]]
    path = "github.com/yourusername/mino"
```

Then set the theme in your `hugo.toml`:
```toml
theme = "mino"
```

## Required config

Mino needs these three blocks in your site's `hugo.toml` (Hugo does not take them from a theme):

```toml
# Accept "pubDate" (or the usual "date") as the post date
[frontmatter]
  date = ["pubDate", ":default"]

# Posts use a single "category" and a list of "tags"
[taxonomies]
  category = "category"
  tag = "tags"

# Also build /index.json, the search index
[outputs]
  home = ["HTML", "RSS", "JSON"]
```

Without the last block, search shows "Search index not found". Without the second, category links lead to missing pages.

Also add the header menu, for example:
```toml
[[menus.main]]
  name = "Posts"
  url = "/posts/"
  weight = 1
[[menus.main]]
  name = "Tags"
  url = "/tags/"
  weight = 2
```

The easiest start is to copy [`exampleSite/hugo.toml`](exampleSite/hugo.toml) and [`exampleSite/content`](exampleSite/content).

## Writing posts

Posts live in `content/posts/`. The home page, the Posts page and search all read from that folder.

```yaml
---
title: Bus fares revised from December
description: Fare slabs change for city buses; monthly passes stay the same.
pubDate: 2026-11-12
author: Desk
category: Transport
tags: [bus, transport, fares]
toc: true
---
```

| Key | What it does |
| --- | --- |
| `title` | Post title and heading |
| `description` | Intro line on the home page and post, meta description, share text |
| `pubDate` (or `date`) | Post date |
| `author` | Used in meta tags and structured data |
| `category` | One category, shown in lists and linked to its page |
| `tags` | Tag chips on the post, linked to tag pages |
| `toc` | `true` shows the "On this page" box |
| `cover` | Used as the share image (JPG or PNG; SVG is skipped). Not shown on the page |
| `noindex` | `true` asks search engines to skip the page |

Other keys are ignored. `hugo new posts/my-post.md` creates a post from the included archetype.

Put images in `static/images/` and use them as `![Alt](/images/photo.jpg)`.

## Settings

All under `[params]` in `hugo.toml`.

| Setting | Default | Notes |
| --- | --- | --- |
| `description` | empty | Fallback meta description for the site |
| `footerText` | `© year Site title` | Text on the left of the footer |
| `latestCount` | `5` | Rows in the home page "Latest" list |
| `googleFonts` | off | `true` loads Source Serif 4 and Inter from Google Fonts. Off uses system fonts |
| `author` | empty | Default author for meta tags and article data |
| `twitterHandle` | empty | For example `yourname` (no `@`) |
| `ogImage` | empty | Default share image, JPG/PNG, about 1200×630 |
| `googleSiteVerification` | empty | The `content` value from Search Console's HTML tag method |
| `googleAnalytics` | empty | GA4 measurement ID, for example `G-XXXXXXXXXX` |

**Social icons**

```toml
[[params.social]]
  name = "X"
  url = "https://x.com/yourname"
```
Names: `X`, `Facebook`, `Instagram`, `YouTube`, `LinkedIn`, `Telegram`, `WhatsApp`. Remove a block to hide that icon.

## Base URL

Set `baseURL` to your real address with `https://` and a trailing slash, for example `https://yoursite.pages.dev/` or `https://user.github.io/repo/`. If it is only `/`, links still work, but canonical links, share URLs, structured data and the sitemap line are left out.

## Deploying

- **Cloudflare Pages:** framework preset "Hugo", build command `hugo`, output folder `public`.
- **GitHub Pages:** Settings > Pages > Source = GitHub Actions, and use [`docs/hugo-github-pages.yml`](docs/hugo-github-pages.yml) as `.github/workflows/hugo.yml` in your site repository.

## Customizing

Colours and fonts are CSS variables at the top of `static/css/mino.css` (`--bg`, `--tx`, `--ac`, `--hf`, `--bf` and a few more), with a second set for dark mode. To change the theme without editing it, copy any file into the same path in your own site's `layouts/` or `static/` folder and edit the copy.

## Good to know

- Search covers posts only, using the title, tags, category, description and the first 4,000 characters of each post. It suits sites with hundreds of posts, not tens of thousands.
- One language, and no comments system.
- Google Fonts are loaded from Google's servers when `googleFonts = true`. Leave it off if you prefer no third-party requests.

## Credits and license

Design inspired by the Inkline Astro theme. Mino is written from scratch and reuses none of its code. Fonts: Source Serif 4 and Inter (SIL Open Font License).

Released under the [MIT License](LICENSE).
