// Add confirmed publications here. See README.md for the entry format.
const publications = [];

if (publications.length > 0) {
  const list = document.createElement("ol");
  list.className = "publication-list";
  list.setAttribute("role", "list");

  const newestFirst = [...publications].sort((a, b) => b.year - a.year);
  for (const paper of newestFirst) {
    const item = document.createElement("li");
    item.className = "publication";

    const title = document.createElement("h3");
    title.textContent = paper.title;
    item.append(title);

    const authors = document.createElement("p");
    for (const [index, author] of paper.authors.entries()) {
      if (index > 0) authors.append(", ");
      if (author === "Yaoyuan Guo") {
        const owner = document.createElement("strong");
        owner.textContent = author;
        authors.append(owner);
      } else {
        authors.append(author);
      }
    }
    item.append(authors);

    const venue = document.createElement("p");
    venue.className = "publication-venue";
    venue.textContent = [paper.venue, paper.year].filter(Boolean).join(" · ");
    item.append(venue);

    const links = document.createElement("p");
    links.className = "publication-links";
    for (const [label, url] of Object.entries(paper.links ?? {})) {
      if (!URL.canParse(url) || new URL(url).protocol !== "https:") continue;
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = url;
      link.textContent = label;
      link.setAttribute("aria-label", `${label}: ${paper.title}`);
      links.append(link);
    }
    if (links.childElementCount > 0) item.append(links);

    list.append(item);
  }

  document.querySelector("#publication-content").replaceChildren(list);
}
