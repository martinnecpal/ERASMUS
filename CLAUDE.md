# CLAUDE.md

Website of the Erasmus+ KA171 (International Credit Mobility) projects coordinated by
Assoc. Prof. Martin Necpal at MTF STU Trnava (Slovak University of Technology in Bratislava).
Current partner projects: University of Montenegro (Podgorica) and University of Tuzla. More may follow.

## Working with Martin
- Martin writes in Slovak; reply in Slovak. Site content is in English (partners read it).
- Keep replies short. Ask before guessing facts.
- Never invent data: project numbers, dates, names, numbers of mobilities, report content.
  Unknown values stay empty (`""`) — the site shows them as "to be added".

## Rules
- **Never publish the site.** It is published only manually by Martin
  (Actions → "Deploy Jekyll with GitHub Pages" → Run workflow). Do not run that workflow
  on `main` and do not add a `push` trigger back to `.github/workflows/jekyll-gh-pages.yml`.
- Make changes on a new branch and open a pull request; do not push to `main`.
- The repository is public: no phone numbers, personal documents or private data in files.
- Keep `pdf-upload.html` (old test page, excluded from the build).

## Structure (Jekyll, built by GitHub Pages / github-pages gem, Jekyll 3.10)
| What | Where |
| --- | --- |
| Coordinator, home institution, Erasmus+ links | `_data/home.yml` |
| Project (details, links, contact, mobility plan) | `_projects/<city>.md` (front matter) |
| Project description | body of `_projects/<city>.md` |
| Reports from mobilities | `_reports/<name>.md` (`project:` = project file name) |
| Layouts | `_layouts/default.html` (hero, map, nav, footer), `project.html`, `report.html` |
| Partials | `_includes/facts.html`, `links.html`, `person.html`, `val.html` |
| Styles / scripts | `assets/css/site.css`, `assets/js/main.js` (map + mobility filter) |

- New project: copy `_projects/tuzla.md`, set `order`, `city`, `lat`, `lon`. Map, menu and
  home page pick it up automatically.
- Mobility entry: `{ dir: out|in, type: Staff|PhD short|Student, who, length, when, status: done|prep|open }`.
  `out` = MTF STU → partner, `in` = partner → MTF STU.
- The stylesheet must stay `site.css`: the default Pages theme writes its own `assets/css/style.css`.
- Liquid must work in Jekyll 3.10 / Liquid 4 (github-pages gem); no plugins beyond the github-pages set.

## Checking changes
RubyGems may be blocked in the cloud environment, so a local `jekyll build` may not be possible.
To test a branch, run the workflow on that branch (`gh workflow run jekyll-gh-pages.yml --ref <branch>`):
the **build** job shows whether Jekyll compiles; the deploy job is expected to fail on
non-`main` branches (environment protection), which is fine and does not publish anything.
