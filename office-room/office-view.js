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
          el.innerHTML = `<img class="ov-sprite" alt="${esc(f.name)}" src="${sprite(f.avatar)}"><div class="ov-tag">${esc(f.name)}</div>`;
          layer.append(el);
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
          el.innerHTML = `<div class="ov-status"></div><div class="ov-body"></div><img class="ov-sprite" alt=""><div class="ov-tag"></div>`;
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
        const body = el.querySelector(".ov-body"), img = el.querySelector(".ov-sprite");
        if (e.avatar) {                                   // 전신 그림
          const src = sprite(e.avatar);
          if (img.getAttribute("src") !== src) img.setAttribute("src", src);
          img.alt = e.name; img.hidden = false; body.hidden = true;
        } else {                                          // 그림 없으면 이모지 동그라미
          body.style.background = e.color; body.textContent = e.emoji;
          img.hidden = true; body.hidden = false;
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
