# Documentation tooling

Runs the Prisma web app locally and captures the figures used in the how-to pages
under [`src/content/docs/workflow/`](../src/content/docs/workflow). The app runs in **Research mode**: no Equinor login,
SQLite database, everything on your machine. Nothing here is deployed.

See [documentation creation prompts](./documentation-prompts.md) for the
requests and workflow to inform a future documentation-update agent.

## Requirements

- Docker (with Compose), Node.js 20+, git, `python3` on the `PATH`
- Network access to GitHub and the Docker/npm registries on first run

## Commands

```bash
tools/setup.sh            # clone or update the web/API sources, start everything (idempotent)
tools/setup.sh status     # versions, whether figures are stale, which services run
tools/setup.sh check      # only ask upstream for new commits, change nothing
tools/setup.sh stop       # stop web and API (SQLite data is kept)

node tools/capture.mjs                                 # all pages, project from src/content/docs/workflow/projects/
node tools/capture.mjs --pages issues,strategies
node tools/capture.mjs --project other.json --theme dark --viewport 1920x1080
```

`setup.sh` only redoes what changed: API images are rebuilt when the API commit
changed, `npm ci` runs when `package-lock.json` changed, Chromium is installed
when the Playwright version changed. A no-change run takes a few seconds; the first
run takes several minutes.

The web app and API are cloned next to this repository
(`../prisma-decision-web`, `../prisma-decision-api`) and follow `main`.
Override with `PRISMA_SRC_DIR`, `PRISMA_REF`, or `PRISMA_NO_PULL=1` to run with
whatever is checked out.

Services: web at <http://127.0.0.1:5004>, API at <http://localhost:7075>,
FastAPI at <http://localhost:8000>. Web log: `tools/.state/web.log`.
[`compose.override.yml`](./compose.override.yml) is layered on the API's compose
file so the .NET API reaches FastAPI through the host; some Docker setups (GitHub
Codespaces) block direct container-to-container traffic, which makes every solver
call hang otherwise.

If Docker reports `runc create failed: container with given ID already exists`
when starting the existing API containers, coordinate with anyone sharing the
environment, then recreate the containers and retry setup:

```bash
docker compose -f ../prisma-decision-api/docker-compose.yml -f tools/compose.override.yml up -d --no-build --force-recreate
tools/setup.sh
```

This keeps the named SQLite volume, but discards changes stored inside the
containers themselves. If the error persists, inspect the Docker daemon; do not
delete volumes or restart shared services without checking first.

## Capturing figures

`capture.mjs` imports the project JSON (a Prisma project export, kept in
`src/content/docs/workflow/projects/`; used automatically when there is exactly one) into the local API,
opens every page listed in [`pages.mjs`](./pages.mjs), saves the screenshots and
then deletes the imported project again (pass `--keep` to keep it).

Figures go to `src/content/docs/workflow/figures/<page>/`, one folder per web app page:

| Folder | Web app page |
|---|---|
| `home` | Home / project list |
| `project_information` | Frame → Project information |
| `objectives` | Frame → Objectives |
| `issues` | Frame → Issues |
| `strategies` | Frame → Strategies |
| `stakeholder_matrix` | Frame → Stakeholder matrix |
| `whiteboard` | Frame → Whiteboard |
| `influence_diagram` | Structure → Influence diagram |
| `decision_tree` | Structure → Decision tree |
| `compact_tree` | Structure → Compact tree |
| `solution_tree` | Structure → Solution tree |
| `dq_assignment` | Evaluate → Assessments (select with `--pages assessments`) |

File naming follows `<element> - <description>.png`, e.g. `page - Issues.png`,
`button - Create Assessment.png`, `popup - Create Assessment.png`. Elements used:
`page` (whole viewport), `button`, `popup` (popover anchored to a button),
`window` (modal dialog), `card`, `field`, `menu`.

Add how-to details for a page by giving its entry in `pages.mjs` a `steps`
function; see `homeSteps` for the pattern (locate elements by role/placeholder,
`shot(name, locator)` for a padded element clip, `shot(name)` for the full page,
leave the page as found). Element shots are taken from the live page, so the
app's state (open popup, typed text, toggled favorite) is what gets captured.

The project-information guide's sidebar comparison is composed automatically:
the capture step records the collapsed and expanded sidebar, then
[compose-sidebar-figure.mjs](./compose-sidebar-figure.mjs) combines them with a
right-pointing gradient arrow. The sidebar is collapsed again before capture
continues.

Decision-tree capture expands one path only as far as a leaf, rather than the
full tree. It also captures the scissors marker on a pruned branch and the
envelope-shaped leaf marker with its result labels for the branch-end symbol guide.
The leaf-marker figure is scaled to 130% of its captured size for readability.
The leaf calculation figure is captured with the tree zoomed in and cropped
around the branch values and results.
The compact-tree decision node is captured at twice its fitted zoom.
The solution-tree overview expands two branches along a path and fits the result
to the canvas; the full tree is too dense to read at the standard viewport.

Every figure has an editable Markdown sidecar with the same basename, for example
`issues/button - Create Issue.png` and `issues/button - Create Issue.md`.
Create the sidecar in `src/content/docs/workflow/figures/<page>/` before adding a new `shot()`.
Use a heading, a short description of the action or visible state, and a relative
image link; see the [figure source layout](../src/content/docs/workflow/figures/README.md).
These fragments are merged into page guides using an explicit editorial order.

Capture reads the sidecar before taking each screenshot and fails if it is missing
or empty. It never regenerates the source prose, so recapturing preserves edits.
With `--out`, the matching sidecars are copied alongside the screenshots; edit the
source files under `src/content/docs/workflow/figures/`, not the output copies.

## Merging page guides

```bash
node tools/merge-guides.mjs          # rebuild the 12 page guides under src/content/docs/workflow/pages/
node tools/merge-guides.mjs --check  # fail if a guide differs from its sources
```

Edit [`guides.mjs`](./guides.mjs) to change section headings, introductions, or the
order of figures. The order follows user tasks, not capture order or filenames.
Edit the figure sidecars to change the individual descriptions. Do not edit the
generated page guides directly: merging replaces them.

The order of guides in `guides.mjs` also sets their sidebar order. Keep it in
sync with the page links in `workflow/workflow.md`; the tests check this.

The merger preserves the source fragments, adjusts heading levels, and rebases image
links for the page guides. It fails on missing, duplicate, or unmerged figure
fragments. It needs no running app or API.

[`src/content/docs/workflow/workflow.md`](../src/content/docs/workflow/workflow.md) is the manually maintained process
index. The [assessment method](./assessment_method.md) is merged into the
generated Assessments guide alongside the Prisma workflow and figure descriptions.

Check figure/description pairs, generated guides, and their links:

```bash
node --test tools/figure-descriptions.test.mjs tools/merge-guides.test.mjs
```

`src/content/docs/workflow/figures/versions.json` records the web/API commits, project file, theme
and viewport the figures were captured from. `setup.sh status` compares the
checked-out sources against it and warns when the figures are stale.
