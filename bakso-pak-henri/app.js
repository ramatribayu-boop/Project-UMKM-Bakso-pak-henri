var MENU = [
  { id: 1, n: "Mie Ayam", p: 15000, e: "🍜", c: "Mie", bg: "#d9a066" },
  { id: 2, n: "Mie Ayam Bakso", p: 16000, e: "🍲", c: "Mie", bg: "#c98b4f" },
  { id: 3, n: "Mie Bakso", p: 15000, e: "🥣", c: "Bakso", bg: "#b9b3a6" },
  { id: 4, n: "Siomay", p: 10000, e: "🥟", c: "Cemilan", bg: "#8a5a3a" },
  { id: 5, n: "Bakso Urat", p: 18000, e: "🍢", c: "Bakso", bg: "#a8754f" },
  { id: 6, n: "Pangsit Goreng", p: 8000, e: "🥠", c: "Cemilan", bg: "#e0b255" },
  { id: 7, n: "Es Teh Manis", p: 5000, e: "🧋", c: "Minuman", bg: "#c27a3c" },
  { id: 8, n: "Es Jeruk", p: 6000, e: "🍊", c: "Minuman", bg: "#e8a33a" },
];
var IMG = {
  1: "images/mie-ayam.jpg",
  2: "images/mie-ayam-bakso.jpg",
  3: "images/mie-bakso.jpg",
  4: "images/siomay-cuy.jpg",
  5: "images/bakso-urat.jpg",
  6: "images/pangsit.PNG",
  7: "images/minum-es-teh-manis.jpg",
  8: "images/es-segar-jeruk.jpg",
};
var E = function (m) {
  return '<img alt="' + m.n + '" src="' + IMG[m.id] + '">';
};
var NAV = [
  ["dasbor", "▦", "Dasbor"],
  ["beranda", "⌂", "Beranda"],
  [
    "profil",
    '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    "Profil",
  ],
  ["pengaturan", "⚙", "Pengaturan"],
  ["pesanan", "🛍", "Pesanan"],
];
var mode = "ambil",
  addr = "",
  ONGKIR = 5000;
var when = "sekarang",
  bdate = "",
  btime = "";
var cart = {},
  cat = "Semua",
  view = "dasbor";
var orders = [];
var rp = function (n) {
  return "Rp " + n.toLocaleString("id-ID");
};
var M = function (id) {
  return MENU.filter(function (m) {
    return m.id == id;
  })[0];
};
function toast(t) {
  var e = document.getElementById("toast");
  e.textContent = t;
  e.classList.add("show");
  clearTimeout(e._t);
  e._t = setTimeout(function () {
    e.classList.remove("show");
  }, 1800);
}
function renderNav() {
  var cnt = Object.keys(cart).reduce(function (a, k) {
    return a + cart[k];
  }, 0);
  var h = NAV.map(function (n) {
    return (
      '<button class="nav' +
      (view == n[0] ? " on" : "") +
      '" onclick="go(\'' +
      n[0] +
      '\')"><span class="i">' +
      n[1] +
      "</span>" +
      n[2] +
      (n[0] == "pesanan"
        ? '<span class="dot' + (cnt ? " show" : "") + '">' + cnt + "</span>"
        : "") +
      "</button>"
    );
  }).join("");
  document.getElementById("sn").innerHTML = h;
  document.getElementById("bn").innerHTML = NAV.map(function (n) {
    return (
      '<button class="' +
      (view == n[0] ? "on" : "") +
      '" onclick="go(\'' +
      n[0] +
      '\')"><span class="i">' +
      n[1] +
      "</span>" +
      n[2] +
      (n[0] == "pesanan"
        ? '<span class="dot' + (cnt ? " show" : "") + '">' + cnt + "</span>"
        : "") +
      "</button>"
    );
  }).join("");
}
function go(v) {
  view = v;
  document.querySelectorAll(".view").forEach(function (e) {
    e.classList.toggle("on", e.id == "v-" + v);
  });
  renderNav();
  try {
    history.replaceState(null, "", "#" + v);
  } catch (e) {}
  window.scrollTo(0, 0);
}
function renderMenu() {
  var q = document.getElementById("q").value.toLowerCase();
  var cs = ["Semua", "Mie", "Bakso", "Cemilan", "Minuman"];
  document.getElementById("chips").innerHTML = cs
    .map(function (c) {
      return (
        '<button class="chip' +
        (c == cat ? " on" : "") +
        '" onclick="cat=\'' +
        c +
        "';renderMenu()\">" +
        c +
        "</button>"
      );
    })
    .join("");
  var l = MENU.filter(function (m) {
    return (cat == "Semua" || m.c == cat) && m.n.toLowerCase().indexOf(q) > -1;
  });
  document.getElementById("grid").innerHTML = l.length
    ? l
        .map(function (m) {
          return (
            '<div class="item"><div class="pic" style="background:' +
            m.bg +
            '">' +
            E(m) +
            '</div><div class="inf"><div><b>' +
            m.n +
            "</b><span>" +
            rp(m.p) +
            '</span></div><button class="add" aria-label="Tambah ' +
            m.n +
            '" onclick="add(' +
            m.id +
            ')">+</button></div></div>'
          );
        })
        .join("")
    : '<p class="empty">Menu tidak ditemukan.</p>';
}
function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  toast(M(id).n + " ditambahkan");
  renderCart();
  renderNav();
}
function chg(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
  renderNav();
}

