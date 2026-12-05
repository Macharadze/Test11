(function () {
  const STORE_KEY = "advent-opened-v1";
  const MONTH = 11; // დეკემბერი (0-based)

  // ტესტისთვის: index.html?day=12 -> ისე იმუშავებს თითქოს დღეს 12 დეკემბერია
  function getNow() {
    const p = new URLSearchParams(location.search).get("day");
    if (p && /^\d+$/.test(p)) return new Date(CONFIG.year, MONTH, +p);
    return new Date();
  }

  function loadOpened() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  let saveOpened = function (o) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(o)); } catch (e) {}
  }

  const now = getNow();
  // status: before (დეკემბრამდე), during, after (31-ის შემდეგ)
  const before = now.getFullYear() < CONFIG.year || (now.getFullYear() === CONFIG.year && now.getMonth() < MONTH);
  const after = now.getFullYear() > CONFIG.year;
  const today = before ? 0 : after ? 99 : (now.getMonth() === MONTH ? now.getDate() : 99);

  // ტესტ რეჟიმი: index.html?test=1 -> ყველა დღე იხსნება, მაგრამ არაფერი ინახება
  const TEST = new URLSearchParams(location.search).has("test");
  const opened = TEST ? {} : loadOpened();
  if (TEST) saveOpened = function () {};
  const grid = document.getElementById("grid");
  const modal = document.getElementById("modal");
  const toast = document.getElementById("toast");

  document.getElementById("subtitle").textContent =
    CONFIG.name + ", ყოველ დღეს შენთვის ერთი პატარა სიურპრიზი დაგელოდება 💝";

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.add("hidden"), 2400);
  }

  function openModal(day) {
    const g = GIFTS[day];
    if (!g) return;
    if (g.page) { location.href = g.page; return; }
    document.getElementById("m-emoji").textContent = g.emoji;
    document.getElementById("m-day").textContent = day + " დეკემბერი";
    document.getElementById("m-title").textContent = g.title;
    document.getElementById("m-text").textContent = g.text;
    document.getElementById("m-sign").textContent = CONFIG.signature;
    modal.classList.remove("hidden");
    if (day === 31 || day === 25 || day === 24) burst();
  }
  function closeModal() { modal.classList.add("hidden"); }
  document.getElementById("close").onclick = closeModal;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function render() {
    grid.innerHTML = "";
    for (let d = CONFIG.firstDay; d <= CONFIG.lastDay; d++) {
      const btn = document.createElement("button");
      btn.className = "day";
      btn.type = "button";
      const hasGift = !!GIFTS[d];
      const isOpened = hasGift && !!opened[d];
      const isToday = d === today;
      const isFuture = !TEST && d > today;
      const isMissed = !TEST && !isFuture && !isToday && !isOpened;

      if (isOpened) {
        btn.classList.add("opened");
        btn.innerHTML = `<span class="ico">${GIFTS[d].emoji}</span><span class="num">${d}</span>`;
      } else {
        btn.innerHTML = `<span class="num">${d}</span><span class="ico">🎁</span>`;
        if (isFuture) btn.classList.add("locked");
        if (isToday) btn.classList.add("today");
        if (isMissed) btn.classList.add("missed");
      }

      if (!hasGift) btn.classList.add("empty");

      btn.onclick = () => {
        if (!hasGift) {
          if (isFuture) {
            btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
            return showToast("ეს სიურპრიზი " + d + " დეკემბერს გაიხსნება 🔒");
          }
          return showToast("ეს სიურპრიზი ჯერ მზადდება ✨");
        }
        if (opened[d]) return openModal(d);
        if (isFuture) {
          btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
          return showToast("ეს სიურპრიზი " + d + " დეკემბერს გაიხსნება 🔒");
        }
        if (isMissed && !CONFIG.allowMissed) {
          return showToast("ეს დღე გავიდა 🕰️ ყოველ დღეს მხოლოდ დღევანდელი იხსნება");
        }
        opened[d] = true;
        saveOpened(opened);
        render();
        openModal(d);
      };
      grid.appendChild(btn);
    }
    const f = document.getElementById("footer");
    if (TEST) f.textContent = "🧪 ტესტ რეჟიმი: ყველა დღე იხსნება, ცვლილებები არ ინახება";
    else if (before) f.textContent = "კალენდარი " + CONFIG.firstDay + " დეკემბერს გაიხსნება ✨";
    else if (today > CONFIG.lastDay) f.textContent = "დეკემბერი დასრულდა. მიყვარხარ 💖";
    else f.textContent = "დღეს " + today + " დეკემბერია. დღევანდელი საჩუქარი გელოდება 🎁";
  }
  render();

  // ====== თოვლი ======
  const cv = document.getElementById("snow");
  const ctx = cv.getContext("2d");
  let W, H, flakes = [];
  function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  addEventListener("resize", resize); resize();
  for (let i = 0; i < 80; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.5 + .8, s: Math.random() * 0.8 + .3, d: Math.random() * Math.PI * 2 });
  let parts = [];
  function burst() {
    const em = ["🎆", "✨", "💖", "🌸", "⭐"];
    for (let i = 0; i < 40; i++) parts.push({ x: W / 2, y: H / 2, vx: (Math.random() - .5) * 12, vy: (Math.random() - .8) * 12, life: 90, e: em[i % em.length] });
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (const f of flakes) {
      f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .4;
      if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    ctx.font = "24px serif";
    parts = parts.filter(p => p.life-- > 0);
    for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .25; ctx.globalAlpha = Math.max(p.life / 90, 0); ctx.fillText(p.e, p.x, p.y); }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  tick();
})();
