# Yaoyuan Guo · Academic homepage

This site uses Dadang NH’s [as-folio](https://github.com/dadangnh/as-folio) Astro template.
GitHub Pages builds and publishes updates committed to `main`.

- Edit `src/data/about.mdx` to update About Me.
- Add a Markdown file in `src/content/announcements/` to update News. Set a `date` in the front matter and put the announcement in the body.
- Add BibTeX entries to `src/data/papers.bib` to update Publications. Set `selected = {true}` on papers to feature on the homepage.
- Edit `src/config/site.ts` to update the name, affiliation, or navigation.
- Replace `public/assets/img/prof_pic.jpg` to update the photo.

To preview locally, use Node.js 24 and run `corepack yarn install --immutable`
followed by `corepack yarn dev`.
