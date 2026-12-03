# ERASMUS

Website of the Erasmus+ KA171 projects coordinated at MTF STU Trnava.
Built with Jekyll and published by GitHub Pages: https://www.martinnecpal.aiplaces.org/erasmus/

## How to edit

| What | Where |
| --- | --- |
| Coordinator, home institution, Erasmus+ links | `_data/home.yml` |
| A project (details, contacts, links, mobilities) | `_projects/<city>.md` |
| Project description | text below the `---` in `_projects/<city>.md` |
| A report from a mobility | `_reports/<name>.md` |
| Look and layout | `assets/css/site.css`, `_layouts/` |

### Add a new project
Copy `_projects/tuzla.md` to `_projects/<city>.md`, change the values and set `order`.
The city appears automatically on the map, in the menu and on the home page.

### Update a mobility
In the project file, edit the line in `mobilities:`:
`status: done` (completed), `prep` (in preparation) or `open`; fill in `who` and `when`.

### Add a report
Create `_reports/<name>.md`:

```markdown
---
project: podgorica          # file name of the project
order: 3
title: Teaching visit ...
meta: Outgoing staff mobility · Name
summary: One or two sentences shown on the project page.
---
Full text of the report in Markdown.
```

The site is published manually: Actions → "Deploy Jekyll with GitHub Pages" → Run workflow (branch `main`).

`pdf-upload.html` is the earlier test page (not published).