function setMode(m) {
  mode = m;
  renderCart();
}
function setWhen(w) {
  when = w;
  renderCart();
}
function pad(n) {
  return ("0" + n).slice(-2);
}
function dstr(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
function todayStr() {
  return dstr(new Date());
}
function maxStr() {
  var d = new Date();
  d.setDate(d.getDate() + 30);
  return dstr(d);
}
function fmtBook(b) {
  var p = b.split(" ");
  return (
    new Date(p[0] + "T00:00").toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }) +
    ", " +
    p[1]
  );
}
function checkBooking() {
  if (!bdate) return "Pilih tanggal booking dulu";
  if (!btime) return "Pilih jam booking dulu";
  if (bdate < todayStr() || bdate > maxStr())
    return "Tanggal booking tidak valid";
  if (btime < "09:00" || btime > "20:30") return "Jam booking 09.00 – 20.30";
  if (bdate == todayStr()) {
    var n = new Date(),
      p = btime.split(":");
    if (+p[0] * 60 + +p[1] < n.getHours() * 60 + n.getMinutes() + 30)
      return "Booking hari ini minimal 30 menit dari sekarang";
  }
  return "";
}
function totalQty() {
  return Object.keys(cart).reduce(function (a, k) {
    return a + cart[k];
  }, 0);
}
function setTotalQty(v) {
  var n = parseInt(v, 10),
    ks = Object.keys(cart),
    cur = totalQty();
  if (!n || n < 1 || !cur) return;
  n = Math.min(Math.max(n, ks.length), 200);
  var f = n / cur,
    left = n;
  ks.forEach(function (k, i) {
    var q =
      i == ks.length - 1
        ? left
        : Math.max(
            1,
            Math.min(left - (ks.length - 1 - i), Math.round(cart[k] * f)),
          );
    cart[k] = q;
    left -= q;
  });
  syncCart();
}
function syncCart() {
  var ks = Object.keys(cart),
    sub = 0;
  var qs = document.querySelectorAll("#cart .q b");
  ks.forEach(function (k, i) {
    sub += M(k).p * cart[k];
    if (qs[i]) qs[i].textContent = cart[k];
  });
  var ss = document.querySelectorAll("#cart .sub span:last-child");
  if (ss[0]) ss[0].textContent = rp(sub);
  var t = document.querySelector("#cart .tot span:last-child");
  if (t) t.textContent = rp(orderTotal());
  renderNav();
}
function renderCart() {
  var ks = Object.keys(cart),
    sub = 0;
  if (!ks.length) {
    document.getElementById("cart").innerHTML =
      '<p class="empty">Keranjang masih kosong. Tambahkan menu dari Dasbor.</p>';
    return;
  }
  var h = ks
    .map(function (k) {
      var m = M(k);
      sub += m.p * cart[k];
      return (
        '<div class="row"><div class="th" style="background:' +
        m.bg +
        '">' +
        E(m) +
        '</div><div class="g"><b>' +
        m.n +
        "</b><span>" +
        rp(m.p) +
        '</span></div><div class="q"><button onclick="chg(' +
        k +
        ',-1)">−</button><b>' +
        cart[k] +
        '</b><button onclick="chg(' +
        k +
        ',1)">+</button></div></div>'
      );
    })
    .join("");
  var fee = mode == "antar" ? ONGKIR : 0;
  var opt =
    '<div class="mode"><button class="' +
    (mode == "ambil" ? "on" : "") +
    '" onclick="setMode(\'ambil\')">🏪 Ambil di tempat</button><button class="' +
    (mode == "antar" ? "on" : "") +
    '" onclick="setMode(\'antar\')">🛵 Diantar</button></div>';
  var ad =
    mode == "antar"
      ? '<textarea class="addr" id="addr" placeholder="Alamat pengantaran..." oninput="addr=this.value"></textarea>'
      : "";
  var wh =
    '<div class="mode"><button class="' +
    (when == "sekarang" ? "on" : "") +
    '" onclick="setWhen(\'sekarang\')">⚡ Sekarang</button><button class="' +
    (when == "booking" ? "on" : "") +
    '" onclick="setWhen(\'booking\')">📅 Booking</button></div>';
  var bk =
    when == "booking"
      ? '<div class="book"><label>Tanggal<input type="date" id="bdate" min="' +
        todayStr() +
        '" max="' +
        maxStr() +
        '" onchange="bdate=this.value"></label><label>Jam<input type="time" id="btime" min="09:00" max="20:30" onchange="btime=this.value"></label><label class="full">Jumlah total pesanan (porsi)<input type="number" id="bqty" min="1" max="200" inputmode="numeric" oninput="setTotalQty(this.value)" onchange="this.value=totalQty()"></label></div>'
      : "";
  var rows =
    '<div class="sub"><span>Subtotal</span><span>' +
    rp(sub) +
    "</span></div>" +
    (fee
      ? '<div class="sub"><span>Ongkir</span><span>' + rp(fee) + "</span></div>"
      : "");
  document.getElementById("cart").innerHTML =
    h +
    opt +
    ad +
    wh +
    bk +
    rows +
    '<div class="tot"><span>Total</span><span>' +
    rp(sub + fee) +
    '</span></div><button class="btn" onclick="checkout()">Pesan Sekarang</button>';
  if (mode == "antar") document.getElementById("addr").value = addr;
  if (when == "booking") {
    document.getElementById("bdate").value = bdate;
    document.getElementById("btime").value = btime;
    document.getElementById("bqty").value = totalQty();
  }
}

