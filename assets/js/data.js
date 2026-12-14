/* LIKHA 카탈로그 — 카테고리·주문 단계는 고정, 서비스는 DB에서 로드 */
window.LIKHA_DATA = (function () {
  const CATS = [
    { id: "shorts", name: "숏폼 편집", sub: "릴스 · 쇼츠 · 틱톡", subs: ["릴스·쇼츠", "틱톡", "광고 숏폼", "롱폼 → 숏폼 분할"],
      ic: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" stroke="none"/>' },
    { id: "long", name: "유튜브 롱폼", sub: "컷편집 · 자막 · 색보정", subs: ["브이로그", "인터뷰·토크", "강의·교육", "리뷰·언박싱"],
      ic: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/>' },
    { id: "thumb", name: "썸네일 · 디자인", sub: "썸네일 · 배너 · 상세페이지", subs: ["유튜브 썸네일", "채널 아트", "SNS 배너", "상세페이지"],
      ic: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>' },
    { id: "motion", name: "모션그래픽", sub: "인트로 · 타이틀 · 인포그래픽", subs: ["로고 인트로", "자막 템플릿", "인포그래픽", "3D 모션"],
      ic: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"/><circle cx="12" cy="12" r="2.5"/>' },
    { id: "ai", name: "AI 영상", sub: "AI 광고 · 아바타 · 이미지", subs: ["AI 광고 숏폼", "AI 아바타", "AI 이미지·컷", "AI 더빙"],
      ic: '<path d="M12 3.5 14 9l5.5 2L14 13l-2 5.5L10 13l-5.5-2L10 9z"/><path d="M19 17.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>' },
    { id: "sub", name: "자막 · 번역", sub: "한↔영 · SRT 파일", subs: ["한국어 자막", "영어 번역 자막", "다국어", "SRT·VTT 납품"],
      ic: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 13h4M13 13h4M7 16h10"/>' }
  ];

  /* 서비스·크리에이터는 DB(services, 승인된 것만)에서 불러온다. 예시 데이터 없음. */
  const CR = [], SV = [], RV = [];
  const COLORS = ["#B45309", "#1D4ED8", "#6D28D9", "#0F766E", "#BE185D", "#4D7C0F", "#9A3412", "#334155"];
  const hash = (x) => { let h = 0; for (const c of String(x)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  /* English 모드면 services.en 의 영어 문구를 쓰고, 비어 있으면 한국어 원문 */
  const EN = (() => { try { if (/[?&]lang=en\b/.test(location.search)) return true; if (/[?&]lang=ko\b/.test(location.search)) return false; return localStorage.getItem("likha_lang") === "en"; } catch (e) { return false; } })();
  const pick = (en, ko) => (en && String(en).trim() ? en : ko);
  function fromRow(r) {
    const E = (EN && r.en) || {}, EC = E.creator || {}, EP = E.pk || [], EO = E.opts || [];
    const cc0 = r.creator_card || {}, cid = r.creator_id || ("svc" + r.id);
    const cc = Object.assign({}, cc0, { name: pick(EC.name, cc0.name), role: pick(EC.role, cc0.role), bio: pick(EC.bio, cc0.bio) });
    if (!CR.find((c) => c.id === cid)) {
      const name = cc.name || "LIKHA 크리에이터";
      CR.push({ id: cid, name, init: name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase(), color: COLORS[hash(cid) % COLORS.length],
        role: cc.role || "", years: cc.years || 0, tools: cc.tools || [], bio: cc.bio || "", level: "Level " + (cc.level || 1), resp: "" });
    }
    return { id: r.id, cat: r.cat, cr: cid, title: pick(E.title, r.title), desc: pick(E.description, r.description || ""), hook: pick(E.hook, r.hook || ""), thumb: r.thumb_url || "", gallery: (r.gallery || []).filter(Boolean),
      pal: hash(r.id) % 6, rate: 0, rv: 0, created: r.created_at, faq: ((E.faq && E.faq.length ? E.faq : r.faq) || []).filter((f) => f && f.q && f.a),
      pk: (r.packages || []).map((p, i) => ({ n: p.n, price: +p.price, days: +p.days, rev: +p.rev, desc: pick((EP[i] || {}).desc, p.desc || ""), inc: (EP[i] && EP[i].inc && EP[i].inc.length) ? EP[i].inc : (p.inc || []) })).filter((p) => p.price > 0),
      /* key = DB 원래 옵션 이름(주문 금액 검증에 사용), n = 화면 표시용 */
      opts: (r.options || []).map((o, i) => ({ id: o.id || "o" + i, key: o.n, n: pick((EO[i] || {}).n, o.n), price: +o.price, desc: pick((EO[i] || {}).desc, o.desc || "") })) };
  }
  let loaded = false;
  async function load() {
    try {
      if (window.DB && window.DB.live) {
        await window.DB.ready; const sb = window.DB.sb;
        if (sb) {
          const { data, error } = await sb.from("services").select("*").eq("active", true).order("created_at", { ascending: false });
          if (error) throw error;
          SV.length = 0; CR.length = 0; (data || []).map(fromRow).filter((s) => s.pk.length).forEach((s) => SV.push(s));
          try { const r = await sb.rpc("service_rating_stats"); (r.data || []).forEach((x) => { const v = SV.find((s) => s.id === x.service_id); if (v) { v.rate = +x.avg_rating; v.rv = x.review_count; } }); } catch (e) {}
        }
      }
    } catch (e) { console.warn("services load failed", e); }
    loaded = true; return SV;
  }
  const ready = load();

  const STEPS = [["paid", "결제 완료"], ["req", "요구사항 제출"], ["work", "작업 중"], ["review", "PM 검수"], ["delivered", "납품"], ["done", "구매 확정"]];

  return { CATS, CR, SV, RV, STEPS, ready, reload: load, fromRow, get loaded() { return loaded; },
    svc: id => SV.find(s => s.id === +id),
    cre: id => CR.find(c => String(c.id) === String(id)),
    cat: id => CATS.find(c => c.id === id) };
})();
