(() => {
const m = mapel("fikih", { nama: "Fikih", ikon: "💧", warna: "#0284c7" });
const ar = t => `<span class="ar">${t}</span>`;

/* ================= RANGKUMAN ================= */
m.bab("thaharah", "Thaharah, Najis, Istinja' dan Istijmar", `
<p><b>Thaharah</b> artinya <b>bersuci</b>, yaitu membersihkan diri dari hadas dan najis. Kita harus suci sebelum salat.</p>
<h3>Najis</h3>
<p><b>Najis</b> adalah <b>kotoran</b> yang membuat badan, pakaian, atau tempat menjadi tidak suci. Contoh najis: <b>air kencing</b>, <b>kotoran (tinja)</b>, <b>darah</b>, kotoran hewan, bangkai.</p>
<h3>Istinja' dan Istijmar</h3>
<table><tr><th>Istinja'</th><th>Istijmar</th></tr>
<tr><td>Membersihkan kotoran setelah buang air kecil atau besar menggunakan <b>air</b>.</td>
<td>Membersihkan kotoran setelah buang air menggunakan <b>batu</b> (atau benda keras yang suci, misalnya tisu), paling sedikit <b>3 kali</b> usapan.</td></tr></table>
<div class="ingat">Istinja' = pakai <b>air</b> 💧 · Istijmar = pakai <b>batu</b> 🪨<br>Masuk kamar mandi dengan kaki <b>kiri</b>, keluar dengan kaki <b>kanan</b>. Cebok memakai tangan <b>kiri</b>.</div>
<h3>Air mutlak</h3>
<p><b>Air mutlak</b> adalah air yang <b>suci dan menyucikan</b>, boleh dipakai untuk berwudu dan mandi.</p>
<p>Contoh: <b>air hujan</b>, <b>air sumur</b>, <b>air sungai</b>, <b>air laut</b>, <b>air mata air</b>, air salju, dan air embun.</p>
<p>Yang <b>bukan</b> untuk bersuci: air teh, air kopi, air sirup, air yang terkena najis.</p>`);

m.bab("wudu", "Wudu dan Tayamum", `
<p><b>Wudu</b> adalah bersuci dengan air untuk menghilangkan hadas kecil sebelum salat.</p>
<h3>Rukun (fardu) wudu</h3>
<ol><li><b>Niat</b></li><li>Membasuh <b>muka</b></li><li>Membasuh kedua <b>tangan sampai siku</b></li><li>Mengusap <b>kepala</b></li><li>Membasuh kedua <b>kaki sampai mata kaki</b></li><li><b>Tertib</b> (berurutan)</li></ol>
<h3>Yang membatalkan wudu</h3>
<ul><li>Keluar sesuatu dari kubul atau dubur: <b>buang air kecil</b>, <b>buang air besar</b>, <b>kentut</b>.</li><li><b>Tidur nyenyak</b>.</li><li><b>Hilang akal</b>, misalnya pingsan.</li></ul>
<div class="ingat">Makan, minum, dan tertawa kecil <b>tidak</b> membatalkan wudu.</div>
<h3>Tayamum</h3>
<p><b>Tayamum</b> adalah bersuci menggunakan <b>debu yang suci</b> sebagai <b>pengganti wudu</b>.</p>
<p>Boleh bertayamum jika: <b>tidak ada air</b>, atau sedang <b>sakit</b> sehingga tidak boleh terkena air.</p>
<p>Anggota tayamum: <b>muka</b> dan <b>kedua telapak tangan</b>.</p>`);

m.bab("adzan", "Adzan dan Iqomah", `
<table><tr><th>Adzan</th><th>Iqomah</th></tr>
<tr><td>Panggilan untuk memberi tahu <b>sudah masuk waktu salat</b>.</td><td>Panggilan bahwa <b>salat akan segera dimulai</b>.</td></tr></table>
<p>Orang yang mengumandangkan adzan disebut <b>muazin</b>.</p>
<h3>Adab mendengar adzan</h3>
<ul><li><b>Diam</b> dan mendengarkan dengan baik.</li><li><b>Menjawab</b> (menirukan) lafal adzan.</li><li>Berhenti bermain, lalu bersiap pergi salat.</li></ul>
<h3>Arti lafal adzan</h3>
<table><tr><td>${ar("اَللّٰهُ أَكْبَرُ")}</td><td>Allahu Akbar = Allah Maha Besar</td></tr>
<tr><td>${ar("أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ")}</td><td>Aku bersaksi tiada Tuhan selain Allah</td></tr>
<tr><td>${ar("حَيَّ عَلَى الصَّلَاةِ")}</td><td>Hayya 'alash shalah = Marilah salat</td></tr>
<tr><td>${ar("حَيَّ عَلَى الْفَلَاحِ")}</td><td>Hayya 'alal falah = Marilah menuju kemenangan</td></tr>
<tr><td>${ar("قَدْ قَامَتِ الصَّلَاةُ")}</td><td>Qad qamatish shalah = Salat akan segera didirikan (hanya pada iqomah)</td></tr></table>
<div class="ingat">Saat mendengar <i>hayya 'alash shalah</i> dan <i>hayya 'alal falah</i>, kita menjawab: <b>Laa haula wa laa quwwata illaa billaah</b>.</div>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","thaharah","Thaharah artinya ….",["bersuci","berwudu","salat","berdoa"],"Thaharah = bersuci.");
m.pg("A1","thaharah","Membersihkan diri dari hadas dan najis disebut ….",["thaharah","adzan","iqomah","sedekah"],"Thaharah.");
m.pg("A1","thaharah","Sebelum salat, badan, pakaian, dan tempat kita harus ….",["suci","basah","wangi saja","baru"],"Harus suci.");
m.pg("A2","thaharah","Najis artinya ….",["kotoran yang membuat tidak suci","air untuk berwudu","debu untuk tayamum","pakaian bersih"],"Najis = kotoran.");
m.pg("A2","thaharah","Contoh najis adalah ….",["air kencing","air hujan","debu","daun"],"Air kencing najis.");
m.pg("A2","thaharah","Yang termasuk najis adalah ….",["darah","air sumur","pasir","sabun"],"Darah najis.");
m.pg("A3","thaharah","Membersihkan kotoran setelah buang air menggunakan air disebut ….",["istinja'","istijmar","tayamum","adzan"],"Pakai air = istinja'.");
m.pg("A3","thaharah","Setelah buang air kecil, Fatimah membersihkan diri dengan air. Ini disebut ….",["istinja'","istijmar","wudu","iqomah"],"Istinja'.");
m.pg("A4","thaharah","Membersihkan kotoran setelah buang air menggunakan batu disebut ….",["istijmar","istinja'","tayamum","wudu"],"Pakai batu = istijmar.");
m.pg("A4","thaharah","Istijmar dilakukan dengan menggunakan ….",["batu","air","sabun","minyak"],"Istijmar pakai batu.");
m.pg("A5","thaharah","Istijmar dengan batu paling sedikit dilakukan sebanyak … kali.",["3","1","2","10"],"Minimal 3 kali usapan.");
m.pg("A5","thaharah","Perbedaan istinja' dan istijmar adalah ….",["istinja' memakai air, istijmar memakai batu","istinja' memakai batu, istijmar memakai air","keduanya memakai debu","keduanya memakai sabun"],"Istinja' = air, istijmar = batu.");
m.pg("A6","thaharah","Saat masuk kamar mandi, kita mendahulukan kaki ….",["kiri","kanan","dua-duanya","mana saja"],"Masuk dengan kaki kiri.");
m.pg("A6","thaharah","Saat cebok (istinja'), kita menggunakan tangan ….",["kiri","kanan","dua tangan","tidak perlu tangan"],"Tangan kiri.");
m.pg("A7","thaharah","Air yang suci dan menyucikan disebut air ….",["mutlak","kotor","teh","sirup"],"Air mutlak.");
m.pg("A7","thaharah","Contoh air mutlak adalah ….",["air hujan","air teh","air kopi","air sirup"],"Air hujan = air mutlak.");
m.pg("A7","thaharah","Air yang boleh dipakai berwudu adalah ….",["air sumur","air susu","air jeruk","air kopi"],"Air sumur = air mutlak.");
m.pg("A8","wudu","Bersuci dengan air sebelum salat disebut ….",["wudu","tayamum","istijmar","adzan"],"Wudu.");
m.pg("A8","wudu","Rukun wudu yang pertama adalah ….",["niat","membasuh kaki","mengusap kepala","membasuh tangan"],"Pertama niat.");
m.pg("A9","wudu","Setelah niat, rukun wudu berikutnya adalah membasuh ….",["muka","kaki","telinga","kepala"],"Membasuh muka.");
m.pg("A9","wudu","Saat berwudu, tangan dibasuh sampai ….",["siku","pergelangan","bahu","jari saja"],"Sampai siku.");
m.pg("A9","wudu","Saat berwudu, kaki dibasuh sampai ….",["mata kaki","lutut","jari kaki saja","paha"],"Sampai mata kaki.");
m.pg("A10","wudu","Urutan wudu yang benar adalah ….",["niat – muka – tangan – kepala – kaki","kaki – tangan – muka – kepala","kepala – muka – kaki – tangan","tangan – kaki – muka – kepala"],"Harus tertib (berurutan).");
m.pg("A10","wudu","Bagian yang diusap (bukan dibasuh) saat wudu adalah ….",["kepala","muka","tangan","kaki"],"Kepala diusap.");
m.pg("A11","wudu","Hal yang membatalkan wudu adalah ….",["buang air kecil","minum air putih","membaca buku","tersenyum"],"Buang air kecil membatalkan.");
m.pg("A11","wudu","Yang TIDAK membatalkan wudu adalah ….",["makan roti","kentut","tidur nyenyak","buang air besar"],"Makan tidak membatalkan wudu.");
m.pg("A11","wudu","Hasan sudah berwudu, lalu tertidur nyenyak. Wudu Hasan ….",["batal","tetap sah","bertambah","menjadi tayamum"],"Tidur nyenyak membatalkan wudu.");
m.pg("A12","wudu","Tayamum adalah bersuci menggunakan ….",["debu yang suci","air","batu","sabun"],"Tayamum pakai debu.");
m.pg("A12","wudu","Tayamum dilakukan sebagai pengganti ….",["wudu","adzan","salat","puasa"],"Pengganti wudu.");
m.pg("A13","wudu","Kita boleh bertayamum jika ….",["tidak ada air","airnya banyak","malas berwudu","sedang bermain"],"Tidak ada air atau sakit.");
m.pg("A13","wudu","Anggota tubuh yang diusap saat tayamum adalah ….",["muka dan kedua telapak tangan","kaki dan kepala","telinga dan leher","seluruh badan"],"Muka dan kedua telapak tangan.");
m.pg("A14","adzan","Adzan dikumandangkan sebagai tanda ….",["masuk waktu salat","salat selesai","waktu makan","waktu tidur"],"Adzan = tanda masuk waktu salat.");
m.pg("A14","adzan","Panggilan untuk salat yang dikumandangkan di masjid disebut ….",["adzan","iqomah","wudu","doa"],"Adzan.");
m.pg("A15","adzan","Iqomah dikumandangkan sebagai tanda ….",["salat akan segera dimulai","masuk waktu salat","salat sudah selesai","waktu istirahat"],"Iqomah = salat segera dimulai.");
m.pg("A15","adzan","Perbedaan adzan dan iqomah adalah ….",["adzan tanda masuk waktu salat, iqomah tanda salat segera dimulai","adzan setelah salat, iqomah sebelum salat","keduanya setelah salat","adzan untuk makan, iqomah untuk tidur"],"Adzan: masuk waktu; iqomah: salat dimulai.");
m.pg("A16","adzan","Orang yang mengumandangkan adzan disebut ….",["muazin","imam","makmum","khatib"],"Muazin.");
m.pg("A16","adzan","Bilal bin Rabah adalah sahabat Nabi yang menjadi ….",["muazin","raja","pedagang","panglima"],"Bilal muazin pertama.");
m.pg("A17","adzan","Saat mendengar adzan, sikap kita adalah ….",["diam dan menjawab adzan","terus bermain","berteriak","menyalakan musik keras"],"Diam dan menjawab adzan.");
m.pg("A17","adzan","Ketika adzan berkumandang, Zahra sedang bermain boneka. Sebaiknya Zahra ….",["berhenti bermain lalu mendengarkan adzan","bermain lebih keras","menutup telinga","pergi ke pasar"],"Berhenti dan mendengarkan.");
m.pg("A18","adzan","Allahu Akbar artinya ….",["Allah Maha Besar","Marilah salat","Segala puji bagi Allah","Allah Maha Mendengar"],"Allahu Akbar = Allah Maha Besar.");
m.pg("A18","adzan","Hayya 'alash shalah artinya ….",["marilah salat","marilah menuju kemenangan","Allah Maha Besar","salat sudah dimulai"],"Hayya 'alash shalah = marilah salat.");
m.pg("A18","adzan","Hayya 'alal falah artinya ….",["marilah menuju kemenangan","marilah salat","Allah Maha Besar","aku bersaksi"],"Falah = kemenangan.");
m.pg("A19","thaharah","Pakaian yang terkena najis harus ….",["dicuci sampai bersih","dipakai salat","disimpan saja","disemprot parfum"],"Dicuci sampai suci.");
m.pg("A19","thaharah","Yang tidak boleh dipakai berwudu adalah air ….",["kopi","hujan","sumur","sungai"],"Air kopi bukan air mutlak.");
m.pg("A20","wudu","Saat berkemah tidak ada air sama sekali, padahal waktu salat sudah tiba. Yang harus dilakukan adalah ….",["bertayamum","tidak salat","menunggu besok","berwudu dengan teh"],"Tidak ada air → tayamum.");
m.pg("A20","wudu","Ahmad sedang sakit dan dokter melarangnya terkena air. Untuk salat, Ahmad bersuci dengan cara ….",["tayamum","istijmar","mandi","wudu dengan air"],"Sakit → tayamum.");

/* ================= ISIAN ================= */
m.is("B1","thaharah","Thaharah artinya ….",["bersuci","suci"],"Thaharah = bersuci.");
m.is("B1","thaharah","Kotoran yang membuat badan atau pakaian tidak suci disebut ….",["najis"],"Najis.");
m.is("B2","thaharah","Bersuci setelah buang air dengan menggunakan air disebut ….",["istinja","istinja'"],"Istinja'.");
m.is("B2","thaharah","Bersuci setelah buang air dengan menggunakan batu disebut ….",["istijmar"],"Istijmar.");
m.is("B3","thaharah","Air yang suci dan menyucikan disebut air ….",["mutlak"],"Air mutlak.");
m.is("B3","thaharah","Istijmar dilakukan paling sedikit … kali.",["3","tiga"],"3 kali.");
m.is("B4","wudu","Rukun wudu yang pertama adalah ….",["niat"],"Niat.");
m.is("B4","wudu","Saat berwudu, tangan dibasuh sampai ….",["siku"],"Siku.");
m.is("B5","wudu","Bersuci dengan debu sebagai pengganti wudu disebut ….",["tayamum","tayammum"],"Tayamum.");
m.is("B5","wudu","Tayamum menggunakan … yang suci.",["debu","tanah"],"Debu.");
m.is("B6","wudu","Contoh hal yang membatalkan wudu adalah ….",["kentut","buang air kecil","buang air besar","tidur nyenyak","tidur","pingsan","buang angin"],"Kentut, buang air, tidur nyenyak.");
m.is("B6","wudu","Saat berwudu, kaki dibasuh sampai mata ….",["kaki"],"Mata kaki.");
m.is("B7","adzan","Orang yang mengumandangkan adzan disebut ….",["muazin","muadzin","muazzin"],"Muazin.");
m.is("B7","adzan","Panggilan tanda salat akan segera dimulai disebut ….",["iqomah","iqamah","qomat"],"Iqomah.");
m.is("B8","adzan","Allahu Akbar artinya Allah Maha ….",["besar"],"Allah Maha Besar.");
m.is("B8","adzan","Hayya 'alash shalah artinya marilah ….",["salat","shalat","sholat"],"Marilah salat.");
m.is("B9","adzan","Adzan dikumandangkan sebagai tanda sudah masuk waktu ….",["salat","shalat","sholat"],"Waktu salat.");
m.is("B9","adzan","Ketika mendengar adzan, kita harus … dan mendengarkan.",["diam"],"Diam.");
m.is("B10","wudu","Anggota tubuh yang diusap saat tayamum adalah muka dan kedua telapak ….",["tangan"],"Telapak tangan.");
m.is("B10","wudu","Wudu dilakukan secara berurutan. Berurutan disebut juga ….",["tertib"],"Tertib.");
})();
