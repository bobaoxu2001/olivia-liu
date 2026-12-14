(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const views = JSON.parse(one("#views").textContent);
  const menu = one(".menu-button");
  const filters = one(".filters");
  const projects = all("[data-project]");
  const jobs = all(".job");
  const skills = all("#skills [data-tags]");
  const jobPoints = jobs.map(job => [...job.querySelectorAll("li")]);
  const routes = all("[data-route]");
  const sections = all(".nav-links a");
  const homeTitle = document.title;

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!event.target.closest(".nav")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.documentElement.classList.add("enhanced");

  const copy = one("[data-copy]");
  if (navigator.clipboard?.writeText) {
    copy.hidden = false;
    let reset;
    copy.addEventListener("click", async () => {
      const feedback = one("[data-feedback]");
      const email = one(".email").textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copy.classList.add("copied");
        feedback.textContent = "Email copied";
      } catch {
        feedback.textContent = "Select the email address to copy it.";
      }
      feedback.classList.remove("sr");
      clearTimeout(reset);
      reset = setTimeout(() => {
        copy.classList.remove("copied");
        feedback.textContent = "";
        feedback.classList.add("sr");
      }, 2500);
    });
  }

  const chooser = one("#resumes");
  for (const button of all("[data-choose]")) {
    button.addEventListener("click", () => chooser.showModal());
  }
  chooser.addEventListener("click", event => {
    if (event.target.closest("a")) chooser.close();
    if (event.target !== chooser) return;
    const box = chooser.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) chooser.close();
  });

  function currentKey() {
    const key = new URL(location.href).searchParams.get("focus");
    // Existing finance/FP&A campaign links originally downloaded FP&A.
    if (key === "fin") return "fpa";
    return Object.hasOwn(views, key) ? key : "all";
  }

  function withFocus(url, key) {
    if (key === "all") url.searchParams.delete("focus");
    else url.searchParams.set("focus", key);
    return url;
  }

  function syncLinks(key) {
    const view = views[key];
    for (const a of routes) {
      a.href = withFocus(new URL(a.href), key);
    }
    for (const button of all("[data-choose]")) button.hidden = Boolean(view.pdf);
    for (const a of all("[data-resume]")) {
      a.hidden = !view.pdf;
      if (!view.pdf) {
        for (const attr of ["href", "download", "title", "aria-label"]) a.removeAttribute(attr);
        continue;
      }
      a.href = view.url;
      a.download = view.download;
      a.title = `Download ${view.label} résumé (PDF)`;
      a.setAttribute("aria-label", a.title);
    }
  }

  function showGroup(id, items, relevant, expanded) {
    const button = one('[data-expand="' + id + '"]');
    const type = id === "work-list" ? "projects" : "roles";
    items.forEach(item => { item.hidden = !expanded && !relevant.includes(item); });
    button.hidden = relevant.length === items.length;
    button.setAttribute("aria-expanded", String(expanded));
    button.querySelector("span").textContent = expanded
      ? "Show relevant " + type
      : `View all ${items.length} ${type}`;
  }

  function update(key, announce = false) {
    const view = views[key];
    syncLinks(key);
    if (!filters) {
      // Follow the same case order as the referring portfolio view.
      const catalog = JSON.parse(one("#catalog").textContent);
      const slugs = [...new Set([...(view.work || []), ...Object.keys(catalog)])];
      const study = one("[data-study]").dataset.study;
      const next = slugs[(slugs.indexOf(study) + 1) % slugs.length];
      const link = one(".next-link");
      link.href = withFocus(new URL("/projects/" + next + "/", location.href), key);
      link.querySelector("[data-next]").textContent = catalog[next];
      return;
    }
    const matches = item => key === "all" || item.dataset.tags.split(" ").includes(key);
    const priority = view.work?.map(slug => projects.find(p => p.dataset.project === slug)) || projects;
    const relevantJobs = jobs.filter((_,i) => jobPoints[i].some(matches));
    one("[data-role]").textContent = view.role;
    one("[data-intro]").textContent = view.intro;
    document.title = key === "all" ? homeTitle : "Olivia Liu | " + view.role;
    one("#focus").value = key;
    all("[data-focus]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.focus === key)));

    // Keep the DOM reading order consistent with the tailored visual order.
    one("#work-list").append(...new Set([...priority, ...projects]));
    const byRelevance = (a, b) => matches(b) - matches(a);
    jobs.forEach((job, i) => job.querySelector("ul").append(...[...jobPoints[i]].sort(byRelevance)));
    one("#skills dl").append(...[...skills].sort(byRelevance));
    showGroup("work-list", projects, priority, false);
    showGroup("job-list", jobs, relevantJobs, false);
    one('[data-expand="work-list"]').onclick = e =>
      showGroup("work-list", projects, priority, e.currentTarget.getAttribute("aria-expanded") !== "true");
    one('[data-expand="job-list"]').onclick = e =>
      showGroup("job-list", jobs, relevantJobs, e.currentTarget.getAttribute("aria-expanded") !== "true");
    if (announce) one("[data-status]").textContent =
      `${view.label}. Showing ${priority.length} projects and ${relevantJobs.length} roles. Résumé updated.`;
  }

  function select(key) {
    if (key === currentKey()) return;
    const anchor = filters.getBoundingClientRect().top;
    history.replaceState(null, "", withFocus(new URL(location.href), key));
    applied = key;
    update(key, true);
    // A longer introduction must not move the selector out from under the pointer.
    if (anchor <= one(".mast").offsetHeight + 4) {
      window.scrollBy({top: filters.getBoundingClientRect().top - anchor, behavior: "instant"});
    }
  }

  if (filters) {
    filters.hidden = false;
    all("[data-focus]").forEach(b => b.addEventListener("click", () => select(b.dataset.focus)));
    one("#focus").addEventListener("change", e => select(e.target.value));
    jobs[0].open = true;
    function highlight() {
      const active = sections.filter(a => one(a.hash).getBoundingClientRect().top <= 130).pop();
      const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      sections.forEach(a => {
        if (a === (last ? sections.at(-1) : active)) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", highlight, {passive: true});
    highlight();
  }
  let applied = currentKey();
  update(applied);
  window.addEventListener("popstate", () => {
    if (currentKey() !== applied) update(currentKey());
    applied = currentKey();
  });
})();