var pay = "tunai";
var SV =
  'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
var PAY = {
  tunai: [
    '<svg class="ic" viewBox="0 0 24 24" ' +
      SV +
      '><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/></svg>',
    "Tunai",
    "Bayar saat pesanan diambil / diterima",
  ],
  qris: [
    '<svg class="ic" viewBox="0 0 24 24" ' +
      SV +
      '><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M21 17v4"/></svg>',
    "QRIS",
    "Scan kode QR untuk membayar",
  ],
  transfer: [
    '<svg class="ic" viewBox="0 0 24 24" ' +
      SV +
      '><path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-7 10 7"/></svg>',
    "Transfer Bank",
    "BCA 1234567890 a.n. Henri",
  ],
};
function orderTotal() {
  var ks = Object.keys(cart);
  return (
    ks.reduce(function (a, k) {
      return a + M(k).p * cart[k];
    }, 0) + (mode == "antar" ? ONGKIR : 0)
  );
}
function checkout() {
  var ks = Object.keys(cart);
  if (!ks.length) return;
  if (mode == "antar" && !addr.trim()) {
    toast("Isi alamat pengantaran dulu");
    return;
  }
  if (when == "booking") {
    var bq = document.getElementById("bqty");
    if (bq && (!bq.value || +bq.value < 1)) {
      toast("Isi jumlah pesanan dulu");
      return;
    }
    var e = checkBooking();
    if (e) {
      toast(e);
      return;
    }
  }
  openPay();
}
function openPay() {
  var o = document.getElementById("paymodal");
  if (!o) {
    o = document.createElement("div");
    o.id = "paymodal";
    o.className = "modal";
    document.body.appendChild(o);
  }
  var h =
    '<div class="sheet"><h2 style="margin:0 0 4px">Metode Pembayaran</h2><p style="color:var(--mut);font-size:14px">Total: <b style="color:var(--tx)">' +
    rp(orderTotal()) +
    '</b></p><input class="addr" id="cname" placeholder="Nama pemesan" maxlength="60" style="min-height:0;margin:10px 0 0" oninput="custName=this.value" value="' +
    String(custName).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;") +
    '"><div class="pays">';
  Object.keys(PAY).forEach(function (k) {
    h +=
      '<button class="pay' +
      (pay == k ? " on" : "") +
      '" onclick="pay=\'' +
      k +
      '\';openPay()"><span class="i">' +
      PAY[k][0] +
      "</span><div><b>" +
      PAY[k][1] +
      "</b><span>" +
      PAY[k][2] +
      "</span></div></button>";
  });
  h +=
    "</div>" +
    (pay == "qris"
      ? '<div class="qr"><img src="images/qris.png" alt="QRIS Bakso Pak Henri"></div>'
      : "") +
    '<button class="btn" onclick="confirmOrder()">Konfirmasi Pesanan</button><button class="btn ghost" onclick="closePay()">Batal</button></div>';
  o.innerHTML = h;
  o.classList.add("show");
}
function closePay() {
  var o = document.getElementById("paymodal");
  if (o) o.classList.remove("show");
}
function confirmOrder() {
  var ks = Object.keys(cart);
  if (!ks.length) return;
  var bk = when == "booking";
  if (!custName.trim()) {
    toast("Isi nama pemesan dulu");
    return;
  }
  try {
    localStorage.setItem("bph_name", custName.trim());
  } catch (e) {}
  var btn = document.querySelector("#paymodal .btn:not(.ghost)");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Memproses...";
  }
  var body = {
    token: TOKEN,
    name: custName.trim(),
    mode: mode,
    address: addr,
    pay: pay,
    book: bk ? bdate + " " + btime : "",
    items: ks.map(function (k) {
      return { id: +k, qty: cart[k] };
    }),
  };
  fetch(API + "create_order.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
    .then(function (r) {
      return r.json();
    })
    .then(function (res) {
      if (!res.ok) throw new Error(res.error || "Gagal");
      var id = res.id;
      cart = {};
      addr = "";
      when = "sekarang";
      bdate = "";
      btime = "";
      closePay();
      if (body.book)
        addNotif("📅", "Booking berhasil dibuat", "Pesanan #" + id + " dijadwalkan pada " + fmtBook(body.book) + ".");
      else
        addNotif("✅", "Pesanan berhasil dibuat", "Pesanan #" + id + " sudah kami terima.");
      toast(bk ? "Booking berhasil dibuat" : "Pesanan berhasil dibuat. Terimakasih telah memesan ya");
      renderAll();
      loadOrders(true);
    })
    .catch(function (e) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Konfirmasi Pesanan";
      }
      toast("Gagal mengirim pesanan: " + e.message);
    });
}

