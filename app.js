(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- mobile menu ----------
  const menuBtn = $(".menu"), nav = $(".nav nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });

  // ---------- countdown to the Demo Day ----------
  const demo = new Date("2027-02-15T10:00:00+05:30");
  const days = Math.ceil((demo - new Date()) / 864e5);
  $("#countdown").textContent = days > 0
    ? `${days} days to the Demo Day (mid-February 2027)`
    : "Demo Day: February 2027";

  // ---------- chips helper ----------
  function chips(container, options, onPick, initial) {
    container.innerHTML = options.map(o =>
      `<button class="chip" data-v="${esc(o.v)}" aria-pressed="${o.v === initial}">${esc(o.label)}</button>`).join("");
    container.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      container.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
      onPick(b.dataset.v);
    });
  }

  // ---------- showcase projects ----------
  const grid = $("#projectGrid");
  const allSkills = [...new Set(PROJECTS.flatMap(p => p.skills))];
  function renderProjects(skill) {
    const list = skill === "all" ? PROJECTS : PROJECTS.filter(p => p.skills.includes(skill));
    grid.innerHTML = list.map(p => `
      <button class="card project ${p.flagship ? "hl" : ""}" data-id="${p.id}">
        ${p.flagship ? '<span class="badge">Flagship</span>' : ""}
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <p class="skills">${p.skills.map(s => `<span>${esc(s)}</span>`).join("")}</p>
        <p class="opens">Opens doors at: ${esc(p.firms)}</p>
      </button>`).join("");
  }
  chips($("#skillChips"), [{ v: "all", label: "All" }, ...allSkills.map(s => ({ v: s, label: s }))], renderProjects, "all");
  renderProjects("all");

  const dlg = $("#projectDialog");
  grid.addEventListener("click", e => {
    const card = e.target.closest(".project"); if (!card) return;
    const p = PROJECTS.find(x => x.id === card.dataset.id);
    $("#dlgBody").innerHTML = `
      <p class="eyebrow">${p.flagship ? "Flagship showcase project" : "Showcase project"}</p>
      <h3 id="dlgTitle">${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <dl>
        <dt>Public data</dt><dd>${esc(p.data)}</dd>
        <dt>Skills on show</dt><dd>${esc(p.skillText)}</dd>
        <dt>Roles it signals</dt><dd>${esc(p.roles)}</dd>
        <dt>Firms it helps us approach</dt><dd>${esc(p.firms)}</dd>
      </dl>
      <p class="tag">Six-week plan</p>
      <ol class="plan">${p.plan.map(s => `<li>${esc(s)}</li>`).join("")}</ol>`;
    dlg.showModal();
  });
  $(".close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  // ---------- flagship stepper ----------
  const stepper = $("#stepper"), stepDetail = $("#stepDetail");
  stepper.innerHTML = FLAGSHIP_STEPS.map((s, i) =>
    `<li><button data-i="${i}" aria-pressed="${i === 0}"><span>${esc(s.wk)}</span>${esc(s.title)}</button></li>`).join("");
  const showStep = i => {
    const s = FLAGSHIP_STEPS[i];
    stepDetail.innerHTML = `<p class="wk">${esc(s.wk)} · ${esc(s.title)}</p><p>${esc(s.text)}</p>`;
    stepper.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.i == i));
  };
  stepper.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showStep(+b.dataset.i); });
  showStep(0);

  // ---------- firms explorer ----------
  let tier = "all", query = "";
  const firmList = $("#firmList");
  function renderFirms() {
    const q = query.trim().toLowerCase();
    const list = FIRMS.filter(f => (tier === "all" || f.tier === tier) &&
      (!q || (f.name + " " + f.sector + " " + f.project).toLowerCase().includes(q)));
    $("#firmCount").textContent = `Showing ${list.length} of ${FIRMS.length} firms. Click a firm to see the project we would propose.`;
    firmList.innerHTML = list.map(f => `
      <details class="firm tier-${f.tier}">
        <summary>
          <span class="tier">${f.tier}</span>
          <span class="fname">${esc(f.name)}</span>
          <span class="sector">${esc(f.sector)}</span>
        </summary>
        <div class="firm-body">
          <p><b>Proposed project:</b> ${esc(f.project)}</p>
          ${f.link ? `<p><b>Link to SSE:</b> ${esc(f.link)}</p>` : ""}
        </div>
      </details>`).join("") || '<p class="sub">No firms match.</p>';
  }
  chips($("#tierChips"), [{ v: "all", label: "All 20" }, ...Object.entries(TIERS).map(([v, label]) => ({ v, label }))],
    v => { tier = v; renderFirms(); }, "all");
  $("#firmSearch").addEventListener("input", e => { query = e.target.value; renderFirms(); });
  renderFirms();

  // ---------- timeline ----------
  const today = new Date();
  function renderTimeline(track) {
    $("#timelineList").innerHTML = TIMELINE.map(t => {
      const s = new Date(t.start), e = new Date(t.end + "T23:59:59");
      const state = today > e ? "done" : today >= s ? "now" : "next";
      const rows = [];
      if (track !== "live") rows.push(`<p><span class="lbl">Showcase</span>${esc(t.showcase)}</p>`);
      if (track !== "showcase") rows.push(`<p><span class="lbl">Live</span>${esc(t.live)}</p>`);
      return `<li class="${state}"><p class="when">${esc(t.when)}${state === "now" ? ' <span class="nowtag">This week</span>' : ""}</p>${rows.join("")}</li>`;
    }).join("");
  }
  chips($("#trackChips"), [{ v: "both", label: "Both tracks" }, { v: "showcase", label: "Showcase" }, { v: "live", label: "Live projects" }], renderTimeline, "both");
  renderTimeline("both");

  // ---------- decisions checklist ----------
  const KEY = "sse-live-projects-decisions";
  let ticked = [];
  try { ticked = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) {}
  const cl = $("#checklist");
  cl.innerHTML = DECISIONS.map((d, i) =>
    `<li><label><input type="checkbox" data-i="${i}" ${ticked.includes(i) ? "checked" : ""}><span class="n">${i + 1}</span><span>${esc(d)}</span></label></li>`).join("");
  function updateBar() {
    const n = cl.querySelectorAll("input:checked").length;
    $("#approvalBar").style.width = (n / DECISIONS.length * 100) + "%";
    $("#approvalLabel").textContent = n === DECISIONS.length
      ? "All five approved. Outreach can start."
      : `${n} of ${DECISIONS.length} approved`;
  }
  cl.addEventListener("change", () => {
    ticked = [...cl.querySelectorAll("input:checked")].map(x => +x.dataset.i);
    try { localStorage.setItem(KEY, JSON.stringify(ticked)); } catch (_) {}
    updateBar();
  });
  updateBar();

  // ---------- reveal + count-up ----------
  function countUp(el) {
    if (el.dataset.text) { el.textContent = el.dataset.text; return; }
    const target = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = pre + target + suf; return; }
    const t0 = performance.now(), dur = 900;
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = pre + Math.round(target * (1 - Math.pow(1 - k, 3))) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count],[data-text]").forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.2 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
