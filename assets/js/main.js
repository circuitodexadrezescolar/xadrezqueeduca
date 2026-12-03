/* ==========================================================================
   Xadrez que Educa — interações
   Sem dependências (exceto qrcode-generator, MIT, vendorizado).
   Nenhum dado digitado é enviado ou armazenado: todo cálculo é local.
   ========================================================================== */
(function () {
  "use strict";

  const C = window.XQE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- utilidades ---------------- */
  const get = (path, obj = C) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const fmtMoney = (v) => brl.format(v || 0).replace(/ /g, " ");
  const fmtMoneyShort = (v) => {
    const r = Math.round((v || 0) * 100) / 100;
    return Number.isInteger(r) ? "R$ " + r.toLocaleString("pt-BR") : fmtMoney(r);
  };
  const fmtInt = (v) => Number(v || 0).toLocaleString("pt-BR");
  const fmtPct = (v, d = 2) => (v || 0).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }) + "%";
  const fmtDate = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}`; };

  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  async function copyText(text, okMsg = "Copiado!") {
    try { await navigator.clipboard.writeText(text); toast(okMsg); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch (_) { toast("Não foi possível copiar"); }
      ta.remove();
    }
  }
  function tween(from, to, ms, onUpdate) {
    if (reduceMotion || ms <= 0) { onUpdate(to); return; }
    const t0 = performance.now();
    cancelAnimationFrame(onUpdate._raf);
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      onUpdate(from + (to - from) * e);
      if (p < 1) onUpdate._raf = requestAnimationFrame(step);
    };
    onUpdate._raf = requestAnimationFrame(step);
  }

  /* ---------------- WhatsApp ---------------- */
  const waNumber = get("contact.whatsappNumber") || "5562984774698";
  const waUrl = (key, vars = {}) => {
    let msg = (C.whatsappMessages && C.whatsappMessages[key]) || (C.whatsappMessages && C.whatsappMessages.geral) || "";
    Object.keys(vars).forEach((k) => { msg = msg.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  };
  function wireWhatsApp() {
    $$("[data-wa]").forEach((a) => {
      const key = a.getAttribute("data-wa");
      if (key === "simulacao") return; // atualizado pela calculadora
      a.href = waUrl(key); a.target = "_blank"; a.rel = "noopener";
    });
  }

  /* ---------------- bindings da configuração ---------------- */
  function applyBindings() {
    $$("[data-bind]").forEach((el) => {
      const v = get(el.getAttribute("data-bind")); if (v == null || v === "") return;
      const f = el.getAttribute("data-format");
      el.textContent = f === "date" ? fmtDate(v) : f === "money" ? fmtMoney(v) : f === "int" ? fmtInt(v) : v;
    });
    $$("[data-bind-count]").forEach((el) => { const v = get(el.getAttribute("data-bind-count")); if (v != null) { el.dataset.count = v; el.textContent = fmtInt(v); } });
    $$("[data-bind-money]").forEach((el) => { const v = get(el.getAttribute("data-bind-money")); if (v != null) { el.dataset.countMoney = v; el.textContent = fmtMoney(v).replace("R$ ", ""); } });
    $$("[data-link]").forEach((a) => { const v = get("links." + a.getAttribute("data-link")); if (v) a.href = v; });
    const logo = get("logos.project");
    if (logo) $$("[data-logo='project']").forEach((img) => { img.src = img.src.includes("-256") && logo.endsWith(".png") ? logo.replace(".png", "-256.png") : logo; });
    // fotos
    $$("[data-photo]").forEach((fig) => {
      const p = get("photos." + fig.getAttribute("data-photo"));
      const img = $("img", fig);
      if (!p || !p.src) { fig.hidden = true; return; }
      img.src = p.src; img.alt = p.alt || ""; if (p.focus) img.style.objectPosition = p.focus;
    });
    $$("[data-photo-bg]").forEach((el) => {
      const p = get("photos." + el.getAttribute("data-photo-bg"));
      if (p && p.src) { el.style.backgroundImage = `url('${p.src}')`; if (p.focus) el.style.backgroundPosition = p.focus; }
      else el.style.backgroundImage = "none";
    });
    const fx = $("#footer-extra"), extra = get("footer.extra");
    if (fx && Array.isArray(extra)) { fx.innerHTML = ""; extra.forEach((t) => { const s = document.createElement("span"); s.textContent = t; fx.append(s); }); fx.hidden = !extra.length; }
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
    // logomarcas institucionais (somente arquivos oficiais configurados)
    const inst = get("logos.institutional") || [];
    if (inst.length) {
      const row = $("#logos-institutional");
      inst.forEach((l) => { const i = new Image(); i.src = l.src; i.alt = l.alt || ""; i.loading = "lazy"; i.height = 72; row.appendChild(i); });
      $("#logos-institutional-group").hidden = false;
    }
    const prop = get("logos.proponent");
    if (prop) { const i = new Image(); i.src = prop; i.alt = get("project.proponent") || ""; i.height = 72; $("#logos-realizacao").appendChild(i); }
  }

  /* ---------------- cabeçalho, menu e progresso ---------------- */
  function header() {
    const h = $(".site-header"), bar = $(".scroll-progress span"), wa = $(".wa-float");
    const toggle = $(".menu-toggle"), nav = $("#menu");
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      h.classList.toggle("scrolled", y > 20);
      bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
      wa.classList.toggle("show", y > innerHeight * 0.6);
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", open); nav.classList.toggle("open", open);
      $(".sr-only", toggle).textContent = open ? "Fechar menu" : "Abrir menu";
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); } });
    // link ativo
    const links = $$(".main-nav li a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { links.forEach((l) => l.classList.remove("active")); const a = map.get(en.target.id); if (a) a.classList.add("active"); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- animações de entrada e contadores ---------------- */
  function reveals() {
    const els = $$(".reveal");
    // atraso escalonado entre irmãos
    els.forEach((el) => {
      const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
      const i = sibs.indexOf(el); if (i > 0) el.style.setProperty("--d", Math.min(i * 0.08, 0.5) + "s");
    });
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }
  function counters() {
    const run = (el) => {
      if (el.dataset.count) { const to = +el.dataset.count; tween(0, to, 1800, (v) => (el.textContent = fmtInt(Math.round(v)))); }
      else if (el.dataset.countMoney) { const to = +el.dataset.countMoney; tween(0, to, 2200, (v) => (el.textContent = fmtMoney(v).replace("R$ ", ""))); }
    };
    const els = $$("[data-count],[data-count-money]");
    if (reduceMotion) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------------- parallax leve ---------------- */
  function parallax() {
    if (reduceMotion) return;
    const items = $$("[data-parallax]"), pieces = $$(".piece[data-depth]"), finalBg = $(".final-photo");
    let mx = 0, my = 0, ticking = false;
    const fine = matchMedia("(pointer:fine)").matches;
    const update = () => {
      const y = scrollY;
      items.forEach((el) => {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        const k = +el.dataset.parallax; el.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -k).toFixed(1)}px,0)`;
      });
      if (y < innerHeight * 1.2) pieces.forEach((p) => {
        const d = +p.dataset.depth; p.style.translate = `${(mx * d * 24).toFixed(1)}px ${(y * d * 0.25 + my * d * 18).toFixed(1)}px`;
      });
      if (finalBg) { const r = finalBg.parentElement.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) finalBg.style.transform = `translate3d(0,${(r.top * 0.12).toFixed(1)}px,0)`; }
      ticking = false;
    };
    const req = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
    addEventListener("scroll", req, { passive: true });
    if (fine) addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; req(); }, { passive: true });
    update();
  }

  /* ---------------- galeria + lightbox ---------------- */
  function gallery() {
    const list = get("photos.gallery") || [], wrap = $("#gallery"), more = $("#gallery-more");
    if (!wrap) return;
    if (!list.length) { $("#galeria").hidden = true; return; }
    const INITIAL = innerWidth < 720 ? 8 : 12;
    let portraitCount = 0;
    const io = "IntersectionObserver" in window && !reduceMotion
      ? new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.05 })
      : null;
    list.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "g-item img-loading"; b.setAttribute("role", "listitem");
      b.setAttribute("aria-label", `Ampliar foto ${i + 1} de ${list.length}: ${p.alt || ""}`);
      const land = p.w && p.h ? p.w > p.h : false;
      if (land) b.classList.add("land"); else if (portraitCount++ % 3 === 0) b.classList.add("tall");
      const img = new Image();
      img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.src = p.thumb || p.src;
      if (p.w && p.h) { img.width = p.w; img.height = p.h; }
      img.addEventListener("load", () => b.classList.remove("img-loading"), { once: true });
      b.append(img); b.insertAdjacentHTML("beforeend", '<span class="zoom" aria-hidden="true">⤢</span>');
      b.addEventListener("click", () => openLB(i, b));
      if (i >= INITIAL) b.hidden = true;
      wrap.appendChild(b);
      io ? io.observe(b) : b.classList.add("in");
    });
    if (list.length > INITIAL) {
      more.hidden = false;
      more.addEventListener("click", () => { $$(".g-item[hidden]", wrap).forEach((b) => (b.hidden = false)); more.hidden = true; });
    }

    // lightbox
    const dlg = $("#lightbox"), img = $("#lb-img"), cap = $("#lb-cap"), count = $("#lb-count");
    let idx = 0, opener = null;
    const show = (i) => {
      idx = (i + list.length) % list.length; const p = list[idx];
      img.style.opacity = 0;
      const n = new Image(); n.src = p.src;
      const done = () => { img.src = p.src; img.alt = p.alt || ""; img.style.opacity = 1; };
      n.complete ? done() : (n.onload = done, n.onerror = done);
      cap.textContent = p.caption || p.alt || "";
      count.textContent = `${idx + 1} / ${list.length}`;
      [1, -1].forEach((d) => { const q = list[(idx + d + list.length) % list.length]; const pre = new Image(); pre.src = q.src; });
    };
    function openLB(i, el) {
      opener = el; show(i);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
    }
    const close = () => { dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
    dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; if (opener) opener.focus(); });
    dlg.addEventListener("click", (e) => {
      const a = e.target.closest("[data-lb]");
      if (a) { const k = a.dataset.lb; if (k === "close") close(); if (k === "prev") show(idx - 1); if (k === "next") show(idx + 1); return; }
      if (e.target === dlg) close();
    });
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    // gestos
    let x0 = null, y0 = null;
    const fig = $(".lb-figure", dlg);
    fig.addEventListener("pointerdown", (e) => { x0 = e.clientX; y0 = e.clientY; });
    fig.addEventListener("pointerup", (e) => {
      if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
      else if (dy > 90) close();
    });
  }

  /* ---------------- calculadora ---------------- */
  function calculator() {
    const inD = $("#in-devido"), inO = $("#in-outras"), inV = $("#in-valor");
    if (!inD) return;
    const fieldV = $("#field-amount"), outV = $("#out-valor-label"), warn = $("#calc-warning"), cta = $("#calc-cta");
    const rate = +get("tax.pfRate") || 0.07, shared = get("tax.sharedLimit") !== false;
    const R = { limite: $("#r-limite"), valor: $("#r-valor"), pct: $("#r-pct"), apos: $("#r-apos"), big: $("#r-pct-big"), bar: $("#r-bar-label") };
    const ringP = $(".ring-project"), ringO = $(".ring-other"), bO = $(".b-other"), bP = $(".b-project");
    let state = { devido: 0, outras: 0, limite: 0, valor: 0, userTouched: false };
    const shown = { limite: 0, valor: 0, pct: 0, apos: 0 };

    // máscara monetária: digita centavos da direita para a esquerda
    const parse = (s) => { const d = (s || "").replace(/\D/g, "").replace(/^0+/, ""); return d ? parseInt(d.slice(0, 13), 10) / 100 : 0; };
    const mask = (input) => {
      const v = parse(input.value);
      input.value = v ? v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "";
      return v;
    };
    [inD, inO].forEach((inp) => {
      inp.addEventListener("input", () => { mask(inp); inp.setSelectionRange(inp.value.length, inp.value.length); if (inp === inD) $$(".chips button").forEach((b) => b.classList.remove("on")); compute(); });
      inp.addEventListener("focus", () => setTimeout(() => inp.setSelectionRange(inp.value.length, inp.value.length), 0));
    });
    $$(".chips button").forEach((b) => b.addEventListener("click", () => {
      inD.value = (+b.dataset.value).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
      $$(".chips button").forEach((x) => x.classList.toggle("on", x === b));
      state.userTouched = false; compute();
    }));
    inV.addEventListener("input", () => { state.userTouched = true; state.valor = +inV.value; render(); });

    function compute() {
      const devido = parse(inD.value), outras = parse(inO.value);
      const teto = Math.round(devido * rate * 100) / 100;
      const limite = Math.max(0, Math.round((teto - (shared ? outras : 0)) * 100) / 100);
      state = Object.assign(state, { devido, outras, teto, limite });
      if (!state.userTouched || state.valor > limite) state.valor = limite;
      // slider
      fieldV.hidden = !(limite > 0);
      inV.max = limite; inV.step = limite > 2000 ? 10 : 1; inV.value = state.valor;
      // avisos
      let w = "";
      if (devido > 0 && shared && outras >= teto && outras > 0) w = "As outras destinações informadas já alcançam o limite de 7% do imposto devido. Não há valor estimado disponível para este projeto.";
      else if (devido > 0 && devido < 100) w = "Confira o valor digitado: informe o imposto devido anual, e não um valor mensal.";
      warn.hidden = !w; warn.textContent = w;
      render();
    }
    function render() {
      const { devido, outras, teto, limite, valor } = state;
      const pct = devido > 0 ? (valor / devido) * 100 : 0;
      const apos = Math.max(0, devido - valor - (shared ? Math.min(outras, teto || 0) : 0));
      const animate = (key, el, to, fmt) => { const from = shown[key]; shown[key] = to; tween(from, to, 600, (v) => (el.textContent = fmt(v))); };
      animate("limite", R.limite, limite, fmtMoney);
      animate("valor", R.valor, valor, fmtMoney);
      animate("pct", R.pct, pct, (v) => fmtPct(v, 2));
      animate("apos", R.apos, apos, fmtMoney);
      tween(+R.big.dataset.v || 0, pct, 600, (v) => (R.big.textContent = fmtPct(v, v > 0 && v < 10 ? 1 : 0)));
      R.big.dataset.v = pct;
      outV.textContent = fmtMoney(valor);
      // anel: fração do imposto devido (outras + projeto)
      const oFrac = devido > 0 ? Math.min(shared ? outras : 0, teto) / devido : 0;
      const pFrac = devido > 0 ? valor / devido : 0;
      // amplia visualmente sem distorcer a legenda: usa escala real (até 7%)
      ringO.setAttribute("stroke-dasharray", `${(oFrac * 1000).toFixed(1)} 1000`);
      ringP.setAttribute("stroke-dasharray", `${(pFrac * 1000).toFixed(1)} 1000`);
      ringP.setAttribute("stroke-dashoffset", `${(-oFrac * 1000).toFixed(1)}`);
      ringP.style.opacity = pFrac > 0 ? 1 : 0; ringO.style.opacity = oFrac > 0 ? 1 : 0;
      // barra do limite de 7%
      const base = teto || 1;
      bO.style.width = (teto ? Math.min(outras, teto) / base * 100 : 0) + "%";
      bP.style.width = (teto ? valor / base * 100 : 0) + "%";
      R.bar.textContent = teto ? fmtMoney(teto) : "";
      // botão
      if (valor > 0) {
        cta.href = waUrl("simulacao", { valor: fmtMoneyShort(valor) }); cta.target = "_blank"; cta.rel = "noopener";
        cta.removeAttribute("aria-disabled");
      } else {
        cta.href = waUrl("pf"); cta.target = "_blank"; cta.rel = "noopener";
      }
    }
    compute();
  }

  /* ---------------- dados bancários ---------------- */
  function bank() {
    const box = $("#bank-box"), b = C.bank || {};
    if (!box) return;
    if (b.showPublicly) {
      box.innerHTML = `<p><strong>Conta específica do projeto (publicada no DOU)</strong></p>
        <dl><dt>Banco</dt><dd>${b.bank}</dd><dt>Agência</dt><dd>${b.agency}</dd><dt>Conta</dt><dd>${b.account}</dd>
        <dt>Tipo</dt><dd>${b.accountType}</dd><dt>CNPJ</dt><dd>${b.holderCnpj}</dd></dl>`;
    } else {
      box.innerHTML = `<p>Os dados da conta específica do projeto são enviados pela equipe no atendimento, junto com as orientações para o recibo.</p>
        <a class="btn btn-ghost btn-sm" href="${waUrl("pf")}" target="_blank" rel="noopener">Solicitar dados para depósito</a>`;
      const d = get("documents.dou") || {};
      const m = $("#excerpt-mask");
      if (m && d.bankBand) { m.hidden = false; m.style.top = d.bankBand.y * 100 + "%"; m.style.height = d.bankBand.h * 100 + "%"; }
      const pm = $("#dv-bankmask"), bp = d.bankBandPage;
      if (pm && bp) { pm.hidden = false; Object.assign(pm.style, { left: bp.x * 100 + "%", top: bp.y * 100 + "%", width: bp.w * 100 + "%", height: bp.h * 100 + "%" }); }
    }
  }

  /* ---------------- meta e contagem regressiva ---------------- */
  function goal() {
    const f = C.funding || {};
    if (typeof f.raised === "number" && f.goal) {
      const wrap = $("#goal-progress"); wrap.hidden = false;
      const pct = Math.min(100, (f.raised / f.goal) * 100);
      $("#g-raised").textContent = fmtMoney(f.raised);
      $("#g-left").textContent = fmtMoney(Math.max(0, f.goal - f.raised));
      $("#g-pct").textContent = fmtPct(pct, 1);
      if (typeof f.contributors === "number") { $("#g-contrib-wrap").hidden = false; $("#g-contrib").textContent = fmtInt(f.contributors); }
      if (f.lastUpdate) $("#g-updated").textContent = "Última atualização: " + fmtDate(f.lastUpdate);
      const fill = $("#goal-fill");
      const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { fill.style.width = pct + "%"; io.disconnect(); } }, { threshold: 0.4 });
      io.observe(wrap);
      wrap.setAttribute("role", "progressbar"); wrap.setAttribute("aria-valuenow", pct.toFixed(1)); wrap.setAttribute("aria-valuemin", "0"); wrap.setAttribute("aria-valuemax", "100");
      wrap.setAttribute("aria-label", "Percentual da meta captado");
    }
    // contagem regressiva até o fim do dia do prazo (horário de Brasília)
    const end = new Date(`${f.deadline || "2027-09-15"}T23:59:59-03:00`).getTime();
    const D = $("#cd-d"), H = $("#cd-h"), M = $("#cd-m"), S = $("#cd-s");
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      if (s === 0) { $(".countdown .cd-title").textContent = "O período de captação publicado no DOU foi encerrado."; clearInterval(tick._i); }
      const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
      D.textContent = fmtInt(d); H.textContent = pad(h); M.textContent = pad(m); S.textContent = pad(s);
    };
    tick(); tick._i = setInterval(tick, 1000);
  }

  /* ---------------- documento oficial ---------------- */
  function documents() {
    const d = get("documents.dou") || {};
    const verify = $("#btn-verify-doc"); if (verify && get("links.autenticidade")) verify.href = get("links.autenticidade");
    if (d.file) { $("#btn-download-doc").href = d.file; $("#dv-pdf").href = d.file; }
    const dlg = $("#docviewer"), btn = $("#btn-view-doc");
    if (!d.available) { btn.setAttribute("aria-disabled", "true"); $("#btn-download-doc").setAttribute("aria-disabled", "true"); return; }
    const hl = $("#dv-highlight"), page = $("#dv-page"), dimg = $("#dv-img"), zoom = $("#dv-zoom");
    if (d.highlight) Object.assign(hl.style, { left: d.highlight.x * 100 + "%", top: d.highlight.y * 100 + "%", width: d.highlight.w * 100 + "%", height: d.highlight.h * 100 + "%" });
    btn.addEventListener("click", () => {
      if (!d.pageImage) { window.open(d.file + (d.page ? "#page=" + d.page : ""), "_blank", "noopener"); return; }
      if (!dimg.getAttribute("src")) dimg.src = d.pageImage;
      dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
      const go = () => setTimeout(() => hl.scrollIntoView({ block: "center", inline: "center", behavior: reduceMotion ? "auto" : "smooth" }), 120);
      dimg.complete ? go() : dimg.addEventListener("load", go, { once: true });
    });
    dlg.addEventListener("click", (e) => { if (e.target.closest("[data-dv='close']") || e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; btn.focus(); });
    zoom.addEventListener("click", () => {
      const on = !page.classList.contains("zoom"); page.classList.toggle("zoom", on);
      zoom.setAttribute("aria-pressed", on); zoom.textContent = on ? "Reduzir" : "Ampliar";
      setTimeout(() => hl.scrollIntoView({ block: "center", inline: "center" }), 320);
    });
    $$("[data-copy-from]").forEach((b) => b.addEventListener("click", () => copyText($("#" + b.dataset.copyFrom).textContent.trim(), "Código copiado!")));
  }

  /* ---------------- materiais para contadores ---------------- */
  function materials() {
    const ul = $("#materials-list"); if (!ul) return;
    const list = get("documents.materials") || [];
    if (!list.length) {
      ul.innerHTML = `<li class="empty">Materiais em preparação. Solicite pelo WhatsApp e receba em primeira mão.</li>`;
      return;
    }
    list.forEach((m) => { const li = document.createElement("li"); const a = document.createElement("a"); a.href = m.file; a.download = ""; a.textContent = m.title; li.append(a); ul.append(li); });
  }

  /* ---------------- FAQ ---------------- */
  function faq() {
    const wrap = $("#faq-list"), items = C.faq || []; if (!wrap) return;
    items.forEach((it, i) => {
      const el = document.createElement("div"); el.className = "faq-item reveal";
      el.innerHTML = `<h3 style="margin:0;font:inherit"><button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}"><span></span><i class="plus" aria-hidden="true"></i></button></h3>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p></p></div></div>`;
      $(".faq-q span", el).textContent = it.q; $(".faq-a p", el).textContent = it.a;
      const btn = $(".faq-q", el), panel = $(".faq-a", el);
      panel.inert = true;
      btn.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; btn.setAttribute("aria-expanded", open); el.classList.toggle("open", open); panel.inert = !open; });
      wrap.appendChild(el);
    });
    // dados estruturados para buscadores
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })) });
    document.head.appendChild(ld);
  }

  /* ---------------- compartilhamento ---------------- */
  function share() {
    const url = get("site.url") && !/SEU-USUARIO/.test(get("site.url")) ? get("site.url") : location.href.split("#")[0];
    const text = get("site.shareText") || document.title;
    $$("[data-share]").forEach((b) => b.addEventListener("click", async () => {
      if (navigator.share) { try { await navigator.share({ title: document.title, text, url }); } catch (_) {} }
      else copyText(url, "Link copiado! Cole onde quiser compartilhar.");
    }));
    $$("[data-copy-link]").forEach((b) => b.addEventListener("click", () => copyText(url, "Link copiado!")));
    const enc = encodeURIComponent;
    $$("[data-share-to]").forEach((a) => {
      const t = a.dataset.shareTo;
      a.href = t === "whatsapp" ? `https://wa.me/?text=${enc(text + " " + url)}`
        : t === "facebook" ? `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`
        : `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`;
    });
  }

  /* ---------------- QR Code ---------------- */
  function qr() {
    const box = $("#qr"); if (!box) return;
    const draw = () => {
      if (typeof window.qrcode !== "function") return;
      const q = window.qrcode(0, "M"); q.addData(waUrl("geral")); q.make();
      box.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }).replace(/fill="black"/g, 'fill="#061331"');
      const s = $("svg", box); if (s) { s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); }
    };
    if (typeof window.qrcode === "function") draw(); else window.addEventListener("load", draw);
  }

  /* ---------------- início ---------------- */
  function init() {
    applyBindings(); wireWhatsApp(); header(); faq(); reveals(); counters(); parallax();
    gallery(); calculator(); bank(); goal(); documents(); materials(); share(); qr();
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
