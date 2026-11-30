# pewpew-play

Built output only, served by GitHub Pages from this branch (`gh-pages`).
Unlisted: `robots.txt` disallows everything and every page is `noindex`. No
source lives here.

Each project owns one top-level folder and is reached only by its own link.

## Rules for anything that publishes here

1. **The root lists nothing, on purpose.** Someone given one link must not
   be shown the others. Never add an index, a menu, a sitemap, or a link
   from one folder to another; `index.html` at the root stays blank and this
   file names no project.
2. **Touch only your own folder.** Replace its contents; leave every other
   path as you found it.
3. **Commit on top of the branch as it stands.** Never an orphan commit,
   never a force push: either one deletes everybody else's work.
4. If a push is rejected because someone else landed first, pull with
   rebase and push again.
5. Built output only: no source, no sourcemaps.
6. Commit subject: `<project> <source sha>: <what changed>`, so a build on
   a phone can be matched to its code.
