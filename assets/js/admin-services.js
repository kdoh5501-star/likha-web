/* PM 관리 — 서비스 심사: 크리에이터 신청(₱ 작업비 제안) 검토 → 한국어 제목·설명·원화 가격 확정 → 고객 사이트 공개 */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const LIVE = !!(window.DB && window.DB.live), D = window.LIKHA_DATA;
  const won = (n) => "₩" + Math.round(n || 0).toLocaleString("ko-KR"), php = (n) => "₱" + Math.round(n || 0).toLocaleString("en-PH");
  const when = (x) => x ? new Date(x).toLocaleString("ko-KR", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "-";
  const CAT2TASK = { shorts: "short", long: "long", thumb: "thumb", motion: "motion", ai: "ai", sub: "sub" };
  const PKN = ["STANDARD", "DELUXE", "PREMIUM"];
  const SST = { pending: ["심사 대기", "warn"], changes: ["수정 요청함", "acc"], approved: ["공개", "ok"], rejected: ["반려", ""], withdrawn: ["철회", ""] };
  let subs = [], svcs = [], loaded = false, err = "", rerender = () => {}, busy = false;
  const toast = (m) => { const e = $("#toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => e.classList.remove("on"), 2600); };

  async function load() {
    err = "";
    if (!LIVE) { loaded = true; return; }
    try { await D.ready; [subs, svcs] = await Promise.all([DB.services.subs(), DB.services.all()]); D.SV.length = 0; D.CR.length = 0; svcs.map(D.fromRow).forEach((s) => D.SV.push(s)); }
    catch (e) { err = e.message || String(e); }
    loaded = true;
  }
  const pending = () => subs.filter((s) => s.status === "pending").length;

  function vList(tab) {
    tab = tab || "pending";
    if (!loaded) return `<div class="ph"><div><h1>서비스 심사</h1></div></div><div class="panel">불러오는 중…</div>`;
    const migr = err && /service_submissions|creator_card|does not exist|schema cache/.test(err) ? `<div class="demo-bar">DB에 서비스 등록 테이블이 아직 없습니다. Supabase SQL Editor에서 <b>supabase/migrate_004_service_submissions.sql</b>을 실행해 주세요.<br><span class="sm">${esc(err)}</span></div>` : err ? `<div class="demo-bar">${esc(err)}</div>` : "";
    const tabs = [["pending", "심사 대기", subs.filter((s) => s.status === "pending").length], ["changes", "수정 요청", subs.filter((s) => s.status === "changes").length], ["live", "공개 서비스", svcs.filter((s) => s.active).length], ["off", "비공개", svcs.filter((s) => !s.active).length], ["all", "전체 신청", subs.length]];
    let body = "";
    if (tab === "live" || tab === "off") {
      const list = svcs.filter((s) => (tab === "live" ? s.active : !s.active));
      body = list.length ? list.map((s) => { const mn = Math.min(...(s.packages || []).map((p) => +p.price || 0).filter(Boolean)); return `<div class="row" data-go="#services/svc-${s.id}"><div><div class="t">${esc(s.title)}</div><div class="m"><span>#${s.id}</span><span>${esc((D.cat(s.cat) || {}).name || s.cat)}</span><span>${isFinite(mn) ? won(mn) + "~" : "-"}</span><span>${esc((s.creator_card || {}).name || "")}</span></div></div><div><span class="pill ${s.active ? "ok" : ""}">${s.active ? "공개" : "비공개"}</span></div></div>`; }).join("") : `<div class="empty">없음</div>`;
    } else {
      const list = subs.filter((s) => tab === "all" || s.status === tab);
      body = list.length ? list.map((s) => { const x = SST[s.status] || [s.status, ""]; return `<div class="row" data-go="#services/${s.id}"><div style="display:flex;gap:12px;align-items:center;min-width:0">${s.images && s.images[0] ? `<img src="${esc(s.images[0])}" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:8px;flex:none">` : ""}<div style="min-width:0"><div class="t">${esc(s.title)}</div><div class="m"><span>${esc((s.creator || {}).name || "")}</span><span>${esc((D.cat(s.cat) || {}).name || s.cat)}</span><span>${(s.packages || []).map((p) => php(p.fee_php)).join(" / ")}</span><span>${when(s.created_at)}</span></div></div></div><div><span class="pill ${x[1]}">${x[0]}</span></div></div>`; }).join("") : `<div class="empty">${tab === "pending" ? "심사할 신청이 없습니다" : "없음"}</div>`;
    }
    return `<div class="ph"><div><h1>서비스 심사</h1><p>크리에이터가 신청한 서비스를 검토하고, 한국어 제목·설명과 원화 판매가를 정해 고객 사이트에 공개합니다. 크리에이터에게는 원화 가격이 보이지 않습니다.</p></div><a class="btn btn-brand" href="#services/svc-new">+ 직접 등록</a></div>${migr}
      <div class="tabs">${tabs.map(([k, l, n]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}">${l}<span class="n">${n}</span></button>`).join("")}</div>${body}`;
  }

  /* 영어 버전 — 고객 사이트 English 모드에서 표시. 비워 두면 한국어 원문이 나감 */
  function enFields(base) {
    const E = base.en || {}, EP = E.pk || [], EO = E.opts || [], EF = E.faq || [], EC = E.creator || {};
    const filled = !!(E.title || E.description);
    return `<details style="margin-top:14px;border:1px solid var(--line);border-radius:10px;padding:10px 12px" ${filled ? "" : "open"}>
      <summary style="cursor:pointer;font-weight:700">English 버전 (영어 모드에서 표시 · 비우면 한국어 원문) ${filled ? '<span class="pill ok">입력됨</span>' : '<span class="pill">미입력</span>'}</summary>
      <div class="two" style="margin-top:10px"><div class="fld"><label>Title</label><input name="en_title" maxlength="120" value="${esc(E.title || "")}" placeholder="e.g. Reels & Shorts editing with Korean-style captions"></div>
        <div class="fld"><label>Hook (thumbnail text)</label><input name="en_hook" value="${esc(E.hook || "")}"></div></div>
      <div class="fld"><label>Description</label><textarea name="en_description" rows="5">${esc(E.description || "")}</textarea></div>
      ${[0, 1, 2].map((i) => `<div class="two"><div class="fld"><label>Package ${i + 1} description</label><input name="en_pd${i}" value="${esc((EP[i] || {}).desc || "")}" placeholder="e.g. 1 Short (up to 60 seconds)"></div><div class="fld"><label>Package ${i + 1} includes (comma)</label><input name="en_pinc${i}" value="${esc(((EP[i] || {}).inc || []).join(", "))}" placeholder="Cut editing, Captions, BGM"></div></div>`).join("")}
      ${[0, 1, 2].map((i) => `<div class="two"><div class="fld"><label>Add-on ${i + 1} name</label><input name="en_on${i}" value="${esc((EO[i] || {}).n || "")}"></div><div class="fld"><label>Add-on ${i + 1} description</label><input name="en_od${i}" value="${esc((EO[i] || {}).desc || "")}"></div></div>`).join("")}
      ${[0, 1, 2].map((i) => `<div class="fld"><input name="en_fq${i}" value="${esc((EF[i] || {}).q || "")}" placeholder="FAQ ${i + 1} question" style="margin-bottom:6px"><textarea name="en_fa${i}" rows="2" placeholder="Answer">${esc((EF[i] || {}).a || "")}</textarea></div>`).join("")}
      <div class="two"><div class="fld"><label>Creator name</label><input name="en_cname" value="${esc(EC.name || "")}"></div><div class="fld"><label>Creator role</label><input name="en_crole" value="${esc(EC.role || "")}" placeholder="e.g. Short-form editor"></div></div>
      <div class="fld"><label>Creator bio</label><textarea name="en_cbio" rows="3">${esc(EC.bio || "")}</textarea></div>
    </details>`;
  }
  function collectEn(f) {
    const v = (n) => (f[n] ? f[n].value.trim() : "");
    const list = (n) => v(n).split(",").map((x) => x.trim()).filter(Boolean);
    const en = { title: v("en_title"), hook: v("en_hook"), description: v("en_description"),
      pk: [0, 1, 2].map((i) => ({ desc: v("en_pd" + i), inc: list("en_pinc" + i) })),
      opts: [0, 1, 2].map((i) => ({ n: v("en_on" + i), desc: v("en_od" + i) })),
      faq: [0, 1, 2].map((i) => ({ q: v("en_fq" + i), a: v("en_fa" + i) })).filter((x) => x.q && x.a),
      creator: { name: v("en_cname"), role: v("en_crole"), bio: v("en_cbio") } };
    const any = en.title || en.description || en.hook || en.faq.length || en.pk.some((p) => p.desc || p.inc.length) || en.opts.some((o) => o.n) || en.creator.name || en.creator.bio;
    return any ? en : {};
  }

  /* 공개용 서비스 폼 — base: 기존 services 행(수정) 또는 신청서에서 만든 초안 */
  function svcForm(base, sub) {
    const pk = base.packages && base.packages.length ? base.packages : [{}];
    const op = base.options || [];
    const imgs = [...new Set([...(base.thumb_url ? [base.thumb_url] : []), ...(base.gallery || []), ...((sub && sub.images) || [])])];
    const cc = base.creator_card || {};
    const feeOf = (i) => sub && sub.packages && sub.packages[i] ? sub.packages[i].fee_php : null;
    return `<form id="pubF" class="panel" data-sub="${sub ? sub.id : ""}" data-svc="${base.id || ""}" data-creator="${esc(base.creator_id || (sub && sub.creator_id) || "")}">
      <h3>고객 사이트 공개 정보</h3>
      <div class="two"><div class="fld"><label>카테고리</label><select name="cat" class="sel">${D.CATS.map((c) => `<option value="${c.id}" ${base.cat === c.id ? "selected" : ""}>${c.name}</option>`).join("")}</select></div>
        <div class="fld"><label>썸네일 위 문구 (선택)</label><input name="hook" value="${esc(base.hook || "")}" placeholder="예: 첫 3초가 전부입니다"></div></div>
      <div class="fld"><label>서비스 제목 (한국어)</label><input name="title" required maxlength="70" value="${esc(base.title || "")}" placeholder="예: 첫 3초 훅부터 한국식 자막까지, 릴스·쇼츠 편집해 드립니다"></div>
      <div class="fld"><label>서비스 설명 (한국어)</label><textarea name="description" rows="6" required>${esc(base.description || "")}</textarea></div>
      <div class="fld"><label>이미지 <span class="muted" style="font-weight:500">· 표지로 쓸 이미지를 고르고, 상세 페이지에 보일 이미지를 체크</span></label>
        ${imgs.length ? `<div style="display:flex;flex-wrap:wrap;gap:10px">${imgs.map((u, i) => `<label style="display:flex;flex-direction:column;gap:4px;font-size:12px;width:130px"><img src="${esc(u)}" alt="" style="width:130px;height:98px;object-fit:cover;border-radius:8px;border:1px solid var(--line)"><span><input type="radio" name="thumb" value="${esc(u)}" ${(base.thumb_url ? base.thumb_url === u : i === 0) ? "checked" : ""}> 표지</span><span><input type="checkbox" name="gal" value="${esc(u)}" ${!base.id || (base.gallery || []).includes(u) || base.thumb_url === u ? "checked" : ""}> 상세 노출</span></label>`).join("")}</div>` : `<p class="sub">이미지가 없습니다. 크리에이터에게 수정 요청하거나 아래 URL을 넣어 주세요.</p>`}
        <input name="thumb_url_manual" placeholder="(선택) 이미지 URL 직접 입력" style="margin-top:8px"></div>
      <h3 style="margin-top:8px">패키지 · 원화 판매가</h3>
      <div id="pkRows">${[0, 1, 2].map((i) => { const p = pk[i] || {}, sp = sub && sub.packages && sub.packages[i]; const has = !!(p.n || sp); return `<div class="panel" style="padding:12px;margin-bottom:8px;background:var(--bg-2)${has ? "" : ";opacity:.75"}">
        <div class="two"><div class="fld"><label>패키지 이름</label><input name="pn${i}" value="${esc(p.n || (sp ? PKN[i] : ""))}" placeholder="${PKN[i]} (비우면 미사용)"></div><div class="fld"><label>판매가 (원, VAT 포함)${feeOf(i) != null ? ` <span class="pill acc">크리에이터 ${php(feeOf(i))}</span>` : ""}</label><input name="pp${i}" type="number" min="0" step="1000" value="${esc(p.price || "")}"></div></div>
        <div class="fld"><label>패키지 설명</label><input name="pd${i}" value="${esc(p.desc || (sp ? sp.scope : ""))}" placeholder="예: 쇼츠 1편 (60초 이내)"></div>
        <div class="two"><div class="fld"><label>작업일</label><input name="pdays${i}" type="number" min="1" value="${esc(p.days || (sp ? sp.days : ""))}"></div><div class="fld"><label>수정 횟수</label><input name="prev${i}" type="number" min="0" value="${esc(p.rev != null ? p.rev : sp ? sp.rev : "")}"></div></div>
        <div class="fld"><label>포함 사항 (쉼표로 구분)</label><input name="pinc${i}" value="${esc((p.inc || []).join(", "))}" placeholder="컷편집, 기본 자막, BGM"></div></div>`; }).join("")}</div>
      <h3 style="margin-top:8px">추가 옵션 (선택)</h3>
      ${[0, 1, 2].map((i) => { const o = op[i] || {}; return `<div class="two" style="grid-template-columns:2fr 1fr 2fr"><input name="on${i}" value="${esc(o.n || "")}" placeholder="${["빠른 납품 (24시간)", "수정 1회 추가", "프로젝트 원본 파일"][i]}"><input name="op${i}" type="number" min="0" step="1000" value="${esc(o.price || "")}" placeholder="가격(원)"><input name="od${i}" value="${esc(o.desc || "")}" placeholder="설명"></div>`; }).join("")}
      <h3 style="margin-top:14px">자주 묻는 질문 (선택)</h3>
      ${[0, 1, 2].map((i) => { const f = (base.faq || [])[i] || {}; return `<div class="fld"><input name="fq${i}" value="${esc(f.q || "")}" placeholder="${["질문 예: 촬영본은 어떤 형식으로 보내나요?", "질문 예: 자막 스타일을 지정할 수 있나요?", "질문 예: 급하게 받을 수 있나요?"][i]}" style="margin-bottom:6px"><textarea name="fa${i}" rows="2" placeholder="답변">${esc(f.a || "")}</textarea></div>`; }).join("")}
      <h3 style="margin-top:14px">크리에이터 표시 정보</h3>
      <div class="two"><div class="fld"><label>이름</label><input name="cname" value="${esc(cc.name || (sub && sub.creator && sub.creator.name) || "")}"></div><div class="fld"><label>분야</label><input name="crole" value="${esc(cc.role || (D.cat(base.cat) || {}).name || "")}" placeholder="예: 숏폼 편집"></div></div>
      <div class="two"><div class="fld"><label>경력 (년)</label><input name="cyears" type="number" min="0" value="${esc(cc.years || "")}"></div><div class="fld"><label>툴 (쉼표)</label><input name="ctools" value="${esc((cc.tools || (sub && sub.creator && sub.creator.tools) || []).join(", "))}"></div></div>
      <div class="fld"><label>크리에이터 소개 (한국어)</label><textarea name="cbio" rows="3">${esc(cc.bio || "")}</textarea></div>
      ${enFields(base)}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
        <button class="btn btn-accent" type="submit" name="act" value="publish">${base.id ? "저장" : "승인하고 공개"}</button>
        ${base.id ? `<button class="btn btn-line" type="button" data-svc-active="${base.id}" data-v="${base.active ? 0 : 1}">${base.active ? "공개 중지" : "다시 공개"}</button>` : ""}
      </div></form>`;
  }

  function vSub(id) {
    const s = subs.find((x) => String(x.id) === String(id)); if (!s) return `<div class="empty">신청을 찾을 수 없습니다 <a href="#services">← 목록</a></div>`;
    const x = SST[s.status] || [s.status, ""], linked = s.service_id ? svcs.find((v) => v.id === s.service_id) : null;
    const base = linked || { cat: s.cat, title: "", description: "", packages: [], options: [], creator_id: s.creator_id, creator_card: { name: (s.creator || {}).name, tools: s.tools && s.tools.length ? s.tools : (s.creator || {}).tools } };
    return `<div class="ph"><div><a class="link" href="#services">← 서비스 심사</a><h1 style="margin-top:6px">${esc(s.title)}</h1><p><span class="pill ${x[1]}">${x[0]}</span> · ${esc((s.creator || {}).name || "")} (${esc((s.creator || {}).email || "")}) · Lv.${(s.creator || {}).level || 1} · ${when(s.created_at)}${linked ? ` · <a href="index.html#service-${linked.id}" target="_blank">고객 사이트에서 보기</a>` : ""}</p></div></div>
      <div class="two" style="align-items:start"><div>
        <div class="panel"><h3>크리에이터 신청 내용 (영문)</h3><dl class="kv"><dt>카테고리</dt><dd>${esc((D.cat(s.cat) || {}).name || s.cat)}</dd></dl><p style="white-space:pre-line;margin-top:8px">${esc(s.description)}</p>
          <table class="lvtab" style="width:100%;margin-top:10px"><tr><th style="text-align:left">패키지</th><th style="text-align:left">내용</th><th>일</th><th>수정</th><th>작업비</th></tr>${(s.packages || []).map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.scope)}</td><td>${p.days}</td><td>${p.rev}</td><td><b>${php(p.fee_php)}</b></td></tr>`).join("")}</table>
          ${s.links && s.links.length ? `<h3 style="margin-top:12px">포트폴리오 링크</h3>${s.links.map((l) => `<div><a href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a></div>`).join("")}` : ""}
          ${s.note ? `<h3 style="margin-top:12px">크리에이터 메모</h3><p style="white-space:pre-line">${esc(s.note)}</p>` : ""}
          ${s.images && s.images.length ? `<h3 style="margin-top:12px">이미지</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${s.images.map((u) => `<a href="${esc(u)}" target="_blank"><img src="${esc(u)}" alt="" style="width:140px;height:105px;object-fit:cover;border-radius:8px"></a>`).join("")}</div>` : ""}
          <p class="sub" style="margin-top:12px">₱1 ≈ ₩24. 판매가는 크리에이터 작업비 + PM 검수·운영비를 반영해 정하세요.</p></div>
        ${["pending", "changes"].includes(s.status) ? `<form id="noteF" class="panel" style="margin-top:14px" data-sub="${s.id}"><h3>수정 요청 · 반려</h3><div class="fld"><label>크리에이터에게 보낼 메모 (영어)</label><textarea name="note" rows="3" placeholder="e.g. Please add 2 more sample images and lower the Premium fee.">${esc(s.admin_note || "")}</textarea></div><div style="display:flex;gap:8px"><button class="btn btn-line" name="act" value="changes">수정 요청</button><button class="btn btn-ghost" name="act" value="rejected" style="color:var(--danger)">반려</button></div></form>` : ""}
      </div><div>${s.status === "withdrawn" || s.status === "rejected" ? `<div class="panel"><p class="sub">${s.status === "withdrawn" ? "크리에이터가 철회한 신청입니다." : "반려된 신청입니다. 메모: " + esc(s.admin_note || "")}</p></div>` : svcForm(base, s)}</div></div>`;
  }
  function vSvc(id) {
    if (id === "new") return `<div class="ph"><div><a class="link" href="#services">← 서비스 심사</a><h1 style="margin-top:6px">서비스 직접 등록</h1><p>LIKHA 운영팀이 직접 만드는 서비스. 크리에이터는 작업 배정 시 정합니다.</p></div></div>${svcForm({ cat: "shorts", packages: [{}], options: [] }, null)}`;
    const v = svcs.find((x) => String(x.id) === String(id)); if (!v) return `<div class="empty">서비스를 찾을 수 없습니다</div>`;
    const sub = subs.find((x) => x.service_id === v.id) || null;
    return `<div class="ph"><div><a class="link" href="#services/live">← 공개 서비스</a><h1 style="margin-top:6px">${esc(v.title)}</h1><p>#${v.id} · <span class="pill ${v.active ? "ok" : ""}">${v.active ? "공개" : "비공개"}</span> · <a href="index.html#service-${v.id}" target="_blank">고객 사이트에서 보기</a>${sub ? ` · <a href="#services/${sub.id}">크리에이터 신청서</a>` : ""}</p></div></div>${svcForm(v, sub)}`;
  }

  function view(a, rr) {
    rerender = rr;
    if (!loaded) { load().then(rr); }
    if (!a || ["pending", "changes", "live", "off", "all"].includes(a)) return vList(a);
    if (!loaded) return `<div class="panel">불러오는 중…</div>`;
    if (a.startsWith("svc-")) return vSvc(a.slice(4));
    return vSub(a);
  }

  function collect(f) {
    const packages = [0, 1, 2].map((i) => ({ n: f["pn" + i].value.trim().toUpperCase(), price: +f["pp" + i].value || 0, desc: f["pd" + i].value.trim(), days: +f["pdays" + i].value || 0, rev: +f["prev" + i].value || 0, inc: f["pinc" + i].value.split(",").map((x) => x.trim()).filter(Boolean) })).filter((p) => p.n);
    const options = [0, 1, 2].map((i) => ({ id: "o" + (i + 1), n: f["on" + i].value.trim(), price: +f["op" + i].value || 0, desc: f["od" + i].value.trim() })).filter((o) => o.n && o.price > 0);
    const thumb = f.thumb_url_manual.value.trim() || ($("input[name=thumb]:checked", f) || {}).value || null;
    const gallery = $$("input[name=gal]:checked", f).map((x) => x.value).filter((u) => u !== thumb);
    if (f.thumb_url_manual.value.trim() && !gallery.includes(thumb)) { /* manual thumb stays as cover only */ }
    const faq = [0, 1, 2].map((i) => ({ q: f["fq" + i].value.trim(), a: f["fa" + i].value.trim() })).filter((x) => x.q && x.a);
    const cat = f.cat.value;
    return { cat, title: f.elements.title.value.trim(), description: f.description.value.trim(), hook: f.hook.value.trim() || null, thumb_url: thumb, gallery, packages, options, faq, creator_task: CAT2TASK[cat] || "short",
      creator_card: { name: f.cname.value.trim() || "LIKHA 크리에이터", role: f.crole.value.trim(), years: +f.cyears.value || 0, tools: f.ctools.value.split(",").map((x) => x.trim()).filter(Boolean), bio: f.cbio.value.trim() }, en: collectEn(f) };
  }

  document.addEventListener("submit", async (e) => {
    const f = e.target; if (f.id !== "pubF" && f.id !== "noteF") return;
    e.preventDefault(); e.stopImmediatePropagation(); if (busy) return;
    if (!LIVE) return toast("데모 모드에서는 저장되지 않습니다");
    busy = true;
    try {
      if (f.id === "noteF") {
        const act = (e.submitter && e.submitter.value) || "changes", note = f.note.value.trim();
        if (!note) { busy = false; f.note.focus(); return toast("크리에이터에게 보낼 메모를 적어 주세요"); }
        if (act === "rejected" && !confirm("이 신청을 반려할까요?")) { busy = false; return; }
        await DB.services.updateSub(f.dataset.sub, { status: act, admin_note: note });
        toast(act === "changes" ? "수정 요청을 보냈습니다" : "반려했습니다");
      } else {
        const row = collect(f);
        if (!row.title || !row.description) throw new Error("제목과 설명을 입력해 주세요");
        if (!row.packages.length) throw new Error("패키지를 1개 이상 입력해 주세요");
        const bad = row.packages.find((p) => !p.price || !p.days || !p.desc); if (bad) throw new Error(`${bad.n}: 판매가·작업일·설명을 입력해 주세요`);
        if (!row.thumb_url) throw new Error("표지 이미지를 골라 주세요");
        if (f.dataset.svc) row.id = +f.dataset.svc; else row.active = true;
        if (f.dataset.creator) row.creator_id = f.dataset.creator;
        let saved; try { saved = await DB.services.save(row); } catch (x) { const m = x.message || ""; if (!/faq|\ben\b/.test(m)) throw x; if (/faq/.test(m)) delete row.faq; if (/\ben\b/.test(m)) delete row.en; saved = await DB.services.save(row); toast("일부 항목은 DB 업데이트(migrate_006/008) 후 저장됩니다"); }
        if (f.dataset.sub) { const sub = subs.find((x) => String(x.id) === f.dataset.sub); if (sub && sub.status !== "approved") await DB.services.updateSub(sub.id, { status: "approved", service_id: saved.id, admin_note: null }); else if (sub && !sub.service_id) await DB.services.updateSub(sub.id, { service_id: saved.id }); }
        toast(f.dataset.svc ? "저장했습니다" : "승인하고 고객 사이트에 공개했습니다");
        await load(); busy = false; location.hash = "#services/svc-" + saved.id; return;
      }
      await load(); rerender();
    } catch (x) { toast(x.message || "실패"); }
    busy = false;
  }, true);
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-svc-active]"); if (!b) return;
    const on = b.dataset.v === "1"; if (!on && !confirm("고객 사이트에서 이 서비스를 내릴까요? 진행 중인 주문에는 영향이 없습니다.")) return;
    try { await DB.services.setActive(+b.dataset.svcActive, on); await load(); rerender(); toast(on ? "다시 공개했습니다" : "공개를 중지했습니다"); } catch (x) { toast(x.message); }
  });

  window.LIKHA_AS = { view, load, pending };
})();
