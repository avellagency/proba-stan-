// Stan na dan Bugojno – zajednički JS za svih 5 stranica
const PHONE = "+38761329880";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Stan%20na%20dan%20Bugojno&query_place_id=ChIJ0zrge6KnX0cR8j9-Zvc4rJA";
const PRICE_FROM = null; // KM ili € po noći, npr. "40 KM" – kad je null prikazuje se "Cijena na upit"
const WEB3FORMS_KEY = "OVDE_KLJUC"; // dok je "OVDE_KLJUC" forma radi u demo režimu i ništa ne šalje
const SITE = "https://stannadanbugojno.ba/"; // PROVJERITI: prava domena (isto u HTML <head>, sitemap.xml, robots.txt)

// POPUNITI sa vlasnikom. PROVJERITI: koja fotka je koja jedinica, broj jedinica, sve činjenice.
// null = nije potvrđeno, na sajtu piše "Na upit". Kreveti su očitani sa fotografija.
const UNITS = [
  { broj: 1, naziv: { bs: "Nova soba sa bračnim krevetom", en: "New double room", de: "Neues Doppelzimmer" },
    kreveti: { bs: "Bračni krevet", en: "Double bed", de: "Doppelbett" },
    osobe: null, kupatilo: null, tv: true, klima: null, wifi: true, parking: null, foto: "gm_02" }, // tv i wifi vidljivi na gm_09 – PROVJERITI da je ista soba
  { broj: 2, naziv: { bs: "Soba sa bračnim krevetom", en: "Double room", de: "Doppelzimmer" },
    kreveti: { bs: "Bračni krevet", en: "Double bed", de: "Doppelbett" },
    osobe: null, kupatilo: null, tv: null, klima: null, wifi: null, parking: null, foto: "gm_05" },
  { broj: 3, naziv: { bs: "Soba sa dva kreveta", en: "Twin room", de: "Zweibettzimmer" },
    kreveti: { bs: "Dva odvojena kreveta", en: "Two single beds", de: "Zwei Einzelbetten" },
    osobe: null, kupatilo: null, tv: null, klima: null, wifi: null, parking: null, foto: "gm_03" }, // PROVJERITI: gm_04 pokazuje dva kreveta bolje od gm_03
  { broj: 4, naziv: { bs: "Soba sa jednim krevetom", en: "Single room", de: "Einzelzimmer" },
    kreveti: { bs: "Jedan krevet", en: "One single bed", de: "Ein Einzelbett" },
    osobe: null, kupatilo: null, tv: null, klima: null, wifi: null, parking: null, foto: "gm_06" },
];

const GALLERY = ["gm_02", "gm_01", "gm_09", "gm_05", "gm_03", "gm_04", "gm_06", "gm_11", "gm_10", "gm_08", "gm_07"];
const H800 = { gm_01: 1067, gm_02: 959, gm_03: 983, gm_04: 1015, gm_05: 1067, gm_06: 1067, gm_07: 1110, gm_08: 1067, gm_09: 985, gm_10: 965, gm_11: 1067 };

