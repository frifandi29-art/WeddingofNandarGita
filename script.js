/* =====================================================
   KONFIGURASI — ubah data undangan hanya di bagian ini
   ===================================================== */
const CONFIG = {
  // Foto: letakkan file di folder assets/. Jika file tidak ada, placeholder tampil otomatis.
  coverPhoto: "foto/FOTO/cover.jpeg",
  heroPhoto: "foto/FOTO/hero.jpeg",
  groom: {
    full: "Nandar Suryana", nick: "Nandar",
    parents: "Putra dari Bapak Ade Nirwana & Ibu Suwarni",
    photo: "assets/nandar.jpg", instagram: "https://www.instagram.com/nndrsryna?mdxt=MXc0ZzE2OHltdHEzdw=="
  },
  bride: {
    full: "Gita Puspita", nick: "Gita",
    parents: "Putri dari Bapak Saripudin & Ibu Amay",
    photo: "foto/FOTO/GITA.jpeg", instagram: "https://www.instagram.com/gitaaapsta?rpxt=ZG9rcmdjaXR6Ymxw"
  },
  // Format ISO + zona waktu (+07:00 = WIB). Countdown menuju tanggal ini.
  weddingDate: "2026-12-16T08:00:00+07:00",
  events: [
    {
      title: "Akad Nikah",
      start: "2026-12-16T07:00:00+07:00", end: "2026-12-16T10:00:00+07:00",
      venue: "Rumah mempelai Wanita", address: "Kecamatan Puspahiang Desa Cimanggu Kampung Ciseer",
      mapUrl: "https://maps.app.goo.gl/G2yicbdjMz1J7jFBA" // kosongkan agar dibuat otomatis dari nama tempat + alamat, atau isi link Google Maps sendiri
    },
    {
      title: "Resepsi Pernikahan",
      start: "2026-12-16T09:00:00+07:00", end: "2026-12-16T14:00:00+07:00",
      venue: "Rumah mempelai Wanita", address: "Kecamatan Puspahiang Desa Cimanggu Kampung Ciseer",
      mapUrl: "https://maps.app.goo.gl/G2yicbdjMz1J7jFBA"
    }
  ],
  quote: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    ref: "QS. Ar-Rum [30]: 21"
  },
  gallery: ["foto/p1.jpg", "foto/p2.jpg", "foto/p3.jpg", "foto/p5.jpg", "foto/FOTO/biru1.jpeg", "foto/FOTO/biru3.jpeg", "foto/FOTO/biru6.jpeg", "foto/FOTO/biru7.jpeg"],
  story: [
    { date: "Oktober 2025", title: "Awal Bertemu", text: "Tak ada yang menyangka bahwa sebuah pertemuan singkat akan menjadi awal dari segalanya. Di antara miliaran kemungkinan, semesta memilih untuk mempertemukan kami dalam satu waktu yang tak terduga, memulai cerita yang telah Tuhan gariskan. Sebab yang memang ditakdirkan untuk bersama, pada akhirnya akan selalu menemukan jalannya." },
    { date: "Oktober 2025", title: "Menjadi Kita", text: "Dari dua hati yang pernah berjalan sendiri, perlahan kami belajar menjadi satu—saling menerima, memahami, dan bertumbuh bersama. Hingga akhirnya kami sadar, cinta bukan hanya tentang menemukan seseorang, tetapi tentang menemukan rumah di dalam satu sama lain." },
    { date: "April 2026", title: "Sebuah Janji Suci", text: "Dengan keyakinan yang semakin kuat dan restu dari kedua keluarga, kami mengikat sebuah janji dalam pertunangan. Sebagai langkah serius menuju masa depan bersama." },
    { date: "Desember 2026", title: "Selamanya Dimulai", text: "Kini, dengan niat yang sama dan doa yang menyertai, kami memilih untuk menyempurnakan perjalanan ini dalam ikatan suci pernikahan. Sebagai awal baru untuk berbagi hidup, tumbuh, dan menua bersama." }
  ],
  gift: {
    intro: "Kehadiran dan doa Bapak/Ibu/Saudara/i sudah menjadi hadiah terindah. Jika ingin berbagi tanda kasih, kami menyediakan informasi berikut.",
    // Semua data di bawah hanya contoh. Ganti dengan data asli.
    accounts: [
      { bank: "Bank BCA", number: "0542765974", holder: "Gita Puspita" },
      { bank: "Bank BCA", number: "7751144842", holder: "Nandar Suryana" }
    ],
    address: { label: "Alamat pengiriman hadiah", recipient: "Gita Puspita", lines: "Kecamatan Puspahiang Desa Cimanggu Kampung Ciseer" }
  },
  music: { src: "music1.mp3" }, // taruh file audio Anda di sini
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbz9ILMFjYQaOKXKN5LCxENV4XkA9ssjDgxm4RVIygl3oNm1PfDjFoYmBLHGVvkx93tcoQ/exec",      // URL Google Apps Script / endpoint backend. Lihat README.md
    whatsapp: "682295268715"       // cadangan tanpa backend, format 628123456789. Boleh dikosongkan
  },

  // Kolom ucapan & doa (komentar tamu). Panduan pemasangan: PANDUAN-KOMENTAR.md
  comments: {
    endpoint: "https://script.google.com/macros/s/AKfycbx7V5TRxoMBHqfiwbLDkFTuUJOr8-YbTddzOGcBmLU_aW95it94OoeoPzuak_3l-_qg/exec",      // URL Web App Google Apps Script. Jika kosong, komentar hanya tersimpan di browser ini (mode uji coba)
    pageSize: 8,       // jumlah ucapan yang ditampilkan per halaman
    cooldownSec: 30    // jeda minimal antar kiriman dari perangkat yang sama
  },

  closing: "Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Terima kasih atas segala cinta dan perhatian yang diberikan."
};
/* ===================== AKHIR KONFIGURASI ===================== */