var notifs = [];
var NSTEP = 8000;
function addNotif(ic, t, m) {
  var d = new Date();
  notifs.unshift({
    ic: ic,
    t: t,
    m: m,
    time: d.toLocaleTimeString("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
    }),
    read: false,
  });
  if (notifs.length > 30) notifs.pop();
  renderNotif();
}
function renderNotif() {
  var box = document.getElementById("notif"),
    dot = document.getElementById("bdot");
  if (!box) return;
  var unread = notifs.filter(function (n) {
    return !n.read;
  }).length;
  if (dot) {
    dot.textContent = unread;
    dot.classList.toggle("show", unread > 0);
  }
  var h =
    '<div class="nh"><b>Notifikasi</b>' +
    (notifs.length
      ? '<button onclick="clearNotif()">Hapus semua</button>'
      : "") +
    "</div>";
  h += notifs.length
    ? notifs
        .map(function (n) {
          return (
            '<div class="ni' +
            (n.read ? "" : " new") +
            '"><span class="i">' +
            n.ic +
            "</span><div><b>" +
            n.t +
            "</b><span>" +
            n.m +
            "</span><small>" +
            n.time +
            "</small></div></div>"
          );
        })
        .join("")
    : '<p class="empty">Belum ada notifikasi.</p>';
  box.innerHTML = h;
}
function toggleNotif() {
  var box = document.getElementById("notif");
  if (!box) return;
  var open = !box.classList.contains("show");
  box.classList.toggle("show", open);
  if (open) {
    renderNotif();
    notifs.forEach(function (n) {
      n.read = true;
    });
    var dot = document.getElementById("bdot");
    if (dot) dot.classList.remove("show");
  }
}
function clearNotif() {
  notifs = [];
  renderNotif();
}
document.addEventListener("click", function (e) {
  var w = document.querySelector(".bellwrap"),
    box = document.getElementById("notif");
  if (!w || !box) return;
  var p = e.composedPath ? e.composedPath() : [];
  if (p.indexOf(w) > -1) return;
  box.classList.remove("show");
});
function setStatus(id, st) {
  orders.forEach(function (o) {
    if (o.id == id) o.st = st;
  });
  renderOrders();
}
function notifyOrder(id, md, book) {
  if (book) {
    addNotif(
      "📅",
      "Booking berhasil dibuat",
      "Pesanan #" + id + " dijadwalkan pada " + fmtBook(book) + ".",
    );
    return;
  }
  addNotif(
    "✅",
    "Pesanan berhasil dibuat",
    "Pesanan #" + id + " sudah kami terima.",
  );
  setTimeout(function () {
    addNotif(
      "🍳",
      "Pesanan sedang diproses",
      "Pesanan #" + id + " sedang disiapkan.",
    );
  }, NSTEP);
  if (md == "antar") {
    setTimeout(function () {
      setStatus(id, "Dikirim");
      addNotif(
        "🛵",
        "Pesanan sedang diantarkan",
        "Pesanan #" + id + " sedang menuju alamat Anda.",
      );
    }, NSTEP * 2);
    setTimeout(function () {
      setStatus(id, "Selesai");
      addNotif(
        "🎉",
        "Pesanan selesai",
        "Pesanan #" + id + " sudah sampai. Selamat menikmati!",
      );
    }, NSTEP * 3);
  } else {
    setTimeout(function () {
      setStatus(id, "Selesai");
      addNotif(
        "🎉",
        "Pesanan selesai",
        "Pesanan #" + id + " sudah siap diambil. Selamat menikmati!",
      );
    }, NSTEP * 2);
  }
}

