(() => {
const m = mapel("arab", { nama: "Bahasa Arab", ikon: "🌙", warna: "#9333ea" });
const ar = t => `<span class="ar">${t}</span>`;
const arb = t => `<span class="ar ar-blok">${t}</span>`;
const huruf = hs => `<span class="ar" style="letter-spacing:.6em">${hs.join(" ")}</span>`;

const BUAH = [
  { a: "تُفَّاحٌ", l: "tuffaahun", i: "apel", e: "🍎", h: ["ت","ف","ا","ح"], p: "تفاح" },
  { a: "مَوْزٌ", l: "mauzun", i: "pisang", e: "🍌", h: ["م","و","ز"], p: "موز" },
  { a: "بِطِّيخٌ", l: "biththiikhun", i: "semangka", e: "🍉", h: ["ب","ط","ي","خ"], p: "بطيخ" },
  { a: "بُرْتُقَالٌ", l: "burtuqaalun", i: "jeruk", e: "🍊", h: ["ب","ر","ت","ق","ا","ل"], p: "برتقال" },
  { a: "عِنَبٌ", l: "‘inabun", i: "anggur", e: "🍇", h: ["ع","ن","ب"], p: "عنب" },
];
const DH = [
  { a: "أَنَا", l: "ana", i: "saya / aku" },
  { a: "أَنْتَ", l: "anta", i: "kamu (laki-laki)" },
  { a: "أَنْتِ", l: "anti", i: "kamu (perempuan)" },
  { a: "نَحْنُ", l: "nahnu", i: "kami / kita" },
];

/* ================= RANGKUMAN ================= */
m.bab("buah", "Nama-Nama Buah (أَسْمَاءُ الْفَوَاكِهِ)", `
<p>Buah-buahan dalam bahasa Arab disebut ${ar("فَوَاكِهُ")} (<i>fawaakihu</i>).</p>
<table><tr><th></th><th>Bahasa Arab</th><th>Dibaca</th><th>Artinya</th></tr>
${BUAH.map(b => `<tr><td style="font-size:1.8rem">${b.e}</td><td>${ar(b.a)}</td><td><i>${b.l}</i></td><td><b>${b.i}</b></td></tr>`).join("")}</table>
<div class="ingat">Contoh kalimat: ${ar("هٰذَا تُفَّاحٌ")} (<i>haadzaa tuffaahun</i>) = Ini apel.<br>${ar("أُحِبُّ الْمَوْزَ")} (<i>uhibbul mauza</i>) = Aku suka pisang.</div>`);

m.bab("dhomir", "Dhomir (Kata Ganti) أَنَا، أَنْتَ، أَنْتِ، نَحْنُ", `
<p><b>Dhomir</b> artinya <b>kata ganti</b>.</p>
<table><tr><th>Dhomir</th><th>Dibaca</th><th>Artinya</th><th>Dipakai untuk</th></tr>
<tr><td>${ar("أَنَا")}</td><td><i>ana</i></td><td><b>saya / aku</b></td><td>diri sendiri</td></tr>
<tr><td>${ar("أَنْتَ")}</td><td><i>anta</i></td><td><b>kamu</b> (laki-laki) 👦</td><td>teman laki-laki yang diajak bicara</td></tr>
<tr><td>${ar("أَنْتِ")}</td><td><i>anti</i></td><td><b>kamu</b> (perempuan) 👧</td><td>teman perempuan yang diajak bicara</td></tr>
<tr><td>${ar("نَحْنُ")}</td><td><i>nahnu</i></td><td><b>kami / kita</b></td><td>diri sendiri bersama orang lain</td></tr></table>
<div class="ingat">${ar("أَنْتَ")} dan ${ar("أَنْتِ")} tulisannya mirip. Bedanya di harakat huruf terakhir:<br><b>anta</b> (fathah ـَ) untuk laki-laki · <b>anti</b> (kasrah ـِ) untuk perempuan.</div>
<p>Contoh: ${ar("أَنَا تِلْمِيْذَةٌ")} = Saya murid (perempuan). ${ar("نَحْنُ مُسْلِمُوْنَ")} = Kami orang Islam.</p>`);

m.bab("kitabah", "Kitabah: Menyambung Huruf", `
<p><b>Kitabah</b> artinya <b>menulis</b>. Huruf hijaiyah yang terpisah bisa disambung menjadi kata.</p>
<table><tr><th>Huruf terpisah</th><th>Disambung</th><th>Artinya</th></tr>
${BUAH.map(b => `<tr><td>${huruf(b.h)}</td><td>${ar(b.p)}</td><td>${b.i} ${b.e}</td></tr>`).join("")}
<tr><td>${huruf(["ن","ح","ن"])}</td><td>${ar("نحن")}</td><td>kami / kita</td></tr>
<tr><td>${huruf(["أ","ن","ا"])}</td><td>${ar("أنا")}</td><td>saya</td></tr></table>
<div class="ingat">Huruf <b>ا د ذ ر ز و</b> tidak bisa disambung ke huruf sesudahnya. Karena itu pada ${ar("موز")} huruf <b>و</b> tidak tersambung dengan <b>ز</b>, dan pada ${ar("تفاح")} huruf <b>ا</b> tidak tersambung dengan <b>ح</b>.</div>`);

/* ================= PILIHAN GANDA ================= */
const sal = (i, key) => BUAH.filter((_, j) => j !== i).map(b => b[key]);
BUAH.forEach((b, i) => {
  m.pg("A1","buah",`Bahasa Arab dari <b>${b.i}</b> ${b.e} adalah ….`,[ar(b.a), ...sal(i,"a").slice(0,3).map(ar)],`${b.i} = ${b.a} (${b.l}).`);
});
BUAH.forEach((b, i) => {
  m.pg("A2","buah",`${ar(b.a)} artinya ….`,[b.i, ...sal(i,"i").slice(1,4)],`${b.a} = ${b.i}.`);
});
BUAH.forEach((b, i) => {
  m.pg("A3","buah",`<div class="emoji-besar">${b.e}</div>Gambar buah di atas dalam bahasa Arab adalah ….`,[ar(b.a), ...sal(i,"a").slice(1,4).map(ar)],`${b.e} = ${b.a}.`);
});
m.pg("A8","buah",`Buah-buahan dalam bahasa Arab disebut ….`,[ar("فَوَاكِهُ"),ar("مَوْزٌ"),ar("نَحْنُ"),ar("أَنَا")],"Fawaakihu = buah-buahan.");
m.pg("A8","buah",`${ar("هٰذَا مَوْزٌ")} artinya ….`,["Ini pisang","Ini apel","Ini jeruk","Itu anggur"],"Haadzaa mauzun = ini pisang.");
m.pg("A8","buah",`Buah yang berwarna oranye dan rasanya segar asam manis dalam bahasa Arab adalah ….`,[ar("بُرْتُقَالٌ"),ar("مَوْزٌ"),ar("عِنَبٌ"),ar("بِطِّيخٌ")],"Jeruk = burtuqaalun.");
m.pg("A4","dhomir",`${ar("أَنَا")} artinya ….`,["saya","kamu (laki-laki)","kamu (perempuan)","kami"],"Ana = saya.");
m.pg("A4","dhomir",`Kata ganti untuk diri sendiri (saya) dalam bahasa Arab adalah ….`,[ar("أَنَا"),ar("أَنْتَ"),ar("أَنْتِ"),ar("نَحْنُ")],"Saya = ana.");
m.pg("A5","dhomir",`${ar("أَنْتَ")} artinya ….`,["kamu (laki-laki)","kamu (perempuan)","saya","kami"],"Anta = kamu laki-laki.");
m.pg("A5","dhomir",`Ahmad sedang berbicara dengan Umar. Ahmad menyebut Umar dengan kata ….`,[ar("أَنْتَ"),ar("أَنْتِ"),ar("أَنَا"),ar("نَحْنُ")],"Umar laki-laki → anta.");
m.pg("A6","dhomir",`${ar("أَنْتِ")} artinya ….`,["kamu (perempuan)","kamu (laki-laki)","saya","kami"],"Anti = kamu perempuan.");
m.pg("A6","dhomir",`Gadiza berbicara dengan Aisyah. Gadiza menyebut Aisyah dengan kata ….`,[ar("أَنْتِ"),ar("أَنْتَ"),ar("أَنَا"),ar("نَحْنُ")],"Aisyah perempuan → anti.");
m.pg("A7","dhomir",`${ar("نَحْنُ")} artinya ….`,["kami / kita","saya","kamu (laki-laki)","kamu (perempuan)"],"Nahnu = kami/kita.");
m.pg("A7","dhomir",`Kata ganti untuk "kita" dalam bahasa Arab adalah ….`,[ar("نَحْنُ"),ar("أَنَا"),ar("أَنْتَ"),ar("أَنْتِ")],"Kita = nahnu.");
m.pg("A7","dhomir",`${ar("… تِلْمِيْذَاتٌ")} (kami murid-murid perempuan). Dhomir yang tepat adalah ….`,[ar("نَحْنُ"),ar("أَنَا"),ar("أَنْتَ"),ar("أَنْتِ")],"Kami = nahnu.");
BUAH.forEach((b, i) => {
  if (i === 4) return;
  m.pg(i % 2 ? "A10" : "A9","kitabah",`Jika huruf ${huruf(b.h)} disambung, hasilnya adalah ….`,[ar(b.p), ...sal(i,"p").slice(0,3).map(ar)],`Disambung menjadi ${b.p} (${b.i}).`);
});
m.pg("A9","kitabah",`Jika huruf ${huruf(["ع","ن","ب"])} disambung, hasilnya adalah ….`,[ar("عنب"),ar("موز"),ar("تفاح"),ar("نحن")],"Menjadi عنب (anggur).");
m.pg("A10","kitabah",`Bahasa Arab dari kata "kami" yang ditulis bersambung adalah ….`,[ar("نحن"),ar("أنا"),ar("موز"),ar("عنب")],"Kami = نحن.");

/* ================= ISIAN ================= */
m.is("B1","buah",`${ar("تُفَّاحٌ")} artinya ….`,["apel"],"Tuffaahun = apel.");
m.is("B1","buah",`${ar("مَوْزٌ")} artinya ….`,["pisang"],"Mauzun = pisang.");
m.is("B1","buah",`${ar("عِنَبٌ")} artinya ….`,["anggur"],"‘Inabun = anggur.");
m.is("B2","buah",`${ar("بِطِّيخٌ")} artinya ….`,["semangka"],"Biththiikhun = semangka.");
m.is("B2","buah",`${ar("بُرْتُقَالٌ")} artinya ….`,["jeruk"],"Burtuqaalun = jeruk.");
m.is("B3","dhomir",`${ar("أَنَا")} artinya ….`,["saya","aku"],"Ana = saya.");
m.is("B3","dhomir",`${ar("نَحْنُ")} artinya ….`,["kami","kita","kami kita"],"Nahnu = kami/kita.");
m.is("B4","dhomir",`${ar("أَنْتَ")} artinya kamu ….`,["laki-laki","laki laki","lelaki","pria","cowok"],"Anta = kamu (laki-laki).");
m.is("B4","dhomir",`${ar("أَنْتِ")} artinya kamu ….`,["perempuan","wanita","cewek"],"Anti = kamu (perempuan).");
m.is("B5","dhomir","Kata ganti dalam bahasa Arab disebut ….",["dhomir","domir","dlomir","dhamir","dlamir"],"Dhomir.");
m.is("B5","dhomir","Bahasa Arab dari \"saya\" dibaca ….",["ana","أنا"],"Ana (أَنَا).");
BUAH.forEach((b, i) => {
  const k = ["B6","B7","B8","B9","B6"][i];
  m.ur(k,"kitabah",`Sambungkan huruf berikut, lalu tulis di buku tulismu!${arb(huruf(b.h))}`,arb(b.p),[`Artinya: ${b.i} ${b.e}`],"");
});
m.ur("B7","kitabah",`Tulislah bahasa Arab dari kata <b>kami</b> dengan huruf bersambung!`,arb("نَحْنُ"),["Dibaca: nahnu"],"");
m.ur("B8","kitabah",`Tulislah bahasa Arab dari kata <b>saya</b>!`,arb("أَنَا"),["Dibaca: ana"],"");
m.ur("B9","kitabah",`Tulislah bahasa Arab dari kata <b>pisang</b> 🍌!`,arb("مَوْزٌ"),["Dibaca: mauzun"],"");
m.ur("B10","kitabah",`Tulislah bahasa Arab dari kata <b>apel</b> 🍎!`,arb("تُفَّاحٌ"),["Dibaca: tuffaahun"],"");
m.ur("B10","kitabah",`Tulislah bahasa Arab dari kata <b>anggur</b> 🍇!`,arb("عِنَبٌ"),["Dibaca: ‘inabun"],"");
m.ur("B10","kitabah",`Arabkan kalimat berikut: <b>Saya suka pisang.</b>`,arb("أَنَا أُحِبُّ الْمَوْزَ"),["Dibaca: ana uhibbul mauza"],"");
})();