// Prevodi: [bs, en]. Ovaj blok čita i build skripta – ne brisati oznake oko objekta.
const S = /*S*/{
  "skip": ["Preskoči na sadržaj","Skip to content"],
  "menu": ["Meni","Menu"],
  "close": ["Zatvori","Close"],
  "nav.home": ["Početna","Home"],
  "nav.smjestaj": ["Smještaj","Rooms"],
  "nav.galerija": ["Galerija","Gallery"],
  "nav.lokacija": ["Lokacija","Location"],
  "nav.kontakt": ["Kontakt","Contact"],
  "nav.main": ["Glavni meni","Main menu"],
  "nav.lang": ["Jezik","Language"],
  "call": ["Pozovite","Call"],
  "foot.contact": ["Kontakt","Contact"],
  "foot.pages": ["Stranice","Pages"],
  "foot.made": ["Izrada: Avella Agency","Made by Avella Agency"],
  "onreq": ["Na upit","On request"],
  "yes": ["Da","Yes"],
  "price.onreq": ["Cijena na upit","Price on request"],
  "price.from": ["od X / noć","from X / night"],
  "title.index": ["Stan na dan Bugojno – sobe i stanovi u centru, Kovačuša","Stan na dan Bugojno – rooms and flats by the night in central Bugojno"],
  "desc.index": ["Sobe i stanovi na dan u naselju Kovačuša, u centru Bugojna. Pišite na Viber ili WhatsApp i dogovorite termin.","Rooms and flats by the night in Kovačuša, central Bugojno. Message us on Viber or WhatsApp to arrange your stay."],
  "title.smjestaj": ["Smještaj – sobe sa brojem na vratima | Stan na dan Bugojno","Rooms – every unit has its own door number | Stan na dan Bugojno"],
  "desc.smjestaj": ["Sobe sa bračnim krevetom, sa dva kreveta i sa jednim krevetom u Kovačuši, Bugojno.","Double, twin and single rooms in Kovačuša, Bugojno."],
  "title.galerija": ["Galerija – fotografije soba i balkona | Stan na dan Bugojno","Gallery – photos of the rooms and balcony | Stan na dan Bugojno"],
  "desc.galerija": ["Prave fotografije smještaja u Kovačuši, Bugojno.","Real photos of the accommodation in Kovačuša, Bugojno."],
  "title.lokacija": ["Lokacija – Kovačuša, Bugojno | Stan na dan Bugojno","Location – Kovačuša, Bugojno | Stan na dan Bugojno"],
  "desc.lokacija": ["Smještaj je u naselju Kovačuša u Bugojnu. Otvorite navigaciju do nas.","The accommodation is in the Kovačuša neighbourhood of Bugojno. Open navigation to find us."],
  "title.kontakt": ["Kontakt i upit | Stan na dan Bugojno","Contact and enquiry | Stan na dan Bugojno"],
  "desc.kontakt": ["Pozovite, pišite na Viber ili WhatsApp, ili pošaljite upit za smještaj u Bugojnu.","Call, message us on Viber or WhatsApp, or send an enquiry for accommodation in Bugojno."],
  "hero.h1": ["Stan na dan u centru Bugojna","Rooms and flats by the night in central Bugojno"],
  "hero.p": ["Kovačuša, nekoliko minuta pješice do centra. Sobe i stanovi za jednu ili više noći.","Kovačuša, a few minutes' walk from the centre. Rooms and flats for one night or more."],
  "cta.send": ["Pošaljite upit","Send an enquiry"],
  "cta.rooms": ["Pogledajte sobe","See the rooms"],
  "doors.h": ["Izaberite svoja vrata","Choose your door"],
  "door": ["Vrata","Door"],
  "more": ["Vidi više","See more"],
  "askdate": ["Pitajte za termin","Ask about dates"],
  "review.h": ["Šta gosti kažu","What guests say"],
  "rating": ["4,3 na Google-u · 24 recenzije","4.3 on Google · 24 reviews"],
  "balc.h": ["Balkon","Balcony"],
  "balc.p": ["Sa balkona se vidi grad i brda oko Bugojna. Uveče se pale svjetla naselja.","From the balcony you can see the town and the hills around Bugojno. In the evening the lights of the neighbourhood come on."],
  "loc.p": ["Bugojno, Bosna i Hercegovina","Bugojno, Bosnia and Herzegovina"],
  "loc.btn": ["Kako do nas","How to find us"],
  "end.h": ["Javite se, odgovaramo brzo.","Get in touch, we reply quickly."],
  "sm.h1": ["Smještaj","Rooms"],
  "sm.p": ["Svaka jedinica ima svoj broj na vratima. Izaberite sobu i pitajte za termin.","Every unit has its own number on the door. Pick a room and ask about dates."],
  "askroom": ["Pitajte za ovu sobu","Ask about this room"],
  "f.kreveti": ["Kreveti","Beds"],
  "f.osobe": ["Broj osoba","Guests"],
  "f.kupatilo": ["Kupatilo","Bathroom"],
  "f.tv": ["TV","TV"],
  "f.klima": ["Klima i grijanje","Air conditioning and heating"],
  "f.wifi": ["Wi‑Fi","Wi‑Fi"],
  "f.parking": ["Parking","Parking"],
  "rules.h": ["Kućni red","House rules"],
  "rules.in": ["Prijava (check-in)","Check-in"],
  "rules.out": ["Odjava (check-out)","Check-out"],
  "rules.pets": ["Kućni ljubimci","Pets"],
  "rules.smoke": ["Pušenje","Smoking"],
  "gal.h1": ["Galerija","Gallery"],
  "gal.open": ["Otvori fotografiju","Open photo"],
  "prev": ["Prethodna fotografija","Previous photo"],
  "next": ["Sljedeća fotografija","Next photo"],
  "lok.h1": ["Lokacija","Location"],
  "lok.p": ["Smještaj je u naselju Kovačuša u Bugojnu.","The accommodation is in the Kovačuša neighbourhood of Bugojno."],
  "lok.map": ["Karta: Kovačuša, Bugojno","Map: Kovačuša, Bugojno"],
  "lok.nav": ["Otvori navigaciju","Open navigation"],
  "lok.dist": ["Udaljenosti","Distances"],
  "lok.centar": ["Centar grada","Town centre"],
  "lok.bus": ["Autobuska stanica","Bus station"],
  "ko.h1": ["Kontakt i upit","Contact and enquiry"],
  "ko.p": ["Najbrže je preko Vibera ili WhatsAppa. Odgovaramo brzo.","The quickest way is Viber or WhatsApp. We reply quickly."],
  "form.h": ["Upit za smještaj","Accommodation enquiry"],
  "form.ime": ["Ime","Name"],
  "form.kontakt": ["Telefon ili email","Phone or email"],
  "form.jedinica": ["Jedinica","Unit"],
  "form.any": ["Svejedno","Any"],
  "form.dolazak": ["Datum dolaska","Arrival date"],
  "form.odlazak": ["Datum odlaska","Departure date"],
  "form.osobe": ["Broj osoba","Number of guests"],
  "form.poruka": ["Poruka","Message"],
  "form.demonote": ["Demo: forma još nije povezana i upit se neće poslati. Za rezervaciju nas pozovite ili pišite na Viber.","Demo: the form is not connected yet and nothing will be sent. To book, please call or message us on Viber."],
  "form.demo": ["Demo režim: upit nije poslan. Pozovite nas na +387 61 329 880.","Demo mode: the enquiry was not sent. Please call us on +387 61 329 880."],
  "form.sending": ["Šaljem…","Sending…"],
  "form.ok": ["Hvala! Javićemo vam se uskoro.","Thank you! We will get back to you soon."],
  "form.fail": ["Slanje nije uspjelo. Pozovite nas na +387 61 329 880.","Sending failed. Please call us on +387 61 329 880."],
  "e.req": ["Popunite ovo polje.","Please fill in this field."],
  "e.contact": ["Upišite telefon ili email.","Enter a phone number or email."],
  "e.dates": ["Odlazak mora biti nakon dolaska.","Departure must be after arrival."],
  "e.persons": ["Upišite broj osoba (najmanje 1).","Enter the number of guests (at least 1)."],
  "alt.gm_01": ["Soba sa bračnim krevetom sa tamnoplavim uzglavljem, sive pločice i zavjese do poda","Room with a double bed with a navy headboard, grey floor tiles and floor-length curtains"],
  "alt.gm_02": ["Nova soba: veliki bračni krevet sa sivim tapaciranim uzglavljem, sive pločice i roze zavjese","New room: large double bed with a grey upholstered headboard, grey tiles and pink curtains"],
  "alt.gm_03": ["Ormar sa ogledalima, parket i prozori sa roletnama","Wardrobe with mirrored doors, parquet floor and windows with blinds"],
  "alt.gm_04": ["Soba sa dva kreveta, parketom i tri prozora","Room with two single beds, parquet floor and three windows"],
  "alt.gm_05": ["Soba sa bračnim krevetom, parketom i ormarom sa ogledalom","Room with a double bed, parquet floor and a mirrored wardrobe"],
  "alt.gm_06": ["Zelena soba sa jednim krevetom i sofom","Green room with a single bed and a sofa"],
  "alt.gm_07": ["Pogled sa balkona noću na osvijetljene zgrade naselja","Night view from the balcony of the lit-up buildings nearby"],
  "alt.gm_08": ["Pogled sa balkona danju na grad i brda","Daytime view from the balcony over the town and hills"],
  "alt.gm_09": ["Soba sa bračnim krevetom, televizorom na zidu i vratima kupatila","Room with a double bed, wall-mounted TV and bathroom door"],
  "alt.gm_10": ["Hodnik sa bijelim vratima i brojem 5","Hallway with white doors and the number 5"],
  "alt.gm_11": ["Trpezarija sa drvenim stolom, stolicama i crvenim tepihom","Dining room with a wooden table, chairs and a red rug"]
}/*/S*/;