function sum(o) {
  return o.items
    .map(function (i) {
      return M(i[0]).n + " ×" + i[1];
    })
    .join(", ");
}
function renderOrders() {
  document.getElementById("hist").innerHTML = orders
    .map(function (o) {
      return (
        '<div class="row"><div class="th" style="background:' +
        M(o.items[0][0]).bg +
        '">' +
        E(M(o.items[0][0])) +
        '</div><div class="g"><b>#' +
        o.id +
        " · " +
        rp(o.total) +
        "</b><span>" +
        sum(o) +
        " · " +
        (o.mode == "antar" ? "Diantar" : "Ambil di tempat") +
        (o.pay ? " · " + PAY[o.pay][1] : "") +
        (o.book ? " · 📅 " + fmtBook(o.book) : "") +
        " · " +
        o.t +
        '</span></div><span class="tag ' +
        o.st +
        '">' +
        o.st +
        "</span></div>"
      );
    })
    .join("");
  var r = orders
    .slice(0, 4)
    .map(function (o) {
      var m = M(o.items[0][0]);
      return (
        '<div class="rc"><div class="th" style="background:' +
        m.bg +
        '">' +
        E(m) +
        "</div><div><b>" +
        m.n +
        "</b><span>" +
        o.items.reduce(function (a, i) {
          return a + i[1];
        }, 0) +
        " Porsi</span></div></div>"
      );
    })
    .join("");
  document.getElementById("rec").innerHTML = r;
  document.getElementById("rec2").innerHTML = r;
  document.getElementById("s1").textContent = orders.length;
  document.getElementById("s2").textContent = rp(
    orders.reduce(function (a, o) {
      return a + o.total;
    }, 0),
  );
  document.getElementById("s3").textContent = MENU.length;
}
function toggleTheme() {
  var r = document.documentElement,
    l = r.getAttribute("data-theme") != "light";
  r.setAttribute("data-theme", l ? "light" : "dark");
  document.getElementById("swT").classList.toggle("on", l);
}
function renderAll() {
  renderNav();
  renderMenu();
  renderCart();
  renderOrders();
  renderNotif();
}
renderAll();
var h = (location.hash || "").slice(1);
if (["dasbor", "beranda", "pesanan", "profil", "pengaturan"].indexOf(h) > -1)
  go(h);

