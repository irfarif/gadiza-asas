(() => {
const m = mapel("inggris", { nama: "Bahasa Inggris", ikon: "🍎", warna: "#2563eb" });

const BUAH = [["apple","apel","🍎"],["banana","pisang","🍌"],["orange","jeruk","🍊"],["grape","anggur","🍇"],["watermelon","semangka","🍉"],["mango","mangga","🥭"],["strawberry","stroberi","🍓"],["pineapple","nanas","🍍"]];
const KELAS = [["book","buku","📕"],["pencil","pensil","✏️"],["eraser","penghapus","🧽"],["ruler","penggaris","📏"],["chair","kursi","🪑"],["desk","meja","🗄️"],["bag","tas","🎒"],["pen","pulpen","🖊️"]];

/* ================= RANGKUMAN ================= */
m.bab("fruits", "Fruits (Like & Don't Like)", `
<table><tr><th></th><th>English</th><th>Indonesia</th></tr>
${BUAH.map(b => `<tr><td style="font-size:1.6rem">${b[2]}</td><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join("")}</table>
<h3>Suka dan tidak suka</h3>
<ul><li><b>I like</b> apples. = Aku <b>suka</b> apel. 😋</li>
<li><b>I don't like</b> mangoes. = Aku <b>tidak suka</b> mangga. 🙅</li>
<li>I like bananas, <b>but</b> I don't like grapes. = Aku suka pisang, <b>tetapi</b> aku tidak suka anggur.</li></ul>
<div class="ingat"><b>like</b> = suka · <b>don't like</b> = tidak suka · <b>but</b> = tetapi</div>`);

m.bab("heshe", "He / She & Does / Doesn't", `
<table><tr><th>Kata</th><th>Untuk</th><th>Contoh</th></tr>
<tr><td><b>He</b></td><td>dia <b>laki-laki</b> 👦</td><td>Budi likes bananas. → <b>He</b> likes bananas.</td></tr>
<tr><td><b>She</b></td><td>dia <b>perempuan</b> 👧</td><td>Siti likes apples. → <b>She</b> likes apples.</td></tr></table>
<p>Untuk <b>he</b> dan <b>she</b>, kata <i>like</i> ditambah <b>-s</b> menjadi <b>likes</b>.</p>
<ul><li>She <b>likes</b> grapes. = Dia (perempuan) suka anggur.</li>
<li>He <b>doesn't like</b> oranges. = Dia (laki-laki) tidak suka jeruk.</li></ul>
<h3>Bertanya</h3>
<p><b>Does</b> she like apples? → <b>Yes, she does.</b> (Ya) / <b>No, she doesn't.</b> (Tidak)</p>
<p><b>Does</b> he like mangoes? → <b>Yes, he does.</b> / <b>No, he doesn't.</b></p>`);

m.bab("classroom", "Classroom Objects", `
<table><tr><th></th><th>English</th><th>Indonesia</th><th>Kegunaan</th></tr>
<tr><td style="font-size:1.6rem">📕</td><td><b>book</b></td><td>buku</td><td>untuk dibaca</td></tr>
<tr><td style="font-size:1.6rem">✏️</td><td><b>pencil</b></td><td>pensil</td><td>untuk menulis</td></tr>
<tr><td style="font-size:1.6rem">🧽</td><td><b>eraser</b></td><td>penghapus</td><td>untuk menghapus tulisan pensil</td></tr>
<tr><td style="font-size:1.6rem">📏</td><td><b>ruler</b></td><td>penggaris</td><td>untuk membuat garis lurus</td></tr>
<tr><td style="font-size:1.6rem">🪑</td><td><b>chair</b></td><td>kursi</td><td>untuk duduk</td></tr>
<tr><td style="font-size:1.6rem">🗄️</td><td><b>desk</b></td><td>meja</td><td>untuk meletakkan buku saat belajar</td></tr>
<tr><td style="font-size:1.6rem">🎒</td><td><b>bag</b></td><td>tas</td><td>untuk membawa buku</td></tr></table>
<div class="ingat">What is this? (Apa ini?) → <b>It is a pencil.</b> (Ini pensil.)</div>`);

/* ================= PILIHAN GANDA ================= */
const itIs = x => `It is ${/^[aeiou]/.test(x) ? 'an' : 'a'} ${x}.`;
const lain = (arr, i, k) => arr.filter((_, j) => j !== i).map(x => x[k]);
BUAH.slice(0, 6).forEach((b, i) => m.pg("A1","fruits",`<span class="emoji-besar">${b[2]}</span><br>In English, <b>${b[1]}</b> is ….`,[b[0], ...lain(BUAH, i, 0).slice(i % 3, i % 3 + 3)],`${b[1]} = ${b[0]}.`));
BUAH.slice(0, 6).forEach((b, i) => m.pg("A2","fruits",`<b>${b[0]}</b> artinya ….`,[b[1], ...lain(BUAH, i, 1).slice(2, 5)],`${b[0]} = ${b[1]}.`));
m.pg("A6","fruits","\"I like apples.\" artinya ….",["Aku suka apel.","Aku tidak suka apel.","Dia suka apel.","Aku makan apel."],"I like = aku suka.");
m.pg("A6","fruits","\"I don't like mangoes.\" artinya ….",["Aku tidak suka mangga.","Aku suka mangga.","Dia suka mangga.","Mangga itu manis."],"Don't like = tidak suka.");
m.pg("A6","fruits","I like bananas, … I don't like grapes. Kata yang tepat adalah ….",["but","and","is","he"],"but = tetapi.");
m.pg("A3","heshe","Siti likes apples. Siti is a girl. … likes apples.",["She","He","I","They"],"Perempuan → she.");
m.pg("A3","heshe","Budi likes oranges. Budi is a boy. … likes oranges.",["He","She","I","We"],"Laki-laki → he.");
m.pg("A3","heshe","Kata ganti untuk perempuan dalam bahasa Inggris adalah ….",["she","he","I","it"],"She = dia perempuan.");
m.pg("A4","heshe","She … grapes. (suka)",["likes","like","liking","to like"],"She + likes.");
m.pg("A4","heshe","He … like watermelons. (tidak suka)",["doesn't","don't","isn't","not"],"He doesn't like.");
m.pg("A4","heshe","\"He doesn't like bananas.\" artinya ….",["Dia (laki-laki) tidak suka pisang.","Dia (laki-laki) suka pisang.","Aku tidak suka pisang.","Dia (perempuan) suka pisang."],"doesn't like = tidak suka.");
m.pg("A5","heshe","Does she like mangoes? (Ya) Jawabannya ….",["Yes, she does.","No, she doesn't.","Yes, he does.","Yes, I am."],"Ya → Yes, she does.");
m.pg("A5","heshe","Does he like grapes? (Tidak) Jawabannya ….",["No, he doesn't.","Yes, he does.","No, she doesn't.","No, I don't."],"Tidak → No, he doesn't.");
m.pg("A5","heshe","… she like strawberries? Yes, she does.",["Does","Do","Is","Are"],"Pertanyaan untuk she: Does.");
const fungsi = [["Benda untuk menulis adalah ….","pencil"],["Benda untuk menghapus tulisan pensil adalah ….","eraser"],["Benda untuk membuat garis lurus adalah ….","ruler"],["Benda untuk duduk di kelas adalah ….","chair"],["Benda untuk dibaca adalah ….","book"],["Tempat meletakkan buku saat belajar adalah ….","desk"]];
fungsi.forEach(([q, a], i) => m.pg("A7","classroom",q,[a, ...["book","pencil","eraser","ruler","chair","desk"].filter(x => x !== a).slice(i % 3, i % 3 + 3)],`Jawaban: ${a}.`));
KELAS.slice(0, 6).forEach((b, i) => m.pg("A8","classroom",`<b>${b[1]}</b> dalam bahasa Inggris adalah ….`,[b[0], ...lain(KELAS.slice(0, 6), i, 0).slice(1, 4)],`${b[1]} = ${b[0]}.`));
KELAS.slice(0, 6).forEach((b, i) => m.pg("A9","classroom",`<b>${b[0]}</b> artinya ….`,[b[1], ...lain(KELAS.slice(0, 6), i, 1).slice(0, 3)],`${b[0]} = ${b[1]}.`));
KELAS.slice(0, 6).forEach((b, i) => m.pg("A10","classroom",`<span class="emoji-besar">${b[2]}</span><br>What is this?`,[itIs(b[0]), ...lain(KELAS.slice(0, 6), i, 0).slice(2, 5).map(itIs)],`${b[2]} = ${b[0]} (${b[1]}).`));

/* ================= ISIAN ================= */
m.is("B1","fruits","Apel dalam bahasa Inggris adalah ….",["apple","apples"],"apple.");
m.is("B1","fruits","Pisang dalam bahasa Inggris adalah ….",["banana","bananas"],"banana.");
m.is("B1","fruits","Jeruk dalam bahasa Inggris adalah ….",["orange","oranges"],"orange.");
m.is("B1","fruits","Anggur dalam bahasa Inggris adalah ….",["grape","grapes"],"grape.");
m.is("B2","heshe","Rina is a girl. … likes bananas. (He/She)",["she"],"Perempuan → She.");
m.is("B2","heshe","Andi is a boy. … likes apples. (He/She)",["he"],"Laki-laki → He.");
m.is("B3","heshe","Does she like grapes? Yes, she ….",["does"],"Yes, she does.");
m.is("B3","heshe","Does he like mangoes? No, he ….",["doesn't","doesnt","does not"],"No, he doesn't.");
m.is("B4","classroom","Pensil dalam bahasa Inggris adalah ….",["pencil"],"pencil.");
m.is("B4","classroom","Buku dalam bahasa Inggris adalah ….",["book"],"book.");
m.is("B4","classroom","Kursi dalam bahasa Inggris adalah ….",["chair"],"chair.");
m.is("B5","classroom","Penghapus dalam bahasa Inggris adalah ….",["eraser"],"eraser.");
m.is("B5","classroom","Penggaris dalam bahasa Inggris adalah ….",["ruler"],"ruler.");
m.is("B5","classroom","Meja dalam bahasa Inggris adalah ….",["desk","table"],"desk.");
})();