const LANGS = ["bs", "en"];
const qs = new URLSearchParams(location.search);
// jezik iz putanje: /en/… je statična kopija, bs je u korijenu
const L = (location.pathname.match(/\/(en)\//) || [])[1] || "bs";
const LI = LANGS.indexOf(L);
const BASE = L === "bs" ? "" : "../";
const t = k => (S[k] ? S[k][LI] : k);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const ICONS = {
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  tv: '<rect width="20" height="15" x="2" y="7" rx="2"/><polyline points="17 2 12 7 7 2"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.86a10 10 0 0 1 14 0"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

function pic(n, sizes, alt, cls = "", eager = false) {
  return `<picture${cls ? ` class="${cls}"` : ""}><source type="image/webp" srcset="${BASE}img/${n}-800.webp 800w, ${BASE}img/${n}-1600.webp 1600w" sizes="${sizes}"><img src="${BASE}img/${n}-800.jpg" srcset="${BASE}img/${n}-800.jpg 800w, ${BASE}img/${n}-1600.jpg 1600w" sizes="${sizes}" width="800" height="${H800[n]}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
const val = v => v == null ? t("onreq") : v === true ? t("yes") : typeof v === "object" ? v[L] : String(v);
const FACTS = ["kreveti", "osobe", "kupatilo", "tv", "klima", "wifi", "parking"];

// Naslovi, meta, hreflang i canonical su statični u HTML-u svake jezičke verzije.

// ——— Jedinice (prije prevoda linkova) ———
const doors = $("#doors");
if (doors) {
  doors.innerHTML =
    `<div class="doors-pin" aria-hidden="true"><div class="pin-frame">${UNITS.map((u, i) => pic(u.foto, "50vw", "", i ? "" : "on")).join("")}</div></div>` +
    `<div class="doors-list">${UNITS.map((u, i) => {
      const f = [["kreveti", "bed"], ["tv", "tv"], ["wifi", "wifi"], ["kupatilo", "check"], ["klima", "check"], ["parking", "check"]]
        .filter(([k]) => u[k] != null).slice(0, 3)
        .map(([k, ic]) => `<li>${icon(ic)}${k === "kreveti" ? val(u[k]) : u[k] === true ? t("f." + k) : t("f." + k) + ": " + val(u[k])}</li>`).join("");
      return `<article class="door" data-i="${i}"><div class="frame door-img">${pic(u.foto, "100vw", t("alt." + u.foto))}</div><p class="num" aria-hidden="true">${u.broj}</p><h3><span class="sr">${t("door")} ${u.broj}: </span>${u.naziv[L]}</h3><ul class="facts">${f}</ul><div class="acts"><a class="btn" href="kontakt.html?jedinica=${u.broj}">${t("askdate")}</a><a class="tlink" href="smjestaj.html#jedinica-${u.broj}">${t("more")}</a></div></article>`;
    }).join("")}</div>`;
  const mq = matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
  const setMode = () => doors.classList.toggle("is-pin", mq.matches);
  mq.addEventListener("change", setMode); setMode();
  const pics = $$(".pin-frame picture", doors);
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) pics.forEach((p, i) => p.classList.toggle("on", i === +e.target.dataset.i));
  }), { rootMargin: "-50% 0px -50% 0px" });
  $$(".door", doors).forEach(d => io.observe(d));
}

const units = $("#units");
if (units) units.innerHTML = UNITS.map(u => `<article class="unit grid" id="jedinica-${u.broj}"><div class="frame unit-img">${pic(u.foto, "(min-width: 900px) 50vw, 100vw", t("alt." + u.foto))}</div><div class="unit-txt"><p class="num" aria-hidden="true">${u.broj}</p><h2><span class="sr">${t("door")} ${u.broj}: </span>${u.naziv[L]}</h2><dl class="specs">${FACTS.map(k => `<div><dt>${t("f." + k)}</dt><dd>${val(u[k])}</dd></div>`).join("")}</dl><a class="btn" href="kontakt.html?jedinica=${u.broj}">${t("askroom")}</a></div></article>`).join("");

// ——— Statični prevodi ———
$$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
$$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
$$("[data-alt]").forEach(el => { el.alt = t("alt." + el.dataset.alt); });
$$("[data-price]").forEach(el => { el.textContent = PRICE_FROM ? t("price.from").replace("X", PRICE_FROM) : t("price.onreq"); });
$$("[data-maps]").forEach(a => { a.href = MAPS_URL; });
$$("[data-tel]").forEach(a => { a.href = "tel:" + PHONE; });
$$("[data-viber]").forEach(a => { a.href = "viber://chat?number=%2B" + PHONE.slice(1); });
$$("[data-wa]").forEach(a => { a.href = "https://wa.me/" + PHONE.slice(1); });

// ——— Header i meni ———
const hdr = $("#hdr");
const onScroll = () => hdr.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const menu = $("#menu"), burger = $(".burger");
const setMenu = open => {
  menu.hidden = !open; burger.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
  (open ? $(".menu-close") : burger).focus();
};
burger.addEventListener("click", () => setMenu(true));
$(".menu-close").addEventListener("click", () => setMenu(false));
menu.addEventListener("keydown", e => {
  if (e.key === "Escape") setMenu(false);
  if (e.key === "Tab") { // fokus ostaje u meniju
    const f = $$("a,button", menu), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// ——— Galerija + lightbox ———
const gal = $("#gal");
if (gal) {
  gal.innerHTML = GALLERY.map((n, i) => `<button class="frame" type="button" data-i="${i}" aria-label="${t("gal.open")}: ${t("alt." + n)}">${pic(n, "(min-width: 1024px) 33vw, (min-width: 600px) 50vw, 100vw", t("alt." + n))}</button>`).join("");
  const lb = $("#lb"), fig = $(".lb-fig", lb), count = $(".lb-count", lb);
  let cur = 0;
  const show = i => {
    cur = (i + GALLERY.length) % GALLERY.length; const n = GALLERY[cur];
    fig.innerHTML = pic(n, "100vw", t("alt." + n), "", true);
    count.textContent = `${cur + 1} / ${GALLERY.length}`;
  };
  gal.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(+b.dataset.i); lb.showModal(); });
  $(".lb-prev", lb).onclick = () => show(cur - 1);
  $(".lb-next", lb).onclick = () => show(cur + 1);
  $(".lb-close", lb).onclick = () => lb.close();
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
}

// ——— Forma (Web3Forms) ———
const form = $("#upit");
if (form) {
  const F = form.elements, sel = F.jedinica, status = $("#form-status"), demo = WEB3FORMS_KEY === "OVDE_KLJUC";
  sel.innerHTML = `<option value="">${t("form.any")}</option>` + UNITS.map(u => `<option value="${u.broj}">${u.broj} – ${u.naziv[L]}</option>`).join("");
  if (UNITS.some(u => String(u.broj) === qs.get("jedinica"))) sel.value = qs.get("jedinica");
  const today = new Date().toISOString().slice(0, 10);
  F.dolazak.min = today; F.odlazak.min = today;
  if (demo) $("#demo-note").hidden = false;
  const v = n => F[n].value.trim();
  const mark = (n, key) => { $("#e-" + n).textContent = key ? t(key) : ""; F[n].setAttribute("aria-invalid", key ? "true" : "false"); return !key; };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const ok = [
      mark("ime", v("ime") ? "" : "e.req"),
      mark("kontakt", v("kontakt").length >= 5 ? "" : "e.contact"),
      mark("dolazak", v("dolazak") ? "" : "e.req"),
      mark("odlazak", !v("odlazak") ? "e.req" : v("dolazak") && v("odlazak") <= v("dolazak") ? "e.dates" : ""),
      mark("osobe", +v("osobe") >= 1 ? "" : "e.persons"),
    ];
    if (ok.includes(false)) { $('[aria-invalid="true"]', form).focus(); return; }
    if (demo) { status.textContent = t("form.demo"); status.className = "status bad"; return; }
    const btn = $('button[type="submit"]', form); btn.disabled = true;
    status.textContent = t("form.sending"); status.className = "status";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY, subject: `Upit – Stan na dan Bugojno – ${v("dolazak")} – ${v("osobe")}`,
          from_name: "Stan na dan Bugojno", ime: v("ime"), kontakt: v("kontakt"), jedinica: sel.value || "Svejedno",
          dolazak: v("dolazak"), odlazak: v("odlazak"), osobe: v("osobe"), poruka: v("poruka"), jezik: L,
        }),
      });
      const j = await r.json();
      if (j.success !== true) throw new Error(j.message);
      status.textContent = t("form.ok"); status.className = "status ok"; form.reset();
    } catch (err) {
      status.textContent = t("form.fail"); status.className = "status bad";
    } finally { btn.disabled = false; }
  });
}
