(() => {
const m = mapel("mtk", { nama: "Matematika", ikon: "🔢", warna: "#ea580c" });
const NAMA = ["nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas"];
function sebut(n) {
  if (n < 12) return NAMA[n];
  if (n < 20) return NAMA[n - 10] + " belas";
  const p = Math.floor(n / 10), s = n % 10;
  return NAMA[p] + " puluh" + (s ? " " + NAMA[s] : "");
}
const uniq = (benar, cands) => cands.filter((v, i, a) => v !== benar && a.indexOf(v) === i).slice(0, 3);

/* ---------- gambar bangun datar ---------- */
const W = 'stroke="#7c2d12" stroke-width="3"';
const BANGUN = {
  segitiga: `<svg class="gbr" width="120" height="110" viewBox="0 0 120 110" role="img" aria-label="segitiga"><polygon points="60,8 112,100 8,100" fill="#fed7aa" ${W}/></svg>`,
  persegi: `<svg class="gbr" width="110" height="110" viewBox="0 0 110 110" role="img" aria-label="persegi"><rect x="8" y="8" width="94" height="94" fill="#bbf7d0" ${W}/></svg>`,
  "persegi panjang": `<svg class="gbr" width="170" height="100" viewBox="0 0 170 100" role="img" aria-label="persegi panjang"><rect x="8" y="14" width="154" height="72" fill="#bfdbfe" ${W}/></svg>`,
  lingkaran: `<svg class="gbr" width="110" height="110" viewBox="0 0 110 110" role="img" aria-label="lingkaran"><circle cx="55" cy="55" r="47" fill="#fde68a" ${W}/></svg>`,
};
const NB = Object.keys(BANGUN);
const CIRI = {
  segitiga: "3 sisi dan 3 sudut",
  persegi: "4 sisi sama panjang dan 4 sudut siku-siku",
  "persegi panjang": "4 sisi, sisi yang berhadapan sama panjang, 4 sudut siku-siku",
  lingkaran: "tidak memiliki sudut, sisinya melengkung",
};

/* ================= RANGKUMAN ================= */
m.bab("bilangan", "Bilangan Cacah sampai 50", `
<h3>Membaca dan menulis bilangan</h3>
<table><tr><th>Lambang</th><th>Dibaca</th></tr>
<tr><td>12</td><td>dua belas</td></tr><tr><td>20</td><td>dua puluh</td></tr><tr><td>27</td><td>dua puluh tujuh</td></tr>
<tr><td>35</td><td>tiga puluh lima</td></tr><tr><td>41</td><td>empat puluh satu</td></tr><tr><td>50</td><td>lima puluh</td></tr></table>
<h3>Nilai tempat</h3>
<p>Bilangan <b>34</b> = <b>3 puluhan</b> dan <b>4 satuan</b> = 30 + 4.</p>
<div class="ingat">Angka di <b>kiri</b> = <b>puluhan</b>. Angka di <b>kanan</b> = <b>satuan</b>.<br>Pada 47: angka 4 nilainya <b>40</b>, angka 7 nilainya <b>7</b>.</div>
<h3>Membandingkan bilangan</h3>
<ul><li><b>&gt;</b> artinya <b>lebih dari</b>. Contoh: 35 &gt; 28</li>
<li><b>&lt;</b> artinya <b>kurang dari</b>. Contoh: 19 &lt; 42</li>
<li><b>=</b> artinya <b>sama dengan</b>. Contoh: 25 = 25</li></ul>
<p>Cara membandingkan: lihat <b>puluhan</b> dulu. Kalau puluhannya sama, lihat <b>satuannya</b>.</p>
<h3>Mengurutkan</h3>
<p>Dari terkecil: 12, 25, 31, 48. Dari terbesar: 48, 31, 25, 12.</p>`);

m.bab("hitung", "Penjumlahan dan Pengurangan sampai 20", `
<h3>Penjumlahan (+)</h3>
<p>Menjumlahkan artinya <b>menggabungkan</b>. Contoh: 8 + 7 = <b>15</b>.</p>
<pre style="font-size:1.4rem;line-height:1.3">   12
    5  +
  ----
   17</pre>
<h3>Pengurangan (−)</h3>
<p>Mengurangi artinya <b>mengambil</b>. Contoh: 16 − 9 = <b>7</b>.</p>
<pre style="font-size:1.4rem;line-height:1.3">   18
    6  −
  ----
   12</pre>
<div class="ingat">Susun pendek: tulis angka <b>satuan di bawah satuan</b>, <b>puluhan di bawah puluhan</b>, lalu hitung dari kanan (satuan).</div>
<h3>Soal cerita</h3>
<p>Kata <b>diberi, ditambah, membeli lagi, jumlah semuanya</b> → penjumlahan (+).</p>
<p>Kata <b>dimakan, diberikan, hilang, pecah, sisa</b> → pengurangan (−).</p>
<p>Contoh: Gadiza punya 9 permen, diberi kakak 6 permen. Jumlahnya 9 + 6 = <b>15 permen</b>.</p>`);

m.bab("bangun", "Bangun Datar", `
<div class="gbr-row">${NB.map(n => `<figure>${BANGUN[n]}<figcaption>${n}</figcaption></figure>`).join("")}</div>
<table><tr><th>Bangun</th><th>Ciri-ciri</th><th>Benda di sekitar</th></tr>
<tr><td><b>Segitiga</b></td><td>3 sisi, 3 sudut</td><td>potongan semangka, rambu peringatan, atap rumah</td></tr>
<tr><td><b>Persegi</b></td><td>4 sisi <b>sama panjang</b>, 4 sudut siku-siku</td><td>papan catur, ubin lantai, sapu tangan</td></tr>
<tr><td><b>Persegi panjang</b></td><td>4 sisi, sisi yang <b>berhadapan sama panjang</b>, 4 sudut</td><td>pintu, buku, papan tulis, meja</td></tr>
<tr><td><b>Lingkaran</b></td><td><b>tidak punya sudut</b>, sisinya melengkung</td><td>jam dinding, roda, uang logam, piring</td></tr></table>`);

m.bab("pola", "Macam-Macam Pola", `
<p><b>Pola</b> adalah susunan yang <b>berulang</b> dengan aturan tertentu.</p>
<h3>Pola gambar dan warna</h3>
<p class="emoji-besar">🔺🟦🔺🟦🔺🟦</p>
<p class="emoji-besar">🔴🔴🟡🔴🔴🟡</p>
<h3>Pola gerak</h3><p>tepuk 👏 – hentak 🦶 – tepuk 👏 – hentak 🦶 – …</p>
<h3>Pola suara</h3><p>dug – tak – dug – tak – …</p>
<h3>Pola bilangan</h3><p>2, 4, 6, 8, <b>10</b> (loncat 2) · 5, 10, 15, 20, <b>25</b> (loncat 5)</p>
<div class="ingat">Cara mencari lanjutan pola: temukan <b>bagian yang berulang</b>, lalu lanjutkan urutannya.</div>`);

/* ================= PILIHAN GANDA ================= */
// A1: lambang dari nama bilangan
[23, 37, 45, 19, 50, 31].forEach(n => m.pg("A1","bilangan",`Lambang bilangan dari <b>${sebut(n)}</b> adalah ….`,[String(n), ...uniq(String(n), [String(n % 10 * 10 + Math.floor(n / 10)), String(n + 10 > 50 ? n - 10 : n + 10), String(n + 1), String(n - 1)])],`${sebut(n)} = ${n}.`));
// A2: nama dari lambang
[28, 42, 16, 34, 49, 11].forEach(n => m.pg("A2","bilangan",`Bilangan <b>${n}</b> dibaca ….`,[sebut(n), ...uniq(sebut(n), [sebut(n % 10 * 10 + Math.floor(n / 10) || 1), sebut(n + 1), sebut(n - 1 > 0 ? n - 1 : n + 2), sebut(n + 10 <= 50 ? n + 10 : n - 10)])],`${n} dibaca ${sebut(n)}.`));
// A3: nilai tempat puluhan
[36, 47, 25, 41, 18].forEach(n => { const p = Math.floor(n / 10), s = n % 10;
  m.pg("A3","bilangan",`Pada bilangan <b>${n}</b>, angka <b>${p}</b> menempati tempat ….`,["puluhan","satuan","ratusan","ribuan"],`${p} di kiri = puluhan.`);
  m.pg("A3","bilangan",`Bilangan <b>${n}</b> terdiri atas ….`,[`${p} puluhan ${s} satuan`, `${s} puluhan ${p} satuan`, `${p} satuan ${s} puluhan`, `${p + 1} puluhan ${s} satuan`],`${n} = ${p} puluhan ${s} satuan.`); });
// A4: nilai angka
[[39,3,30],[52 - 10,4,40],[27,7,7],[15,1,10],[44,4,40]].forEach(([n, d, v], i) => { const posisi = i === 4 ? "pertama (kiri)" : null;
  m.pg("A4","bilangan",`Nilai angka <b>${d}</b> ${posisi ? "yang " + posisi + " " : ""}pada bilangan <b>${n}</b> adalah ….`,[String(v), ...uniq(String(v), [String(d), String(d * 10), String(d + 10), String(n), String(d * 100)])],`Nilainya ${v}.`); });
// A5: tanda perbandingan
[[35,28],[19,42],[25,25],[41,14],[30,33],[47,47]].forEach(([a, b]) => { const t = a > b ? ">" : a < b ? "<" : "=";
  m.pgf("A5","bilangan",`${a} … ${b}<br>Tanda yang tepat adalah ….`,["&gt;","&lt;","="],[">","<","="].indexOf(t),`${a} ${t} ${b}.`); });
// A17: urutan terkecil
[[31,12,48,25],[40,17,29,8],[23,32,13,30],[45,15,35,5]].forEach(xs => { const naik = xs.slice().sort((a, b) => a - b), turun = naik.slice().reverse();
  m.pg("A17","bilangan",`Urutan bilangan ${xs.join(", ")} dari yang <b>terkecil</b> adalah ….`,[naik.join(", "), turun.join(", "), xs.join(", "), [naik[0], naik[2], naik[1], naik[3]].join(", ")],"Mulai dari yang paling kecil."); });
// A18: terbesar / terkecil
[[27,45,38,19],[33,30,39,36],[14,41,40,44]].forEach(xs => { const mx = Math.max(...xs), mn = Math.min(...xs);
  m.pg("A18","bilangan",`Bilangan yang <b>paling besar</b> adalah ….`,[String(mx), ...xs.filter(x => x !== mx).map(String)],`Terbesar ${mx}.`);
  m.pg("A18","bilangan",`Bilangan yang <b>paling kecil</b> adalah ….`,[String(mn), ...xs.filter(x => x !== mn).map(String)],`Terkecil ${mn}.`); });
m.pg("A18","bilangan","Bilangan sesudah 39 adalah ….",["40","38","30","49"],"39 + 1 = 40.");
m.pg("A18","bilangan","Bilangan di antara 27 dan 29 adalah ….",["28","26","30","20"],"27, 28, 29.");
// A6-A9, A16, A20: penjumlahan & pengurangan
const tambah = [[8,7],[9,6],[12,5],[6,6],[11,8],[7,9],[13,4],[5,8]];
const kurang = [[16,9],[18,6],[15,7],[20,8],[14,5],[17,9],[19,11],[13,6]];
const sal = r => [r + 1, r - 1, r + 2, r + 10, r - 2].filter(x => x >= 0).map(String);
tambah.slice(0, 4).forEach(([a, b]) => m.pg("A6","hitung",`${a} + ${b} = ….`,[String(a + b), ...sal(a + b)],`${a} + ${b} = ${a + b}.`));
kurang.slice(0, 4).forEach(([a, b]) => m.pg("A7","hitung",`${a} − ${b} = ….`,[String(a - b), ...sal(a - b)],`${a} − ${b} = ${a - b}.`));
tambah.slice(4).forEach(([a, b]) => m.pg("A8","hitung",`Hasil penjumlahan susun pendek berikut adalah ….<pre style="font-size:1.4rem;line-height:1.3">   ${String(a).padStart(2)}\n   ${String(b).padStart(2)}  +\n  ----</pre>`,[String(a + b), ...sal(a + b)],`${a} + ${b} = ${a + b}.`));
kurang.slice(4).forEach(([a, b]) => m.pg("A9","hitung",`Hasil pengurangan susun pendek berikut adalah ….<pre style="font-size:1.4rem;line-height:1.3">   ${String(a).padStart(2)}\n   ${String(b).padStart(2)}  −\n  ----</pre>`,[String(a - b), ...sal(a - b)],`${a} − ${b} = ${a - b}.`));
m.pg("A16","hitung","Gadiza mempunyai 9 permen. Kakak memberi 6 permen lagi. Jumlah permen Gadiza sekarang adalah ….",["15","3","14","16"],"9 + 6 = 15.");
m.pg("A16","hitung","Di kandang ada 8 ayam. Datang lagi 7 ayam. Jumlah ayam sekarang ada ….",["15","1","14","16"],"8 + 7 = 15.");
m.pg("A16","hitung","Ibu membeli 12 telur, lalu membeli lagi 6 telur. Semua telur ibu ada ….",["18","6","17","19"],"12 + 6 = 18.");
m.pg("A20","hitung","Rina punya 15 balon. Sebanyak 6 balon meletus. Sisa balon Rina adalah ….",["9","21","8","10"],"15 − 6 = 9.");
m.pg("A20","hitung","Ada 18 kue di piring. Adik memakan 5 kue. Sisa kue sekarang ….",["13","23","12","14"],"18 − 5 = 13.");
m.pg("A20","hitung","Ayah memetik 20 jeruk. Sebanyak 8 jeruk diberikan kepada tetangga. Sisa jeruk ayah ….",["12","28","11","13"],"20 − 8 = 12.");
// A10, A11, A19: bangun datar
NB.forEach((n, i) => m.pg("A10","bangun",`Perhatikan gambar berikut!${BANGUN[n]}Nama bangun datar di atas adalah ….`,[n, ...NB.filter(x => x !== n)],`Itu ${n}.`));
NB.forEach(n => m.pg("A11","bangun",`Bangun datar yang memiliki ciri <b>${CIRI[n]}</b> adalah ….`,[n, ...NB.filter(x => x !== n)],`${CIRI[n]} → ${n}.`));
m.pg("A19","bangun","Benda yang berbentuk lingkaran adalah ….",["jam dinding","pintu","buku","papan catur"],"Jam dinding bulat.");
m.pg("A19","bangun","Benda yang berbentuk persegi panjang adalah ….",["pintu","roda","uang logam","potongan semangka"],"Pintu = persegi panjang.");
m.pg("A19","bangun","Benda yang berbentuk segitiga adalah ….",["rambu peringatan","roda sepeda","jam dinding","pintu"],"Rambu peringatan.");
m.pg("A19","bangun","Segitiga memiliki … sisi.",["3","4","2","5"],"Segitiga 3 sisi.");
m.pg("A19","bangun","Bangun datar yang tidak memiliki sudut adalah ….",["lingkaran","segitiga","persegi","persegi panjang"],"Lingkaran.");
// A12-A15: pola
const POLA = [
  ["A12", "🔺🟦🔺🟦🔺", "🟦", ["🔺","🟢","⭐"]],
  ["A12", "⭐🌙⭐🌙⭐🌙", "⭐", ["🌙","☀️","🔺"]],
  ["A12", "🔺🔺🟦🔺🔺🟦🔺🔺", "🟦", ["🔺","⭐","🟢"]],
  ["A13", "🔴🟡🔴🟡🔴", "🟡", ["🔴","🟢","🔵"]],
  ["A13", "🔴🔴🔵🔴🔴🔵🔴", "🔴", ["🔵","🟡","🟢"]],
  ["A13", "🟢🟡🔵🟢🟡🔵🟢", "🟡", ["🟢","🔵","🔴"]],
];
POLA.forEach(([k, p, b, s]) => m.pg(k, "pola", `Lanjutan pola berikut adalah ….<div class="emoji-besar">${p} …</div>`, [`<span class="emoji-besar">${b}</span>`, ...s.map(x => `<span class="emoji-besar">${x}</span>`)], `Bagian yang berulang dilanjutkan: ${b}.`));
m.pg("A14","pola","Pola gerak: tepuk – hentak – tepuk – hentak – tepuk – …. Gerakan selanjutnya adalah ….",["hentak","tepuk","lompat","duduk"],"Tepuk, hentak berulang.");
m.pg("A14","pola","Pola gerak: angkat tangan – jongkok – angkat tangan – jongkok – …. Gerakan selanjutnya adalah ….",["angkat tangan","jongkok","tidur","berlari"],"Berulang: angkat tangan, jongkok.");
m.pg("A14","pola","Pola suara: dug – tak – dug – tak – dug – …. Bunyi selanjutnya adalah ….",["tak","dug","dor","cit"],"Dug, tak berulang.");
m.pg("A14","pola","Pola suara: kring – kring – tut – kring – kring – …. Bunyi selanjutnya adalah ….",["tut","kring","dug","tak"],"Kring, kring, tut berulang.");
m.pg("A15","pola","2, 4, 6, 8, …. Bilangan selanjutnya adalah ….",["10","9","12","11"],"Loncat 2.");
m.pg("A15","pola","5, 10, 15, 20, …. Bilangan selanjutnya adalah ….",["25","21","30","22"],"Loncat 5.");
m.pg("A15","pola","10, 20, 30, …. Bilangan selanjutnya adalah ….",["40","31","35","50"],"Loncat 10.");
m.pg("A15","pola","1, 3, 5, 7, …. Bilangan selanjutnya adalah ….",["9","8","10","11"],"Loncat 2 (ganjil).");

/* ================= ISIAN ================= */
[21, 46, 33].forEach(n => m.is("B1","bilangan",`Lambang bilangan dari <b>${sebut(n)}</b> adalah ….`,[String(n)],`${sebut(n)} = ${n}.`));
[38, 27, 44].forEach(n => m.is("B2","bilangan",`Bilangan <b>${n}</b> dibaca ….`,[sebut(n)],`${n} = ${sebut(n)}.`));
[[29,2],[43,4],[35,3]].forEach(([n, p]) => m.is("B2","bilangan",`Bilangan ${n} terdiri atas … puluhan dan ${n % 10} satuan.`,[String(p)],`${n} = ${p} puluhan ${n % 10} satuan.`));
[[42,34],[18,27],[30,30],[49,40]].forEach(([a, b]) => { const t = a > b ? ">" : a < b ? "<" : "="; const kata = { ">": "lebih dari", "<": "kurang dari", "=": "sama dengan" }[t];
  m.is("B3","bilangan",`${a} … ${b}<br>Isi dengan tanda &gt;, &lt;, atau =`,[t, kata],`${a} ${t} ${b} (${kata}).`); });
[[9,8],[7,6],[11,5]].forEach(([a, b]) => m.is("B4","hitung",`${a} + ${b} = ….`,[String(a + b)],`${a + b}.`));
[[17,8],[14,6],[19,7]].forEach(([a, b]) => m.is("B5","hitung",`${a} − ${b} = ….`,[String(a - b)],`${a - b}.`));
[[13,5],[16,3],[11,7]].forEach(([a, b]) => m.is("B6","hitung",`Hasil susun pendek:<pre style="font-size:1.4rem;line-height:1.3">   ${a}\n    ${b}  +\n  ----</pre>`,[String(a + b)],`${a + b}.`));
m.is("B7","bangun","Bangun datar yang memiliki 3 sisi disebut ….",["segitiga"],"Segitiga.");
m.is("B7","bangun","Bangun datar yang memiliki 4 sisi sama panjang disebut ….",["persegi"],"Persegi.");
m.is("B7","bangun","Jam dinding berbentuk ….",["lingkaran","bulat"],"Lingkaran.");
m.is("B8","pola","3, 6, 9, 12, …. Bilangan selanjutnya adalah ….",["15"],"Loncat 3.");
m.is("B8","pola","2, 4, 6, 8, 10, …. Bilangan selanjutnya adalah ….",["12"],"Loncat 2.");
m.is("B8","pola","10, 20, 30, 40, …. Bilangan selanjutnya adalah ….",["50"],"Loncat 10.");
m.is("B9","pola","Merah – kuning – merah – kuning – merah – …. Warna selanjutnya adalah ….",["kuning"],"Merah, kuning berulang.");
m.is("B9","pola","Tepuk – hentak – tepuk – hentak – …. Gerakan selanjutnya adalah ….",["tepuk"],"Tepuk.");
m.is("B9","pola","Dug – tak – dug – tak – dug – …. Bunyi selanjutnya adalah ….",["tak"],"Tak.");
m.is("B10","hitung","Sinta punya 8 pensil. Ibu membelikan 5 pensil lagi. Jumlah pensil Sinta ada ….",["13"],"8 + 5 = 13.");
m.is("B10","hitung","Ada 16 burung di pohon. Sebanyak 7 burung terbang. Sisa burung di pohon ada ….",["9"],"16 − 7 = 9.");
m.is("B10","hitung","Kakak membawa 11 kelereng, lalu menang 6 kelereng. Kelereng kakak sekarang ada ….",["17"],"11 + 6 = 17.");
})();
