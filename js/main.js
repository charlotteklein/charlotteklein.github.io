/* Builds the page from PORTFOLIO (js/data.js). You shouldn't need to edit this for content changes. */
(function () {
  "use strict";

  const data = window.PORTFOLIO || (typeof PORTFOLIO !== "undefined" ? PORTFOLIO : null);
  if (!data) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Small helper: el("p", { class: "x" }, "text", childNode, ...) */
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === undefined || value === null || value === false) continue;
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === "") continue;
      node.append(child instanceof Node ? child : document.createTextNode(child));
    }
    return node;
  }

  /* Turns "text [label](https://example.com) more text" into text plus safe links. Web addresses open in a new tab;
     "#<tab>" links switch tabs. Used for stop notes, details and project overviews in data.js. */
  function richText(str) {
    const parts = [];
    const link = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[\w-]+)\)/g;
    let last = 0, match;
    while ((match = link.exec(str))) {
      const external = !match[2].startsWith("#");
      parts.push(str.slice(last, match.index));
      parts.push(el("a", { href: match[2], target: external && "_blank", rel: external && "noopener" }, match[1]));
      last = link.lastIndex;
    }
    parts.push(str.slice(last));
    return parts;
  }

  function fillList(id, items, render) {
    const list = document.getElementById(id);
    if (list) list.replaceChildren(...items.map(render));
  }

  /* ---------- Pebble lists (interests, skills) ---------- */
  const pebble = (text) => el("li", null, text);
  fillList("interests", data.interests || [], pebble);
  fillList("skills", data.skills || [], pebble);

  /* ---------- Experience: callouts around the map + timeline bar ----------
     One box per experience, capped by a round close-up of its home water and tied to that water on the world map.
     Waters in the Americas put their box left of the map, the rest go right, unless the experience sets "side". A line
     from the right to a water in the Americas curves around under the map. Newest is on top. The bar underneath
     runs oldest to newest, shaded from deep to shallow water. Hovering or focusing a box, its bar segment or its
     map dot highlights all of them. */
  const stops = data.experience || [];
  const depthLevels = 4; // ocean depth shades (data-depth in style.css), newest first
  // "2018-2022" → [2018, 2022]; "2021" → [2021, 2021]; "2026-present" → [2026, this year]
  const span = (stop) => {
    const [from, to = from] = String(stop.year).split("-");
    return [Number(from), to === "present" ? new Date().getFullYear() : Number(to)];
  };
  const newestFirst = [...stops.keys()].sort((a, b) => span(stops[b])[0] - span(stops[a])[0]);
  const depthOf = (index) => Math.min(newestFirst.indexOf(index), depthLevels - 1);
  const experience = document.querySelector(".experience");
  const chart = document.getElementById("chart");
  const leader = document.getElementById("leader");

  /* The map and the close-ups. The shapes come ready projected from js/map-shapes.js. */
  const svg = (tag, attrs, ...children) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children);
    return node;
  };
  const dotX = (name) => MAP_SHAPES.waters[name].dot[0];
  // West to east, so the lines from two close-ups on one box don't cross.
  const watersOf = (index) => (stops[index].waters || []).filter((name) => MAP_SHAPES.waters[name]).sort((a, b) => dotX(a) - dotX(b));
  const inAmericas = (index) => {
    const names = watersOf(index);
    return names.length > 0 && names.reduce((sum, name) => sum + dotX(name), 0) / names.length < 400; // the world is 1000 wide
  };

  const sideOf = (index) => stops[index].side || (inAmericas(index) ? "left" : "right");

  function closeUp(name, id) {
    const shape = MAP_SHAPES.waters[name];
    return svg("svg", { class: "closeup", viewBox: "0 0 100 100", "data-water": name, "aria-hidden": "true" },
      svg("clipPath", { id }, svg("circle", { cx: 50, cy: 50, r: 50 })),
      svg("g", { "clip-path": `url(#${id})` },
        svg("rect", { width: 100, height: 100, class: shape.sea ? "chart__water" : "chart__land" }),
        svg("path", { d: shape.land, class: "chart__land" }),
        svg("path", { d: shape.water, class: "chart__water" }),
        svg("path", { d: shape.highlight, class: "chart__highlight" })
      ),
      svg("circle", { cx: 50, cy: 50, r: 50, class: "closeup__rim" })
    );
  }

  // Highlights everything that belongs to one experience (null: nothing). Its line and dot move to the front.
  function setActive(index) {
    experience.querySelectorAll("[data-index]").forEach((node) => {
      const active = index !== null && Number(node.dataset.index) === index;
      node.classList.toggle("is-active", active);
      if (active && node instanceof SVGElement) node.parentNode.append(node);
    });
  }

  // While the pointer or focus is on it, a box, segment or dot highlights its experience; leaving falls back to
  // whichever one still has focus.
  function linkHighlight(node, index) {
    const restore = () => {
      const focused = experience.contains(document.activeElement) && document.activeElement.closest("[data-index]");
      setActive(focused ? Number(focused.dataset.index) : null);
    };
    ["pointerenter", "focusin"].forEach((type) => node.addEventListener(type, () => setActive(index)));
    ["pointerleave", "focusout"].forEach((type) => node.addEventListener(type, restore));
  }

  const cardFor = (index) => experience.querySelector(`.stop[data-index="${index}"] .stop__card`);

  function stopBox(index) {
    const stop = stops[index];
    const names = watersOf(index);
    const body = [
      stop.note ? el("p", null, richText(stop.note)) : null,
      stop.skillsTitle ? el("h4", null, stop.skillsTitle) : null,
      stop.skills?.length ? el("ul", { class: "stop__skills" }, stop.skills.map((skill) => el("li", null, skill))) : null,
      stop.details?.length ? el("ul", { class: "stop__roles" }, stop.details.map((role) => el("li", null,
        el("h4", null, role.title),
        el("p", { class: "stop__when" }, role.when),
        el("p", null, richText(role.text))
      ))) : null,
      stop.image ? el("img", { class: "stop__image", src: stop.image, alt: stop.imageAlt || stop.place, loading: "lazy" }) : null
    ].filter(Boolean);

    const card = el("article", { class: "stop__card", tabindex: "0", "aria-labelledby": `stop-${index}` },
      el("div", { class: "stop__caps" }, names.map((name, n) => closeUp(name, `closeup-${index}-${n}`))),
      el("p", { class: "stop__when" }, el("em", null, `Local Waterbody: ${stop.waterLabel || names.join(" + ")}`), `\n${stop.year}`), // water first, under its close-up
      el("h3", { class: "stop__place", id: `stop-${index}` }, stop.place),
      stop.subtitle ? el("p", { class: "stop__subtitle" }, stop.subtitle) : null,
      body.length ? el("span", { class: "stop__hint", "aria-hidden": "true" }, "Details +") : null,
      body.length ? el("div", { class: "stop__body stop__more" }, body) : null
    );
    card.addEventListener("keydown", (event) => { if (event.key === "Escape") document.activeElement.blur(); });

    // --rank keeps phones, where the two columns merge into one, listed newest first
    const box = el("li", { class: "stop", "data-index": index, "data-depth": depthOf(index), style: `--rank: ${newestFirst.indexOf(index) + 1}` }, card);
    linkHighlight(box, index);
    return box;
  }

  ["left", "right"].forEach((side) => fillList(`stops-${side}`, newestFirst.filter((index) => sideOf(index) === side), stopBox));

  // The bar: one segment per experience, at least a year wide; overlapping ones drop to a second row.
  function initTimeline() {
    if (!stops.length) return;
    const spans = stops.map((stop, index) => {
      const [from, to] = span(stop);
      return { index, from, end: stop.barEnd ?? Math.max(to, from + 1) };
    }).sort((a, b) => a.from - b.from || b.end - a.end);
    const first = spans[0].from;
    const total = Math.max(...spans.map((s) => s.end)) - first;
    const rowEnds = [];

    fillList("timeline-track", spans, ({ index, from, end }) => {
      let row = rowEnds.findIndex((rowEnd) => rowEnd <= from);
      if (row < 0) row = rowEnds.length;
      rowEnds[row] = end;
      const segment = el("li", { class: "segment", "data-index": index, "data-depth": depthOf(index), style: `--start: ${((from - first) / total) * 100}%; --length: ${((end - from) / total) * 100}%; --row: ${row}` },
        el("button", { type: "button", "aria-label": `${stops[index].place}, ${stops[index].year}`, title: stops[index].place, onclick: () => cardFor(index).focus() }, stops[index].label || stops[index].place)
      );
      linkHighlight(segment, index);
      return segment;
    });
    document.getElementById("timeline").style.setProperty("--rows", rowEnds.length);
    fillList("timeline-years", [...Array(total).keys()], (n) => el("li", null, first + n));
  }

  function initChart() {
    chart.append(
      svg("path", { d: MAP_SHAPES.sphere, class: "chart__water" }),
      svg("path", { d: MAP_SHAPES.land, class: "chart__land" }),
      svg("path", { d: MAP_SHAPES.lakes, class: "chart__water" })
    );
    // One dot on the world per home water; clicking it focuses that experience's box.
    stops.forEach((stop, index) => watersOf(index).forEach((name) => {
      const [cx, cy] = MAP_SHAPES.waters[name].dot;
      const dot = svg("circle", { class: "chart__dot", "data-index": index, "data-water": name, cx, cy, r: 7 }, svg("title", null, `${name}: ${stop.place}`));
      dot.addEventListener("click", () => cardFor(index).focus());
      linkHighlight(dot, index);
      chart.append(dot);
    }));
  }

  // A line from each close-up to its dot (hidden by CSS on narrow screens). The close-up nearest the map leaves
  // sideways along the top edge of its box; a second one goes up and over its neighbour. From the right side to the
  // Americas, the line swings under the map and comes up through the Pacific.
  function drawLeaders() {
    if (!experience.offsetParent) return; // another tab is showing
    const base = experience.getBoundingClientRect();
    const map = chart.getBoundingClientRect();
    const [mapLeft, mapTop] = [map.left - base.left, map.top - base.top];
    const credit = document.createRange(); // the map credit's text, which the curves must pass below
    credit.selectNodeContents(experience.querySelector(".map-credit"));
    const under = credit.getBoundingClientRect();
    let detours = 0; // each further curve runs outside the one before, so they don't cross
    const centre = (node) => {
      const box = node.getBoundingClientRect();
      return [box.left + box.width / 2 - base.left, box.top + box.height / 2 - base.top, box.width / 2];
    };
    const lines = [...experience.querySelectorAll(".stop")].flatMap((stop) => {
      const onLeft = stop.parentElement.id === "stops-left";
      const side = onLeft ? 1 : -1; // which way the map is
      const card = stop.querySelector(".stop__card").getBoundingClientRect();
      const edge = (onLeft ? card.right : card.left) - base.left;
      const circles = [...stop.querySelectorAll(".closeup")];
      return circles.map((circle, n) => {
        const [cx, cy, r] = centre(circle);
        const [x, y] = centre(chart.querySelector(`.chart__dot[data-water="${circle.dataset.water}"]`));
        const nearest = n === (onLeft ? circles.length - 1 : 0);
        const points = nearest
          ? [[cx + side * r, cy], [edge, cy], [x, y]]
          : [[cx, cy - r], [cx, cy - r - 8], [edge, cy - r - 8], [x, y]];
        const around = !onLeft && inAmericas(Number(stop.dataset.index));
        if (around) points.pop(); // the curve below takes the place of the straight run to the dot
        let path = points.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join("");
        if (around) {
          const turnX = mapLeft + map.width * 0.08;
          const lowX = Math.max(under.left - base.left + 20, turnX + 100); // leaves room for a round turn
          const highX = under.right - base.left + 8;
          const lowY = Math.max(cy, under.bottom - base.top + 14 + 20 * detours);
          const midX = (edge + highX) / 2;
          path += `C${midX} ${cy} ${midX} ${lowY} ${highX} ${lowY}L${lowX} ${lowY}` +
            `C${turnX} ${lowY} ${turnX - 24 * detours} ${mapTop + map.height * 0.8} ${x} ${y}`;
          detours++;
        }
        return svg("g", { "data-index": stop.dataset.index },
          svg("path", { d: path, class: "leader__halo" }),
          svg("path", { d: path, class: "leader__line" }),
          svg("circle", { cx: x, cy: y, r: 3.5, class: "leader__end" })
        );
      });
    });
    const active = experience.querySelector(".stop.is-active");
    leader.replaceChildren(...lines);
    if (active) setActive(Number(active.dataset.index)); // keep the highlight through a redraw
  }

  initChart();
  initTimeline();
  const redraw = new ResizeObserver(drawLeaders);
  [experience, ...experience.querySelectorAll(".stop")].forEach((node) => redraw.observe(node));

  /* ---------- Projects + filter ---------- */
  const typeLabel = { academic: "Academic", professional: "Professional" };

  const tagList = (project, cls) =>
    project.tags?.length ? el("ul", { class: cls }, project.tags.map((t) => el("li", null, t))) : null;
  const image = (project, cls) =>
    project.image ? el("img", { class: cls, src: project.image, alt: project.imageAlt || project.title, loading: "lazy" }) : null;

  /* A tile is one article with a single button (the title) stretched over the whole tile, so the entire tile is
     clickable and keyboard users get one tab stop per project. Clicking opens the details dialog below. */
  const dialog = document.getElementById("project-dialog");
  const dialogBody = document.getElementById("project-dialog-body");

  // data-shape fixes each card's corner shape, so it doesn't change as the carousel reorders the list.
  fillList("project-list", data.projects || [], (project, i) =>
    el("li", { "data-type": project.type, "data-shape": i % 3 },
      el("article", { class: "card" },
        image(project, "card__image"),
        el("span", { class: "card__type" }, typeLabel[project.type] || project.type),
        el("h3", null, el("button", { type: "button", class: "card__open", "aria-haspopup": "dialog", onclick: () => openProject(project) }, project.title)),
        el("div", { class: "card__meta" }, project.meta),
        el("p", null, project.summary),
        tagList(project, "card__tags"),
        el("span", { class: "card__more", "aria-hidden": "true" }, "Details +")
      )
    )
  );

  /* Banner slideshow for a project with several pictures (project.slides in data.js): crossfades every few
     seconds, pauses while the pointer or keyboard focus is on it, and the dots jump to a picture.
     With "reduce motion" on, it doesn't advance by itself. */
  let slideTimer = null;
  const stopSlides = () => { clearInterval(slideTimer); slideTimer = null; };

  function slideshow(slides) {
    let current = 0;
    const items = slides.map((slide) => el("img", { class: "slides__item", src: slide.src, alt: slide.alt || "" }));
    const caption = el("p", { class: "slides__caption", "aria-live": "off" });
    const dots = slides.map((_, i) => el("button", { type: "button", class: "slides__dot", "aria-label": `Show picture ${i + 1} of ${slides.length}`, onclick: () => { show(i); start(); } }));

    function show(i) {
      current = (i + slides.length) % slides.length;
      items.forEach((img, n) => { img.classList.toggle("is-active", n === current); img.setAttribute("aria-hidden", String(n !== current)); });
      dots.forEach((dot, n) => dot.setAttribute("aria-current", String(n === current)));
      caption.textContent = slides[current].caption || "";
    }
    function start() {
      stopSlides();
      if (!reduceMotion && slides.length > 1) slideTimer = setInterval(() => show(current + 1), 4000);
    }

    const root = el("div", { class: "slides", role: "group", "aria-roledescription": "carousel", "aria-label": "Project pictures" },
      el("div", { class: "slides__frame" }, ...items),
      el("div", { class: "slides__bar" }, caption, el("div", { class: "slides__dots" }, ...dots))
    );
    root.addEventListener("pointerenter", stopSlides);
    root.addEventListener("focusin", stopSlides);
    root.addEventListener("pointerleave", start);
    root.addEventListener("focusout", start);
    show(0);
    start();
    return root;
  }

  function openProject(project) {
    const hasLink = project.link && project.link !== "#";
    stopSlides();
    // replaceChildren() would print "null" for missing parts (no image, no overview, no link), so drop them first.
    dialogBody.replaceChildren(...[
      project.slides?.length ? slideshow(project.slides) : image(project, "dialog__image"),
      el("span", { class: "card__type" }, typeLabel[project.type] || project.type),
      el("h2", { id: "project-dialog-title" }, project.title),
      el("div", { class: "card__meta" }, project.meta),
      tagList(project, "card__tags"),
      el("h3", null, "Project Description:"),
      el("p", null, project.description || project.summary),
      project.overviewIntro || project.overview?.length ? el("h3", null, "Key Overview:") : null,
      project.overviewIntro ? el("p", null, richText(project.overviewIntro)) : null,
      project.overview?.length ? el("ul", { class: "dialog__overview" }, project.overview.map((point) => el("li", null, richText(point)))) : null,
      hasLink ? el("a", { class: "button", href: project.link, target: "_blank", rel: "noopener" }, "Link to work") : null
    ].filter(Boolean));
    dialog.scrollTop = 0;
    dialog.showModal();
  }

  // Close with the X button or by clicking the dimmed area outside the dialog (Esc works natively).
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
  });
  dialog.addEventListener("close", stopSlides);

  /* ---------- Project carousel ----------
     Loops by sliding the list one card, then moving the card that left to the other end. Advances by itself, except
     while hovered, keyboard-focused, hidden, behind the dialog, or with "reduce motion" on. Arrows and swipes work too. */
  const carousel = document.getElementById("project-carousel");
  const track = document.getElementById("project-list");
  const controls = carousel.querySelector(".carousel__controls");
  const shownCards = () => [...track.children].filter((item) => !item.hidden);
  const perView = () => Number(getComputedStyle(track).getPropertyValue("--per-view"));

  // Only the cards in view can be focused or clicked; the arrows hide when everything already fits.
  function updateCarousel() {
    const items = shownCards();
    items.forEach((item, i) => { item.inert = i >= perView(); });
    controls.hidden = items.length <= perView();
  }

  function moveCarousel(step) {
    const items = shownCards();
    if (items.length <= perView() || track.getAnimations().length) return;
    const distance = items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const frames = [{ transform: "none" }, { transform: `translateX(-${distance}px)` }];
    if (step < 0) { track.prepend(items[items.length - 1]); frames.reverse(); }
    track.animate(frames, { duration: reduceMotion ? 0 : 600, easing: "ease-in-out" }).onfinish = () => {
      if (step > 0) track.append(items[0]);
      updateCarousel();
    };
  }

  carousel.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => moveCarousel(Number(button.dataset.step)));
  });

  let swipeFrom = null;
  carousel.addEventListener("pointerdown", (event) => { swipeFrom = event.pointerType === "touch" ? event.clientX : null; });
  carousel.addEventListener("pointerup", (event) => {
    if (swipeFrom !== null && Math.abs(event.clientX - swipeFrom) > 40) moveCarousel(event.clientX < swipeFrom ? 1 : -1);
  });

  if (!reduceMotion) setInterval(() => {
    const paused = dialog.open || !carousel.offsetParent || carousel.matches(":hover") || carousel.querySelector(":focus-visible");
    if (!paused) moveCarousel(1);
  }, 5000);

  new ResizeObserver(updateCarousel).observe(track);

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelectorAll("#project-list > li").forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.type !== filter;
      });
      updateCarousel();
    });
  });

  /* ---------- Reflections ---------- */
  const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" });
  const journal = document.getElementById("journal");
  if (journal) {
    journal.replaceChildren(...(data.reflections || []).map((entry) =>
      el("article", { class: "entry" },
        el("time", { datetime: entry.date }, dateFormat.format(new Date(entry.date + "T12:00:00"))),
        el("div", null,
          el("h3", null, entry.title),
          el("p", null, entry.excerpt),
          entry.body ? el("details", null, el("summary", null, "Read the full reflection"), el("p", null, entry.body)) : null
        )
      )
    ));
  }

  /* ---------- Tabs ----------
     Each tab button has data-tab="<name>"; its panel is #panel-<name> and its URL hash is #<name>. */
  const tabs = [...document.querySelectorAll(".tab")];
  const names = tabs.map((tab) => tab.dataset.tab);

  function showTab(name) {
    if (!names.includes(name)) name = names[0];
    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === name;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById("panel-" + tab.dataset.tab).hidden = !selected;
    });
    document.querySelector(".page").scrollTop = 0; // each tab starts at its top
  }

  const tabFromHash = () => location.hash.slice(1);

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => { location.hash = tab.dataset.tab; });
    tab.addEventListener("keydown", (event) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = tabs[(next + tabs.length) % tabs.length];
      target.focus();
      location.hash = target.dataset.tab;
    });
  });

  // Ignore other hashes (e.g. the skip link's #main) so they don't switch tabs.
  window.addEventListener("hashchange", () => { if (names.includes(tabFromHash())) showTab(tabFromHash()); });
  showTab(tabFromHash());

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
