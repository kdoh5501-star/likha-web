/* Creator Center — My services: creators submit a service, a Korean PM reviews it, sets the client price and publishes it.
   Creators only propose their own fee (₱). Client prices (₩) are set by LIKHA and are not shown here. */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const LIVE = !!(window.DB && window.DB.live), KEY = "likha-creator-subs";
  const CATS = [["shorts", "Short-form (Reels · Shorts · TikTok)"], ["long", "YouTube long-form"], ["thumb", "Thumbnails · Design"], ["motion", "Motion graphics"], ["ai", "AI video"], ["sub", "Subtitles · Translation"]];
  const catName = (k) => (CATS.find((c) => c[0] === k) || [k, k])[1];
  const PK = ["Basic", "Standard", "Premium"];
  const ST = { pending: ["In review", "warn"], changes: ["Changes requested", "acc"], approved: ["Live", "ok"], rejected: ["Not approved", ""], withdrawn: ["Withdrawn", ""] };
  const MAX_IMG = 6, MAX_MB = 5;
  let subs = null, loading = false, rerender = () => {}, draftImgs = null, busy = false;

  function toast(m) { const e = $("#toast"); if (!e) return; e.textContent = m; e.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => e.classList.remove("on"), 2600); }
  function demoLoad() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function demoSave() { try { localStorage.setItem(KEY, JSON.stringify(subs)); } catch (e) {} }
  async function load(force) {
    if (subs && !force) return;
    if (!LIVE) { subs = demoLoad(); return; }
    if (loading) return; loading = true;
    try { await DB.ready; subs = DB.auth.user ? await DB.services.mySubs() : []; } catch (e) { subs = []; toast(/service_submissions/.test(e.message || "") ? "Service submissions are not enabled yet. Please contact your PM." : e.message); }
    loading = false; rerender();
  }
  const fmtDate = (x) => new Date(x).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

  function vList() {
    if (!subs) { load(); return `<div class="ph"><div><h1>My services</h1></div></div><div class="panel"><p class="muted">Loading…</p></div>`; }
    const me = LIVE && DB.auth.user;
    if (LIVE && me && me.role !== "creator" && !["pm", "admin"].includes(me.role)) return `<div class="ph"><div><h1>My services</h1></div></div><div class="panel"><p>Only approved LIKHA creators can list services. Finish your application and test first.</p><a class="btn btn-dark" href="index.html#apply">Apply as a creator</a></div>`;
    return `<div class="ph"><div><h1>My services</h1><p>List what you can make for Korean clients. A Korean PM reviews each service, translates it for clients, sets the client price and publishes it on LIKHA.</p></div><a class="btn btn-accent" href="#services/new">+ New service</a></div>
      <div class="panel" style="margin-bottom:14px;background:var(--brand-soft);border-color:transparent"><h3 style="margin:0 0 6px">How it works</h3><ol class="sm" style="margin:0;padding-left:18px;line-height:1.8"><li>Describe the service and your 1–3 packages with your own fee in ₱.</li><li>A Korean PM reviews it (usually within 2 business days). You may get change requests.</li><li>Once approved, it goes live on likha.co.kr. When a client orders it, the task comes to you first.</li></ol></div>
      ${subs.length ? subs.map((s) => { const stt = ST[s.status] || [s.status, ""]; const fees = (s.packages || []).map((p) => "₱" + Number(p.fee_php || 0).toLocaleString("en-PH")).join(" / ");
        return `<a class="row svrow" href="#services/${s.id}" style="display:grid;grid-template-columns:72px 1fr auto;gap:14px;align-items:center;text-decoration:none;color:inherit">
          <span class="svthumb">${s.images && s.images[0] ? `<img src="${esc(s.images[0])}" alt="">` : ""}</span>
          <div style="min-width:0"><div class="t" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.title)}</div><div class="m sm muted">${esc(catName(s.cat))} · ${fees} · ${fmtDate(s.created_at)}</div>${s.admin_note && ["changes", "rejected"].includes(s.status) ? `<div class="sm" style="margin-top:4px;color:var(--accent)">PM: ${esc(s.admin_note)}</div>` : ""}</div>
          <span class="pill ${stt[1]}">${stt[0]}</span></a>`; }).join("")
        : `<div class="panel" style="text-align:center;padding:40px 20px"><h3>No services yet</h3><p class="muted">Add your first service. Show your best work and keep the packages simple.</p><a class="btn btn-accent" href="#services/new">+ New service</a></div>`}`;
  }

  function vForm(id) {
    if (!subs) { load(); return `<div class="panel"><p class="muted">Loading…</p></div>`; }
    const s = id === "new" ? null : subs.find((x) => String(x.id) === String(id));
    if (id !== "new" && !s) return `<div class="panel"><p>Service not found.</p><a class="btn btn-line" href="#services">Back</a></div>`;
    const ro = s && !["pending", "changes"].includes(s.status);
    if (draftImgs === null || draftImgs._for !== (s ? s.id : "new")) { draftImgs = (s ? (s.images || []).slice() : []); draftImgs._for = s ? s.id : "new"; }
    const pk = (s && s.packages) || [], v = (i, k, d) => esc(pk[i] && pk[i][k] != null ? pk[i][k] : d);
    const stt = s ? ST[s.status] || [s.status, ""] : null;
    const dis = ro ? "disabled" : "";
    return `<div class="ph"><div><a class="link" href="#services">← My services</a><h1 style="margin-top:6px">${s ? esc(s.title) : "New service"}</h1>${s ? `<p><span class="pill ${stt[1]}">${stt[0]}</span>${s.status === "approved" && s.service_id ? ` · <a href="index.html#service-${s.service_id}" target="_blank" rel="noopener">View on LIKHA</a>` : ""}</p>` : `<p>Write in English. Your PM translates it into Korean for clients.</p>`}</div></div>
      ${s && s.admin_note && ["changes", "rejected"].includes(s.status) ? `<div class="panel" style="border-color:var(--accent);margin-bottom:14px"><b>Note from your PM</b><p style="margin:6px 0 0;white-space:pre-line">${esc(s.admin_note)}</p></div>` : ""}
      <form id="svcF" class="panel" data-id="${s ? s.id : ""}">
        <div class="fld"><label>Category</label><select name="cat" class="sel" ${dis} required>${CATS.map(([k, n]) => `<option value="${k}" ${s && s.cat === k ? "selected" : ""}>${n}</option>`).join("")}</select></div>
        <div class="fld"><label>Service title</label><input name="title" maxlength="80" required ${dis} value="${esc(s ? s.title : "")}" placeholder="e.g. Reels & Shorts editing with Korean-style captions"></div>
        <div class="fld"><label>What you do</label><textarea name="description" rows="6" required ${dis} placeholder="What the client sends, what you deliver, your style, tools, and what makes your work good. 3–6 sentences.">${esc(s ? s.description : "")}</textarea></div>
        <div class="fld"><label>Packages <span class="muted" style="font-weight:500">· Basic is required. Fee = what you receive per order, in ₱.</span></label>
          <div class="pkgs">${PK.map((n, i) => `<div class="pkgc"><b>${n}${i ? ` <span class="muted" style="font-weight:500">(optional)</span>` : ""}</b>
            <input name="scope${i}" ${dis} ${i ? "" : "required"} value="${v(i, "scope", "")}" placeholder="${["1 short up to 60s, captions, BGM", "3 shorts, captions + SFX, cover", "5 shorts, hooks planned, cover"][i]}">
            <div class="pkgn"><label>Days<input name="days${i}" type="number" min="1" max="60" ${dis} value="${v(i, "days", "")}"></label><label>Revisions<input name="rev${i}" type="number" min="0" max="10" ${dis} value="${v(i, "rev", "")}"></label><label>Your fee ₱<input name="fee${i}" type="number" min="0" step="50" ${dis} value="${v(i, "fee_php", "")}"></label></div></div>`).join("")}</div></div>
        <div class="fld"><label>Images <span class="muted" style="font-weight:500">· up to ${MAX_IMG}, JPG/PNG/WebP, ${MAX_MB}MB each. The first image is the cover (4:3 works best).</span></label>
          <div class="imgs" id="svcImgs">${draftImgs.map((u, i) => `<span class="im">${i === 0 ? `<em>Cover</em>` : ""}<img src="${esc(u)}" alt="">${ro ? "" : `<button type="button" data-rmimg="${i}" aria-label="Remove">×</button>`}</span>`).join("")}${ro || draftImgs.length >= MAX_IMG ? "" : `<label class="im add"><input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden id="svcFile"><span>+ Add</span></label>`}</div></div>
        <div class="fld"><label>Portfolio links <span class="muted" style="font-weight:500">· YouTube, Drive, Behance…</span></label>${[0, 1, 2].map((i) => `<input name="link${i}" type="url" ${dis} value="${esc(((s && s.links) || [])[i] || "")}" placeholder="https://" style="margin-bottom:6px">`).join("")}</div>
        <div class="fld"><label>Note to PM <span class="muted" style="font-weight:500">(optional)</span></label><textarea name="note" rows="2" ${dis}>${esc(s ? s.note || "" : "")}</textarea></div>
        ${ro ? "" : `<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-accent" type="submit">${s && s.status === "changes" ? "Resubmit for review" : s ? "Save changes" : "Submit for review"}</button>${s && s.status === "pending" ? `<button class="btn btn-ghost" type="button" data-withdraw="${s.id}" style="color:var(--danger)">Withdraw</button>` : ""}</div>
        <p class="sm muted" style="margin-top:10px">By submitting, you confirm the images and samples are your own work or you have permission to use them.</p>`}
      </form>`;
  }

  function view(a, rr) { rerender = rr; if (!a) { draftImgs = null; return vList(); } return vForm(a); }

  async function addFiles(files) {
    for (const f of files) {
      if (draftImgs.length >= MAX_IMG) { toast(`Up to ${MAX_IMG} images`); break; }
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { toast("JPG, PNG or WebP only"); continue; }
      if (f.size > MAX_MB * 1048576) { toast(`${f.name}: over ${MAX_MB}MB`); continue; }
      try {
        let url;
        if (LIVE) { toast("Uploading…"); url = await DB.services.uploadImage(f); }
        else url = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f); });
        draftImgs.push(url);
      } catch (e) { toast(e.message || "Upload failed"); }
    }
    keepForm(); rerender();
  }
  /* keep typed values across re-render */
  let kept = null;
  function keepForm() { const f = $("#svcF"); if (!f) return; kept = {}; $$("input,textarea,select", f).forEach((el) => { if (el.name) kept[el.name] = el.value; }); }
  function restoreForm() { const f = $("#svcF"); if (!f || !kept) return; Object.keys(kept).forEach((k) => { if (f[k] && f[k].type !== "file") f[k].value = kept[k]; }); kept = null; }
  window.addEventListener("hashchange", () => { kept = null; });

  function collect(f) {
    const packages = [0, 1, 2].map((i) => ({ name: PK[i], scope: f["scope" + i].value.trim(), days: +f["days" + i].value || 0, rev: +f["rev" + i].value || 0, fee_php: +f["fee" + i].value || 0 })).filter((p) => p.scope);
    return { cat: f.cat.value, title: f.elements.title.value.trim(), description: f.description.value.trim(), packages, images: draftImgs.slice(), links: [0, 1, 2].map((i) => f["link" + i].value.trim()).filter(Boolean), note: f.note.value.trim() || null };
  }
  async function submit(f) {
    if (busy) return;
    const row = collect(f), id = f.dataset.id;
    if (!row.title || !row.description) return toast("Add a title and description");
    if (!row.packages.length) return toast("Add at least the Basic package");
    const bad = row.packages.find((p) => !p.days || !p.fee_php); if (bad) return toast(`${bad.name}: add days and your fee`);
    if (!row.images.length) return toast("Add at least one image (cover)");
    busy = true; const btn = f.querySelector("button[type=submit]"); if (btn) btn.disabled = true;
    try {
      if (LIVE) {
        if (id) { const cur = subs.find((x) => String(x.id) === id); await DB.services.updateSub(id, Object.assign(row, { status: "pending" })); if (cur && cur.status === "changes") toast("Resubmitted for review"); else toast("Saved"); }
        else { await DB.services.submit(row); toast("Submitted. Your PM will review it soon."); }
        await load(true);
      } else {
        if (id) { const s = subs.find((x) => String(x.id) === id); Object.assign(s, row, { status: "pending" }); }
        else subs.unshift(Object.assign({ id: "d" + Date.now(), status: "pending", created_at: new Date().toISOString() }, row));
        demoSave(); toast(id ? "Saved" : "Submitted (demo)");
      }
      draftImgs = null; location.hash = "#services";
    } catch (e) { toast(e.message || "Failed"); }
    busy = false; if (btn) btn.disabled = false;
  }

  document.addEventListener("click", async (e) => {
    const rm = e.target.closest("[data-rmimg]"); if (rm) { keepForm(); draftImgs.splice(+rm.dataset.rmimg, 1); rerender(); return; }
    const wd = e.target.closest("[data-withdraw]"); if (wd) {
      if (!confirm("Withdraw this service from review?")) return;
      try { if (LIVE) { await DB.services.updateSub(wd.dataset.withdraw, { status: "withdrawn" }); await load(true); } else { const s = subs.find((x) => String(x.id) === wd.dataset.withdraw); s.status = "withdrawn"; demoSave(); } toast("Withdrawn"); location.hash = "#services"; } catch (x) { toast(x.message); }
    }
  });
  document.addEventListener("change", (e) => { if (e.target.id === "svcFile") addFiles(Array.from(e.target.files || [])); });
  document.addEventListener("submit", (e) => { if (e.target.id === "svcF") { e.preventDefault(); e.stopImmediatePropagation(); submit(e.target); } }, true);

  window.LIKHA_CS = { view, after: restoreForm, reload: () => load(true) };
})();