var JAM = { buka: 9, tutup: 21 };
function updateStatus() {
  var p = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  var h =
    +p.filter(function (x) {
      return x.type == "hour";
    })[0].value % 24;
  var m = +p.filter(function (x) {
    return x.type == "minute";
  })[0].value;
  var now = h * 60 + m,
    open = now >= JAM.buka * 60 && now < JAM.tutup * 60;
  document.querySelectorAll(".status").forEach(function (e) {
    e.className =
      e.className.replace(/ ?(buka|tutup)/g, "") + (open ? " buka" : " tutup");
    e.textContent = open ? "Buka · tutup 21.00" : "Tutup · buka 09.00";
  });
}
updateStatus();
setInterval(updateStatus, 60000);

(function () {
  var r = document.documentElement,
    f = 0,
    x = 0,
    y = 0;
  window.addEventListener(
    "pointermove",
    function (e) {
      x = e.clientX;
      y = e.clientY;
      if (!f)
        f = requestAnimationFrame(function () {
          r.style.setProperty("--mx", x + "px");
          r.style.setProperty("--my", y + "px");
          f = 0;
        });
    },
    { passive: true },
  );
})();

/* ===== DATABASE (XAMPP / MySQL lewat PHP) ===== */
var API = "api/";
var TOKEN = (function () {
  var t = null;
  try {
    t = localStorage.getItem("bph_token");
  } catch (e) {}
  if (!t) {
    t = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    try {
      localStorage.setItem("bph_token", t);
    } catch (e) {}
  }
  return t;
})();
var custName = "";
try {
  custName = localStorage.getItem("bph_name") || "";
} catch (e) {}
function dispStatus(o) {
  var s = o.status;
  if (s === "Baru") return o.book_at ? "Terjadwal" : "Menunggu";
  if (s === "Siap") return o.mode === "antar" ? "Dikirim" : "Siap";
  return s;
}
function notifFor(o) {
  if (o.raw === "Diproses") return ["🍳", "Pesanan sedang diproses", "sedang disiapkan."];
  if (o.raw === "Siap")
    return o.mode === "antar"
      ? ["🛵", "Pesanan sedang diantarkan", "sedang menuju alamat Anda."]
      : ["🛎️", "Pesanan siap diambil", "sudah siap diambil."];
  if (o.raw === "Selesai") return ["🎉", "Pesanan selesai", "sudah selesai. Selamat menikmati!"];
  if (o.raw === "Dibatalkan") return ["❌", "Pesanan dibatalkan", "dibatalkan oleh penjual."];
  return null;
}
function mapOrder(o) {
  return {
    id: +o.id,
    items: o.items.map(function (i) {
      return [+i.menu_id, +i.qty];
    }),
    total: +o.total,
    st: dispStatus(o),
    raw: o.status,
    t: String(o.created_at).slice(11, 16),
    mode: o.mode,
    addr: o.address || "",
    pay: o.pay,
    book: o.book_at ? String(o.book_at).slice(0, 16) : "",
  };
}
function loadOrders(first) {
  fetch(API + "my_orders.php?token=" + encodeURIComponent(TOKEN))
    .then(function (r) {
      return r.json();
    })
    .then(function (list) {
      if (!Array.isArray(list)) return;
      var old = {};
      orders.forEach(function (o) {
        old[o.id] = o.raw;
      });
      var next = list.map(mapOrder);
      if (!first)
        next.forEach(function (o) {
          var m = old[o.id] && old[o.id] != o.raw ? notifFor(o) : null;
          if (m) addNotif(m[0], m[1], "Pesanan #" + o.id + " " + m[2]);
        });
      orders = next;
      renderOrders();
    })
    .catch(function () {});
}
loadOrders(true);
setInterval(function () {
  loadOrders(false);
}, 4000);