const $ = (s, r = document) => r.querySelector(s);
const TZ = "Asia/Jakarta";
const fmt = (d, o) => new Intl.DateTimeFormat("id-ID", { timeZone: TZ, ...o }).format(new Date(d));
const fullDate = d => fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortDate = d => fmt(d, { day: "numeric", month: "long", year: "numeric" });
const hhmm = d => fmt(d, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).replace(":", ".");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICON = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>'
};

/* Placeholder SVG jika gambar tidak tersedia */
function placeholder(w, h, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9DFCB"/><stop offset="1" stop-color="#C9D2C1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" fill="#7F6232" font-family="Georgia,serif" font-size="${Math.round(w / 16)}" text-anchor="middle" dominant-baseline="middle">${label || "Foto"}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
document.addEventListener("error", e => {
  const t = e.target;
  if (t.tagName === "IMG" && !t.dataset.fb) {
    t.dataset.fb = "1";
    t.src = placeholder(t.dataset.w || 800, t.dataset.h || 800, t.dataset.label);
  }
}, true);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove("show"), 2600);
}

const mapLink = ev => ev.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${ev.venue} ${ev.address}`);

/* ---------- Render konten dari CONFIG ---------- */
function render() {
  const { groom, bride, weddingDate: wd } = CONFIG;
  const names = `${groom.nick} & ${bride.nick}`;
  document.title = `The Wedding of ${names}`;

  $("#cover-img").src = CONFIG.coverPhoto;
  $("#hero-img").src = CONFIG.heroPhoto;
  $("#cover-names").textContent = names;
  $("#cover-date").textContent = shortDate(wd);
  $("#hero-names").innerHTML = `${groom.full}<br>&amp;<br>${bride.full}`;
  $("#hero-date").textContent = fullDate(wd);
  $("#quote-text").textContent = `\u201C${CONFIG.quote.text}\u201D`;
  $("#quote-ref").textContent = CONFIG.quote.ref;

  const person = p => `
    <article class="person rv">
      <div class="arch"><img src="${p.photo}" alt="Foto ${p.nick}" loading="lazy" data-w="600" data-h="750" data-label="${p.nick}"></div>
      <h3>${p.full}</h3>
      <p class="person__nick">${p.nick}</p>
      <p class="person__parents">${p.parents}</p>
      ${p.instagram ? `<a class="social" href="${p.instagram}" target="_blank" rel="noopener noreferrer">${ICON.ig}<span>Instagram</span></a>` : ""}
    </article>`;
  $("#couple").innerHTML = person(groom) + '<span class="amp rv" aria-hidden="true">&amp;</span>' + person(bride);

  $("#events").innerHTML = CONFIG.events.map(ev => `
    <article class="card rv">
      <h3>${ev.title}</h3>
      <p class="card__row">${ICON.cal}<span>${fullDate(ev.start)}</span></p>
      <p class="card__row"><span>${hhmm(ev.start)} \u2013 ${hhmm(ev.end)} WIB</span></p>
      <p class="card__venue">${ev.venue}</p>
      <p class="card__row">${ICON.pin}<span>${ev.address}</span></p>
      <a class="btn btn--ghost" href="${mapLink(ev)}" target="_blank" rel="noopener noreferrer">Lihat Lokasi</a>
    </article>`).join("");

  const ratios = ["3/4", "1/1", "4/5", "4/3", "3/4", "1/1", "4/5", "3/4"];
  $("#gallery").innerHTML = CONFIG.gallery.map((src, i) => {
    const r = ratios[i % ratios.length];
    const [a, b] = r.split("/").map(Number);
    return `<button type="button" style="aspect-ratio:${r}" data-full="${src}" aria-label="Buka foto ${i + 1}">
      <img src="${src}" alt="Foto galeri ${i + 1}" loading="lazy" data-w="${a * 200}" data-h="${b * 200}" data-label="Foto ${i + 1}"></button>`;
  }).join("");

  $("#timeline").innerHTML = CONFIG.story.map(s => `
    <li class="rv"><time>${s.date}</time><h3>${s.title}</h3><p>${s.text}</p></li>`).join("");

  $("#gift-intro").textContent = CONFIG.gift.intro;
  const a = CONFIG.gift.address;
  $("#gifts").innerHTML = CONFIG.gift.accounts.map(acc => `
    <div class="bank rv">
      <p class="bank__name">${acc.bank}</p>
      <p class="bank__no">${acc.number}</p>
      <p>a.n. ${acc.holder}</p>
      <button type="button" class="btn" data-copy="${acc.number}">${ICON.copy}<span>Salin nomor</span></button>
    </div>`).join("") + (a ? `
    <div class="card rv"><h3>${a.label}</h3><p>${a.recipient}</p><p>${a.lines}</p></div>` : "");

  $("#closing-text").textContent = CONFIG.closing;
  $("#closing-names").textContent = names;
  $("#closing-date").textContent = fullDate(wd);
}

/* ---------- Tamu dari URL: ?to=Nama%20Tamu ---------- */
function setupGuest() {
  const to = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 80);
  if (to) { $("#guest-name").textContent = to; $("#f-name").value = to; $("#c-name").value = to; }
}

/* ---------- Countdown ---------- */
function setupCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const box = $("#count");
  box.innerHTML = ["Hari", "Jam", "Menit", "Detik"].map(l => `<div><b data-u="${l}">00</b><span>${l}</span></div>`).join("");
  const tick = () => {
    const diff = target - Date.now();
    if (Number.isNaN(target) || diff <= 0) {
      box.hidden = true; $("#count-done").hidden = false;
      clearInterval(timer); return;
    }
    const v = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
    box.querySelectorAll("b").forEach((el, i) => { el.textContent = String(v[i]).padStart(2, "0"); });
  };
  const timer = setInterval(tick, 1000);
  tick();
}

/* ---------- Animasi saat section terlihat ---------- */
function setupReveal() {
  const els = document.querySelectorAll(".rv");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  els.forEach(e => io.observe(e));
}

/* ---------- Musik ---------- */
const audio = new Audio();
audio.loop = true; audio.preload = "none"; audio.src = CONFIG.music.src;
function setMusicUI(on) {
  const b = $("#music");
  b.classList.toggle("playing", on);
  b.setAttribute("aria-pressed", String(on));
  b.setAttribute("aria-label", on ? "Jeda musik" : "Putar musik");
}
function toggleMusic() {
  if (!audio.paused) { audio.pause(); setMusicUI(false); return; }
  audio.play().then(() => setMusicUI(true))
    .catch(() => { setMusicUI(false); toast("Musik tidak bisa diputar. Cek file " + CONFIG.music.src); });
}
audio.addEventListener("pause", () => setMusicUI(false));

/* ---------- Buka undangan ---------- */
function openInvitation() {
  const cover = $("#cover");
  cover.classList.add("is-open");
  document.body.classList.remove("is-locked");
  document.body.classList.add("is-open");
  window.scrollTo(0, 0);
  setTimeout(() => { cover.hidden = true; }, reduceMotion ? 0 : 1100);
  audio.play().then(() => setMusicUI(true)).catch(() => { }); // dipicu klik pengguna; jika gagal, diabaikan
}

/* ---------- Lightbox ---------- */
function setupLightbox() {
  const lb = $("#lightbox"), img = $("#lb-img");
  let opener = null;
  const close = () => { lb.hidden = true; img.removeAttribute("src"); if (opener) opener.focus(); };
  $("#gallery").addEventListener("click", e => {
    const btn = e.target.closest("button[data-full]");
    if (!btn) return;
    opener = btn;
    const thumb = btn.querySelector("img");
    img.src = thumb.currentSrc || thumb.src; img.alt = thumb.alt;
    lb.hidden = false; $("#lb-close").focus();
  });
  $("#lb-close").addEventListener("click", close);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) close(); });
}

/* ---------- Salin rekening ---------- */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    throw new Error("clipboard tidak tersedia");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}
function setupCopy() {
  $("#gifts").addEventListener("click", async e => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const ok = await copyText(b.dataset.copy);
    toast(ok ? "Nomor rekening berhasil disalin" : "Gagal menyalin. Salin nomor secara manual.");
  });
}

/* ---------- RSVP ---------- */
function setupRSVP() {
  const form = $("#rsvp-form"), statusEl = $("#rsvp-status"), btn = $("#rsvp-btn");
  const setErr = (k, m) => {
    const p = form.querySelector(`[data-for="${k}"]`); if (p) p.textContent = m || "";
    const f = form.elements[k]; if (f && f.classList) f.classList.toggle("invalid", !!m);
  };
  const say = (msg, cls) => { statusEl.textContent = msg; statusEl.className = "form__status " + (cls || ""); };

  function validate(d) {
    let ok = true;
    ["name", "status", "guests", "message"].forEach(k => setErr(k, ""));
    if (d.name.length < 2) { setErr("name", "Isi nama minimal 2 huruf."); ok = false; }
    if (!d.status) { setErr("status", "Pilih status kehadiran."); ok = false; }
    if (d.status && d.status !== "Tidak Hadir" && !(Number.isInteger(d.guests) && d.guests >= 1 && d.guests <= 10)) {
      setErr("guests", "Jumlah tamu harus 1 sampai 10."); ok = false;
    }
    if (d.message.length > 500) { setErr("message", "Ucapan maksimal 500 karakter."); ok = false; }
    return ok;
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(form);
    const d = {
      name: String(fd.get("name") || "").trim(),
      status: fd.get("status") || "",
      guests: Number(fd.get("guests")),
      message: String(fd.get("message") || "").trim()
    };
    if (d.status === "Tidak Hadir") d.guests = 0;
    if (!validate(d)) { say("Periksa kembali isian yang ditandai.", "bad"); return; }

    const { endpoint, whatsapp } = CONFIG.rsvp;
    if (endpoint) {
      btn.disabled = true; say("Mengirim\u2026");
      try {
        // text/plain menghindari preflight CORS pada Google Apps Script
        const res = await fetch(endpoint, { method: "POST", body: JSON.stringify({ ...d, sentAt: new Date().toISOString() }) });
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error("Respons server tidak valid");
        say("Terima kasih! Konfirmasi Anda sudah diterima.", "ok");
        form.reset(); $("#f-guests").value = 1;
      } catch (err) {
        say("Konfirmasi gagal terkirim. Coba lagi beberapa saat.", "bad");
      } finally { btn.disabled = false; }
    } else if (whatsapp) {
      const text = `Halo, saya ${d.name}. Konfirmasi kehadiran: ${d.status}${d.guests ? ` (${d.guests} orang)` : ""}.${d.message ? `\nUcapan: ${d.message}` : ""}`;
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      say("WhatsApp dibuka. Tekan kirim di WhatsApp untuk menyelesaikan konfirmasi.", "ok");
    } else {
      say("Konfirmasi belum terkirim karena backend RSVP belum dikonfigurasi (lihat README.md).", "bad");
    }
  });
}

/* ---------- Ucapan & doa (komentar) ---------- */
function setupComments() {
  const cfg = CONFIG.comments;
  const endpoint = cfg.endpoint;
  const LOCAL_KEY = "undangan-ucapan-v1", NAME_KEY = "undangan-nama", LAST_KEY = "undangan-ucapan-terakhir";
  const form = $("#comment-form"), btn = $("#comment-btn"), statusEl = $("#comment-status");
  const list = $("#wishes-list"), stateEl = $("#wishes-state"), countEl = $("#wishes-count");
  const moreBtn = $("#wishes-more"), retryBtn = $("#wishes-retry");
  const nameIn = $("#c-name"), msgIn = $("#c-message"), counter = $("#c-count");
  const MAX_MSG = 300;
  let all = [], shown = 0;

  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { } }
  };
  const say = (msg, cls) => { statusEl.textContent = msg; statusEl.className = "form__status " + (cls || ""); };
  const setErr = (k, m) => {
    const p = form.querySelector(`[data-cfor="${k}"]`); if (p) p.textContent = m || "";
    const f = form.elements[k]; if (f && f.classList) f.classList.toggle("invalid", !!m);
  };

  /* Penyimpanan: Google Apps Script bila endpoint diisi, jika tidak localStorage (uji coba) */
  const api = {
    async list() {
      if (!endpoint) {
        try { return JSON.parse(ls.get(LOCAL_KEY) || "[]"); } catch { return []; }
      }
      const url = endpoint + (endpoint.includes("?") ? "&" : "?") + "action=comments&_=" + Date.now();
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok || !json.ok || !Array.isArray(json.comments)) throw new Error("Respons server tidak valid");
      return json.comments;
    },
    async add(c) {
      if (!endpoint) {
        let cur = []; try { cur = JSON.parse(ls.get(LOCAL_KEY) || "[]"); } catch { }
        cur.unshift(c); ls.set(LOCAL_KEY, JSON.stringify(cur.slice(0, 200)));
        return;
      }
      // text/plain menghindari preflight CORS pada Google Apps Script
      const res = await fetch(endpoint, { method: "POST", body: JSON.stringify({ action: "comment", name: c.name, message: c.message }) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Respons server tidak valid");
    }
  };

  const rtf = new Intl.RelativeTimeFormat("id", { numeric: "auto" });
  function ago(ts) {
    const s = Math.round((ts - Date.now()) / 1000), a = Math.abs(s);
    if (!ts || Number.isNaN(a)) return "";
    if (a < 60) return "baru saja";
    if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
    if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
    if (a < 86400 * 30) return rtf.format(Math.round(s / 86400), "day");
    return shortDate(ts);
  }

  // Dibuat lewat DOM + textContent agar isi komentar tidak pernah dieksekusi sebagai HTML
  function wishEl(c, isNew) {
    const li = document.createElement("li");
    li.className = "wish" + (isNew ? " wish--new" : "");
    const av = document.createElement("div"); av.className = "wish__avatar"; av.setAttribute("aria-hidden", "true");
    av.textContent = (Array.from(c.name.trim())[0] || "?");
    const body = document.createElement("div");
    const head = document.createElement("div"); head.className = "wish__head";
    const nm = document.createElement("span"); nm.className = "wish__name"; nm.textContent = c.name;
    const tm = document.createElement("time"); tm.className = "wish__time"; tm.textContent = ago(c.ts);
    if (c.ts) tm.dateTime = new Date(c.ts).toISOString();
    head.append(nm, tm);
    const tx = document.createElement("p"); tx.className = "wish__text"; tx.textContent = c.message;
    body.append(head, tx);
    li.append(av, body);
    return li;
  }

  function paint() {
    const next = all.slice(shown, shown + cfg.pageSize);
    next.forEach(c => list.appendChild(wishEl(c)));
    shown += next.length;
    countEl.textContent = all.length ? `${all.length} ucapan` : "";
    stateEl.textContent = all.length ? "" : "Belum ada ucapan. Jadilah yang pertama!";
    stateEl.className = "wishes__state";
    moreBtn.hidden = shown >= all.length;
    retryBtn.hidden = true;
  }

  async function load() {
    stateEl.textContent = "Memuat ucapan\u2026"; stateEl.className = "wishes__state";
    retryBtn.hidden = true; moreBtn.hidden = true;
    try {
      const data = await api.list();
      all = data
        .map(c => ({ name: String(c.name || "").slice(0, 60), message: String(c.message || "").slice(0, MAX_MSG), ts: Number(c.ts) || 0 }))
        .filter(c => c.name && c.message);
      list.replaceChildren(); shown = 0;
      paint();
    } catch {
      stateEl.textContent = "Ucapan belum bisa dimuat. Periksa koneksi Anda.";
      stateEl.className = "wishes__state bad";
      retryBtn.hidden = false;
    }
  }

  if (!endpoint) {
    const note = document.createElement("p");
    note.className = "wishes__state";
    note.textContent = "Mode uji coba: ucapan hanya tersimpan di browser ini sampai endpoint dipasang.";
    $("#wishes").prepend(note);
  }

  // Isi nama dari ingatan browser bila tidak ada ?to=
  if (!nameIn.value) nameIn.value = (ls.get(NAME_KEY) || "").slice(0, 60);

  msgIn.addEventListener("input", () => { counter.textContent = `${msgIn.value.length} / ${MAX_MSG}`; });
  moreBtn.addEventListener("click", paint);
  retryBtn.addEventListener("click", load);

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const d = { name: nameIn.value.trim().replace(/\s+/g, " "), message: msgIn.value.trim() };
    setErr("name", ""); setErr("message", "");
    let ok = true;
    if (d.name.length < 2) { setErr("name", "Isi nama minimal 2 huruf."); ok = false; }
    if (!d.message) { setErr("message", "Tulis ucapan Anda terlebih dahulu."); ok = false; }
    else if (d.message.length > MAX_MSG) { setErr("message", `Ucapan maksimal ${MAX_MSG} karakter.`); ok = false; }
    if (!ok) { say("Periksa kembali isian yang ditandai.", "bad"); return; }

    if (form.elements.website.value) { say("Terima kasih atas ucapan Anda!", "ok"); form.reset(); return; } // bot

    const wait = Math.ceil(cfg.cooldownSec - (Date.now() - Number(ls.get(LAST_KEY) || 0)) / 1000);
    if (wait > 0) { say(`Mohon tunggu ${wait} detik sebelum mengirim ucapan lagi.`, "bad"); return; }

    btn.disabled = true; say("Mengirim\u2026");
    try {
      const item = { ...d, ts: Date.now() };
      await api.add(item);
      ls.set(LAST_KEY, String(Date.now())); ls.set(NAME_KEY, d.name);
      all.unshift(item); shown += 1;
      list.prepend(wishEl(item, true));
      countEl.textContent = `${all.length} ucapan`; stateEl.textContent = "";
      list.scrollTop = 0;
      msgIn.value = ""; counter.textContent = `0 / ${MAX_MSG}`;
      say("Terima kasih! Ucapan Anda sudah terkirim.", "ok");
    } catch {
      say("Ucapan gagal terkirim. Coba lagi beberapa saat.", "bad");
    } finally { btn.disabled = false; }
  });

  load();
}

/* ---------- Mulai ---------- */
render();
setupGuest();
setupCountdown();
setupLightbox();
setupCopy();
setupRSVP();
setupComments();
setupReveal();
$("#open").addEventListener("click", openInvitation);
$("#music").addEventListener("click", toggleMusic);
