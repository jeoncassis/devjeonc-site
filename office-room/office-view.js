// 사무실 건물 그림 + 직원 위치·말풍선 (LAN 화면과 홈페이지 히든 페이지 공용)
// 사용: const v = OfficeView(div, { image: "office.jpg", onPerson: (id) => … }); v.update(snapshot);
(function () {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function left(until) {
    const s = Math.max(0, until - Date.now() / 1000);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return h ? `${h}시간 ${m}분` : `${Math.max(1, m)}분`;
  }

  function statusText(e) {
    switch (e.status) {
      case "일하는중": return "✍️ 일하는 중";
      case "회의": return "💬 회의 중";
      case "휴가": return e.provider === "ollama_pc" ? "🍖 옥상 휴가 · AI 꺼짐" : `🍖 옥상 휴가 · ${left(e.until)} 뒤 복귀`;
      case "쉬는중": return e.provider === "ollama_pc" ? "☕ 쉬는 중" : `☕ 쉬는 중 · ${left(e.until)}`;
      case "꺼짐": return "💤 퇴근";
      default: return "";
    }
  }

  const SANTA_HAT = `<svg class="ov-hat" viewBox="0 0 100 90" aria-hidden="true">` +
    `<path d="M14,70 C18,34 33,10 52,9 C70,8 82,22 87,48 L73,50 C70,40 66,35 62,37 C68,48 73,58 76,70 Z" fill="#d62828"/>` +
    `<path d="M52,9 C68,9 80,22 87,48 L73,50 C70,40 66,35 62,37 C68,48 73,58 76,70 L56,70 C58,48 56,28 52,9 Z" fill="#a4161a"/>` +
    `<circle cx="84" cy="52" r="10" fill="#fff" stroke="#ddd" stroke-width="2"/>` +
    `<rect x="6" y="66" width="78" height="20" rx="10" fill="#fff" stroke="#ddd" stroke-width="2"/>` +
    `</svg>`;
  const headCache = {};

  function measureHead(img) {
    const key = img.getAttribute("src") || img.src;
    if (!key) return { hx: 50, hw: 60 };
    if (headCache[key]) return headCache[key];
    let res = { hx: 50, hw: 60 };
    const w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return res;
    try {
      const y0 = Math.floor(h * 0.06);
      const y1 = Math.max(y0 + 1, Math.ceil(h * 0.09));
      const bandH = y1 - y0;
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = bandH;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, y0, w, bandH, 0, 0, w, bandH);
      const data = ctx.getImageData(0, 0, w, bandH).data;
      let minX = w, maxX = -1;
      for (let y = 0; y < bandH; y++) {
        const row = y * w * 4;
        for (let x = 0; x < w; x++) {
          if (data[row + x * 4 + 3] > 128) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
          }
        }
      }
      if (maxX > minX) {
        const cx = ((minX + maxX + 1) / 2) / w * 100;
        const hw = ((maxX - minX + 1) / w) * 100;
        res = { hx: +cx.toFixed(2), hw: +hw.toFixed(2) };
      }
    } catch (_) {
      // 측정 실패 시 기본값(--hx:50%, --hw:60%) 사용
    }
    headCache[key] = res;
    return res;
  }

  function applyHead(fig, img) {
    const key = img.getAttribute("src") || "";
    if (key && headCache[key]) {
      fig.style.setProperty("--hx", headCache[key].hx + "%");
      fig.style.setProperty("--hw", headCache[key].hw + "%");
      return;
    }
    if (!img.complete || !img.naturalWidth) {
      fig.style.removeProperty("--hx");
      fig.style.removeProperty("--hw");
      return;
    }
    const { hx, hw } = measureHead(img);
    fig.style.setProperty("--hx", hx + "%");
    fig.style.setProperty("--hw", hw + "%");
  }

  function bindHeadMeasure(fig, img) {
    img.addEventListener("load", () => applyHead(fig, img));
    img.addEventListener("error", () => {
      fig.style.setProperty("--hx", "50%");
      fig.style.setProperty("--hw", "60%");
    });
    applyHead(fig, img);
  }

  window.OfficeView = function (root, opts = {}) {
    root.classList.add("ov-building");
    root.innerHTML = `<img class="ov-img" src="${esc(opts.image || "office.jpg")}" alt="사무실 건물">
      <div class="ov-rooms"></div><div class="ov-people"></div>`;
    const layer = root.querySelector(".ov-people");
    const base = opts.base || "";                       // 그림 폴더 앞 경로
    const sprite = (a) => `${base}people/${a}.png?v=1`;
    const shownBubble = {};
    const talkTimer = {};
    let first = true;
    let S = null;

    const roomOf = (id) => S.rooms.rooms.find((r) => r.id === id) || S.rooms.rooms.find((r) => r.id === "lobby");

    function talk(el, id, text) {
      el.querySelector(".ov-talk")?.remove();
      const b = document.createElement("div");
      b.className = "ov-talk";
      b.textContent = text;
      el.prepend(b);
      clearTimeout(talkTimer[id]);
      talkTimer[id] = setTimeout(() => b.remove(), 9000);
    }

    function update(snap) {
      S = snap;
      root.querySelector(".ov-rooms").innerHTML = S.rooms.rooms.map((r) =>
        `<div class="ov-room" style="left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.h}%">
           <span class="ov-room-name">${esc(r.name)}</span>
           ${r.id === "ceo" && S.stats?.new_directive ? '<span class="ov-mail" title="대표님 지시 처리 중">📩</span>' : ""}
         </div>`).join("");

      // 고정 인물(대표님·메니저 등): AI 없이 정해진 방에 서 있음
      for (const [i, f] of (S.company?.fixtures || []).entries()) {
        let el = layer.querySelector(`.ov-fixed[data-fix="${i}"]`);
        if (!el) {
          el = document.createElement("div");
          el.className = "ov-person ov-fixed" + (f.ceo ? " ov-ceo" : "");
          el.dataset.fix = i;
          el.innerHTML = `<span class="ov-fig">${SANTA_HAT}<img class="ov-sprite" alt="${esc(f.name)}" src="${sprite(f.avatar)}"></span><div class="ov-tag">${esc(f.name)}</div>`;
          bindHeadMeasure(el.querySelector(".ov-fig"), el.querySelector(".ov-sprite"));
          layer.append(el);
        } else {
          const src = sprite(f.avatar), img = el.querySelector(".ov-sprite");
          if (img.getAttribute("src") !== src) {
            img.setAttribute("src", src);
            applyHead(el.querySelector(".ov-fig"), img);
          }
        }
        const r = roomOf(f.room);
        el.style.left = (r.x + r.w * (f.x ?? 0.5)) + "%";
        el.style.top = (r.y + r.h * 0.98) + "%";
      }

      const ids = new Set(S.employees.map((e) => e.id));
      layer.querySelectorAll(".ov-person:not(.ov-fixed)").forEach((el) => { if (!ids.has(el.dataset.id)) el.remove(); });
      const groups = {};
      S.employees.forEach((e) => (groups[e.room] ||= []).push(e));

      for (const e of S.employees) {
        let el = layer.querySelector(`.ov-person[data-id="${CSS.escape(e.id)}"]`);
        if (!el) {
          el = document.createElement("div");
          el.dataset.id = e.id;
          el.innerHTML = `<div class="ov-status"></div><div class="ov-body">${SANTA_HAT}<span class="ov-emoji"></span></div><span class="ov-fig">${SANTA_HAT}<img class="ov-sprite" alt=""></span><div class="ov-tag"></div>`;
          bindHeadMeasure(el.querySelector(".ov-fig"), el.querySelector(".ov-sprite"));
          el.addEventListener("click", () => opts.onPerson && opts.onPerson(e.id));
          layer.append(el);
        }
        const g = groups[e.room];
        const i = g.indexOf(e);
        const r = roomOf(e.room);
        const atSpot = e.spot && e.room === e.desk;
        if (atSpot) {
          el.style.left = (r.x + r.w * e.spot.x) + "%";
          el.style.top = (r.y + r.h * e.spot.y) + "%";
        } else {
          const fx = g.length > 1 ? 0.28 + 0.44 * (i / (g.length - 1)) : 0.5;
          el.style.left = (r.x + r.w * fx) + "%";
          el.style.top = (r.y + r.h * 0.98) + "%";
        }
        el.className = "ov-person st-" + ({ "일하는중": "work", "회의": "meet", "휴가": "off", "쉬는중": "rest", "꺼짐": "out" }[e.status] || "idle");
        if (atSpot && e.spot.seated) el.classList.add("ov-seated");
        el.title = `${e.name} (${e.ai}) — ${e.status}`;
        const body = el.querySelector(".ov-body"), fig = el.querySelector(".ov-fig"), img = el.querySelector(".ov-sprite");
        if (e.avatar) {                                   // 전신 그림
          const src = sprite(e.avatar);
          if (img.getAttribute("src") !== src) {
            img.setAttribute("src", src);
            applyHead(fig, img);
          }
          img.alt = e.name; fig.hidden = false; body.hidden = true;
        } else {                                          // 그림 없으면 이모지 동그라미
          body.style.background = e.color; body.querySelector(".ov-emoji").textContent = e.emoji;
          fig.hidden = true; body.hidden = false;
        }
        el.querySelector(".ov-tag").innerHTML = `${esc(e.name)} <small>${esc(e.ai)}</small>`;
        const st = statusText(e);
        const stEl = el.querySelector(".ov-status");
        stEl.textContent = st;
        stEl.hidden = !st;

        const b = e.bubble;
        if (b && shownBubble[e.id] !== b.ts) {
          const age = (Date.now() - new Date(b.ts.replace(" ", "T"))) / 1000;
          shownBubble[e.id] = b.ts;
          if (!first || age < 120) talk(el, e.id, b.text);
        }
      }
      first = false;
    }

    return { update };
  };
})();
