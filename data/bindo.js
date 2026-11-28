(() => {
const m = mapel("bindo", { nama: "Bahasa Indonesia", ikon: "📚", warna: "#dc2626" });
const teks = t => `<div class="teks">${t}</div>`;

/* ================= RANGKUMAN ================= */
m.bab("perasaan", "Perasaan dan Menjaga Kesehatan", `
<h3>Kata-kata perasaan</h3>
<table><tr><th>Perasaan</th><th>Contoh keadaan</th></tr>
<tr><td>😊 <b>senang / gembira</b></td><td>mendapat hadiah, menjadi juara, bermain bersama teman</td></tr>
<tr><td>😢 <b>sedih</b></td><td>mainan rusak, kucing hilang, teman pindah sekolah</td></tr>
<tr><td>😠 <b>marah</b></td><td>diejek teman, mainan direbut</td></tr>
<tr><td>😨 <b>takut</b></td><td>mendengar petir, gelap gulita</td></tr>
<tr><td>😲 <b>terkejut / kaget</b></td><td>tiba-tiba ada suara keras</td></tr>
<tr><td>😳 <b>malu</b></td><td>salah menjawab di depan kelas</td></tr></table>
<h3>Menjaga kesehatan</h3>
<ul><li>Makan makanan <b>bergizi</b>: nasi, sayur, ikan, telur, buah, dan minum susu.</li>
<li>Cuci tangan <b>sebelum dan sesudah makan</b>.</li>
<li>Mandi 2 kali sehari dan gosok gigi.</li>
<li>Olahraga dan tidur yang cukup.</li>
<li>Kurangi jajan sembarangan, permen, dan minuman bersoda.</li></ul>`);

m.bab("kalimat", "Huruf Kapital, Tanda Titik, dan Kalimat Perintah", `
<h3>Huruf kapital (huruf besar)</h3>
<p>Huruf kapital dipakai untuk:</p>
<ul><li><b>Huruf pertama di awal kalimat</b>. Contoh: <b>S</b>aya pergi ke sekolah.</li>
<li><b>Nama orang</b>. Contoh: <b>G</b>adiza, <b>B</b>u <b>N</b>oni.</li>
<li><b>Nama tempat dan hari</b>. Contoh: <b>B</b>andung, hari <b>S</b>enin.</li></ul>
<h3>Tanda titik ( . )</h3>
<p>Tanda titik dipakai di <b>akhir kalimat berita</b> (kalimat yang memberi tahu).</p>
<p>Contoh: Ibu memasak di dapur<b>.</b></p>
<h3>Kalimat perintah</h3>
<p>Kalimat perintah adalah kalimat yang <b>menyuruh</b> orang lain melakukan sesuatu. Biasanya diakhiri tanda seru <b>( ! )</b>.</p>
<p>Ciri-cirinya: memakai kata <b>tolong</b>, <b>ayo</b>, <b>mari</b>, <b>jangan</b>, atau kata kerja yang diberi akhiran <b>-lah</b>.</p>
<p>Contoh: <b>Tolong</b> tutup pintunya! · <b>Ayo</b> buang sampah pada tempatnya! · <b>Jangan</b> berlari di kelas!</p>`);

m.bab("spo", "Pola Kalimat S-P-O", `
<p>Kalimat sederhana sering berpola <b>S-P-O</b>:</p>
<table><tr><th>S (Subjek)</th><th>P (Predikat)</th><th>O (Objek)</th></tr>
<tr><td><b>siapa</b> yang melakukan</td><td>melakukan <b>apa</b> (kata kerja)</td><td><b>apa</b> yang dikenai</td></tr>
<tr><td>Adik</td><td>minum</td><td>susu.</td></tr>
<tr><td>Ibu</td><td>memasak</td><td>sayur.</td></tr>
<tr><td>Gadiza</td><td>membaca</td><td>buku.</td></tr></table>
<div class="ingat">Cara mencari: <b>S</b> = jawab "siapa?" · <b>P</b> = jawab "sedang apa?" · <b>O</b> = jawab "apa yang di-...?"</div>`);

m.bab("selamat", "Keselamatan Diri, di Rumah, dan Rambu Lalu Lintas", `
<h3>Di jalan raya</h3>
<ul><li>Menyeberang di <b>zebra cross</b> (garis putih-hitam) atau jembatan penyeberangan.</li>
<li>Sebelum menyeberang, <b>lihat ke kanan dan ke kiri</b>.</li>
<li>Berjalan kaki di <b>trotoar</b>, bukan di tengah jalan.</li>
<li>Jangan bermain di jalan raya.</li></ul>
<h3>Lampu lalu lintas</h3>
<table><tr><td>🔴 <b>Merah</b></td><td>kendaraan <b>berhenti</b></td></tr>
<tr><td>🟡 <b>Kuning</b></td><td><b>hati-hati</b> / bersiap</td></tr>
<tr><td>🟢 <b>Hijau</b></td><td>kendaraan boleh <b>jalan</b></td></tr></table>
<h3>Di rumah</h3>
<ul><li>Jangan bermain <b>korek api</b>, <b>pisau</b>, dan benda tajam.</li>
<li>Jangan memegang <b>stopkontak</b> (colokan listrik), apalagi dengan tangan basah.</li>
<li>Simpan obat dan bahan kimia (pembersih lantai) jauh dari jangkauan anak.</li>
<li>Lantai licin harus segera dikeringkan supaya tidak terpeleset.</li></ul>`);

m.bab("di", "Kata Depan \"di\" dan Awalan \"di-\"", `
<table><tr><th>Kata depan <b>di</b></th><th>Awalan <b>di-</b></th></tr>
<tr><td>Menunjukkan <b>tempat</b></td><td>Menunjukkan <b>pekerjaan</b> (kata kerja)</td></tr>
<tr><td>Ditulis <b>terpisah</b> (diberi spasi)</td><td>Ditulis <b>serangkai</b> (disambung)</td></tr>
<tr><td>di rumah, di sekolah, di pasar, di atas, di bawah, di dalam</td><td>dimakan, diminum, dibaca, ditulis, disapu, dicuci</td></tr></table>
<div class="ingat">Cara mudah: kalau sesudahnya <b>tempat</b> → dipisah. Kalau sesudahnya <b>kerjaan</b> → disambung.<br>Contoh: Buku itu <b>dibaca</b> Kakak <b>di kamar</b>.</div>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","perasaan","Rina mendapat hadiah dari ayah. Perasaan Rina adalah ….",["senang","sedih","marah","takut"],"Dapat hadiah → senang.");
m.pg("A1","perasaan","Boneka Sari rusak terinjak. Sari merasa ….",["sedih","gembira","bangga","senang"],"Mainan rusak → sedih.");
m.pg("A1","perasaan","Doni diejek temannya. Wajah Doni cemberut dan memerah. Doni sedang ….",["marah","gembira","senang","bangga"],"Diejek → marah.");
m.pg("A2","perasaan","Saat mendengar suara petir yang keras, adik bersembunyi di balik selimut. Adik merasa ….",["takut","senang","bangga","lapar"],"Petir → takut.");
m.pg("A2","perasaan","Kata yang artinya sama dengan senang adalah ….",["gembira","sedih","marah","takut"],"Senang = gembira.");
m.pg("A2","perasaan","Lawan kata sedih adalah ….",["senang","takut","marah","malu"],"Sedih >< senang.");
m.pg("A3","kalimat","Penulisan kalimat yang benar adalah ….",["Ibu pergi ke pasar.","ibu pergi ke pasar.","ibu pergi ke pasar","Ibu pergi ke pasar"],"Huruf kapital di awal dan titik di akhir.");
m.pg("A3","kalimat","Huruf kapital dipakai pada … kalimat.",["awal","tengah","akhir","semua huruf"],"Huruf kapital di awal kalimat.");
m.pg("A3","kalimat","Penulisan kalimat yang benar adalah ….",["Kakak membaca buku.","kakak membaca buku.","kakak Membaca buku.","KAKAK membaca buku"],"Awal kapital, akhir titik.");
m.pg("A4","kalimat","Tanda titik ( . ) diletakkan di … kalimat berita.",["akhir","awal","tengah","atas"],"Titik di akhir kalimat.");
m.pg("A4","kalimat","Kalimat \"Ayah membaca koran\" kurang tanda ….",["titik ( . )","tanya ( ? )","koma ( , )","seru ( ! ) di awal"],"Kalimat berita diakhiri titik.");
m.pg("A5","perasaan","Contoh makanan bergizi adalah ….",["nasi, sayur, ikan, dan buah","permen dan cokelat","keripik dan minuman bersoda","es krim dan permen"],"Makanan bergizi.");
m.pg("A5","perasaan","Sebelum makan, kita harus … tangan.",["mencuci","mengotori","menyembunyikan","mewarnai"],"Cuci tangan sebelum makan.");
m.pg("A5","perasaan","Agar gigi tidak berlubang, kita harus rajin ….",["menggosok gigi","makan permen","minum soda","tidur larut malam"],"Gosok gigi.");
m.pg("A6","spo","Kalimat \"Adik minum susu.\" Subjek (S) kalimat tersebut adalah ….",["Adik","minum","susu","Adik minum"],"Siapa? Adik.");
m.pg("A6","spo","Kalimat \"Ibu memasak sayur.\" Predikat (P) kalimat tersebut adalah ….",["memasak","Ibu","sayur","Ibu memasak"],"Sedang apa? memasak.");
m.pg("A6","spo","Kalimat \"Gadiza membaca buku.\" Objek (O) kalimat tersebut adalah ….",["buku","Gadiza","membaca","membaca buku"],"Apa yang dibaca? buku.");
m.pg("A7","spo","Kalimat yang berpola S-P-O adalah ….",["Kakak menyapu lantai.","Kakak di kamar.","Lantai bersih sekali.","Ke sekolah."],"Kakak (S) menyapu (P) lantai (O).");
m.pg("A7","spo","Ayah … mobil. Kata yang tepat sebagai predikat adalah ….",["mencuci","ayah","mobil","merah"],"Predikat = kata kerja: mencuci.");
m.pg("A7","spo","Kakak menendang …. Kata yang tepat sebagai objek adalah ….",["bola","kakak","berlari","cepat"],"Objek = bola.");
m.pg("A8","selamat","Tempat menyeberang jalan yang aman adalah ….",["zebra cross","tengah jalan","tikungan","belakang mobil"],"Zebra cross.");
m.pg("A8","selamat","Sebelum menyeberang jalan, kita harus ….",["melihat ke kanan dan ke kiri","berlari secepatnya","menutup mata","bermain ponsel"],"Tengok kanan kiri.");
m.pg("A9","selamat","Lampu lalu lintas berwarna merah artinya ….",["berhenti","jalan","hati-hati","boleh ngebut"],"Merah = berhenti.");
m.pg("A9","selamat","Lampu lalu lintas berwarna hijau artinya ….",["jalan","berhenti","hati-hati","parkir"],"Hijau = jalan.");
m.pg("A9","selamat","Lampu lalu lintas berwarna kuning artinya ….",["hati-hati","berhenti","jalan terus","putar balik"],"Kuning = hati-hati.");
m.pg("A10","kalimat","Kalimat perintah yang benar adalah ….",["Tolong ambilkan buku itu!","Buku itu ada di meja.","Apakah buku itu milikmu?","Buku itu berwarna biru."],"Ada kata tolong dan tanda seru.");
m.pg("A10","kalimat","Kalimat perintah biasanya diakhiri tanda ….",["seru ( ! )","titik ( . )","tanya ( ? )","koma ( , )"],"Kalimat perintah → !");
m.pg("A11","kalimat","\"Ayo, buang sampah pada tempatnya!\" Kalimat tersebut termasuk kalimat ….",["perintah","berita","tanya","cerita"],"Ada 'ayo' dan '!' → perintah.");
m.pg("A11","kalimat","Kata yang sering dipakai dalam kalimat perintah adalah ….",["tolong","kemarin","sangat","dengan"],"Tolong, ayo, mari, jangan.");
m.pg("A12","selamat","Saat berjalan kaki di pinggir jalan raya, kita berjalan di ….",["trotoar","tengah jalan","jalur mobil","rel kereta"],"Trotoar.");
m.pg("A12","selamat","Bermain bola di jalan raya itu ….",["berbahaya","aman","dianjurkan","menyenangkan dan aman"],"Berbahaya.");
m.pg("A13","di","Penulisan kata \"di\" yang benar adalah ….",["di sekolah","disekolah","di-sekolah","dis ekolah"],"Tempat → dipisah.");
m.pg("A13","di","Penulisan yang benar adalah ….",["di rumah","dirumah","di-rumah","dir umah"],"Tempat → dipisah.");
m.pg("A14","di","Penulisan awalan \"di-\" yang benar adalah ….",["dimakan","di makan","di-makan","dima kan"],"Kata kerja → disambung.");
m.pg("A14","di","Penulisan yang benar adalah ….",["dibaca","di baca","di-baca","dib aca"],"Kata kerja → disambung.");
m.pg("A15","di","Kata depan \"di\" ditulis terpisah karena menunjukkan ….",["tempat","pekerjaan","warna","jumlah"],"Di + tempat.");
m.pg("A15","di","Awalan \"di-\" ditulis serangkai karena menunjukkan ….",["pekerjaan (kata kerja)","tempat","waktu","nama orang"],"Di- + kata kerja.");
m.pg("A16","di","Kalimat yang penulisannya benar adalah ….",["Kue itu dimakan adik di dapur.","Kue itu di makan adik di dapur.","Kue itu dimakan adik didapur.","Kue itu di makan adik didapur."],"dimakan (kerja), di dapur (tempat).");
m.pg("A16","di","Kalimat yang penulisannya benar adalah ….",["Baju itu dicuci ibu di belakang.","Baju itu di cuci ibu di belakang.","Baju itu dicuci ibu dibelakang.","Baju itu di cuci ibu dibelakang."],"dicuci (kerja), di belakang (tempat).");
m.pg("A17","perasaan","Kebiasaan sehat sebelum tidur adalah ….",["menggosok gigi","makan permen","minum soda","bermain ponsel sampai larut"],"Gosok gigi sebelum tidur.");
m.pg("A17","perasaan","Minuman yang paling sehat untuk tubuh adalah ….",["air putih","minuman bersoda","sirup manis","kopi"],"Air putih.");
m.pg("A18","kalimat","Huruf kapital yang benar dipakai pada kata ….",["Bandung","sepatu","makan","meja"],"Nama tempat diawali kapital.");
m.pg("A18","kalimat","Penulisan nama orang yang benar adalah ….",["Gadiza","gadiza","gADIZA","gaDiza"],"Nama orang diawali kapital.");
m.pg("A19","selamat","Benda di rumah yang berbahaya jika dimainkan adalah ….",["korek api","bantal","buku","boneka"],"Korek api berbahaya.");
m.pg("A19","selamat","Kita tidak boleh memegang stopkontak listrik karena bisa ….",["tersetrum","kenyang","mengantuk","pintar"],"Bahaya tersetrum.");
m.pg("A20","selamat","Lantai kamar mandi basah dan licin. Yang harus dilakukan agar tidak celaka adalah ….",["berjalan pelan-pelan dan mengeringkannya","berlari-lari","melompat-lompat","bermain air"],"Cegah terpeleset.");
m.pg("A20","selamat","Gambar rambu orang menyeberang di jalan raya artinya ….",["tempat penyeberangan orang","dilarang lewat","tempat parkir","pom bensin"],"Rambu penyeberangan.");

/* ================= ISIAN ================= */
m.is("B1","perasaan","Menang lomba membuat hati menjadi ….",["senang","gembira","bahagia","bangga"],"Senang.");
m.is("B1","perasaan","Kucing kesayangan hilang membuat hati menjadi ….",["sedih"],"Sedih.");
m.is("B2","kalimat","Huruf pertama di awal kalimat ditulis dengan huruf ….",["kapital","besar","huruf kapital","huruf besar"],"Huruf kapital.");
m.is("B2","kalimat","Nama orang diawali dengan huruf ….",["kapital","besar"],"Huruf kapital.");
m.is("B3","kalimat","Kalimat berita diakhiri dengan tanda ….",["titik","."],"Titik.");
m.is("B3","kalimat","Kalimat perintah diakhiri dengan tanda ….",["seru","!"],"Tanda seru.");
m.is("B4","spo","Kalimat \"Kakak menulis surat.\" Subjeknya adalah ….",["kakak"],"Kakak.");
m.is("B4","spo","Kalimat \"Ayah membaca koran.\" Predikatnya adalah ….",["membaca"],"Membaca.");
m.is("B5","selamat","Garis putih-hitam tempat menyeberang jalan disebut zebra ….",["cross","zebra cross","kros"],"Zebra cross.");
m.is("B5","selamat","Lampu lalu lintas warna merah artinya ….",["berhenti","stop"],"Berhenti.");
m.is("B6","kalimat","\"… ambilkan pensilku!\" Kata yang tepat untuk meminta dengan sopan adalah ….",["tolong"],"Tolong.");
m.is("B6","kalimat","\"… kita salat berjamaah!\" Kata ajakan yang tepat adalah ….",["ayo","mari"],"Ayo / mari.");
m.is("B7","selamat","Tempat berjalan kaki di pinggir jalan raya disebut ….",["trotoar"],"Trotoar.");
m.is("B7","selamat","Lampu lalu lintas warna hijau artinya ….",["jalan","maju","boleh jalan"],"Jalan.");
m.is("B8","di","Kata \"di\" yang menunjukkan tempat ditulis … (terpisah/serangkai).",["terpisah","dipisah","pisah"],"Terpisah.");
m.is("B8","di","Awalan \"di-\" pada kata kerja ditulis … (terpisah/serangkai).",["serangkai","disambung","sambung","digabung"],"Serangkai.");
m.is("B9","di","Kata \"di\" pada \"di pasar\" menunjukkan … (tempat/pekerjaan).",["tempat"],"di pasar = tempat, ditulis terpisah.");
m.is("B9","di","Awalan \"di-\" pada \"dibaca\" menunjukkan … (tempat/pekerjaan).",["pekerjaan","kata kerja","kerja"],"dibaca = pekerjaan, ditulis serangkai.");
m.is("B10","spo","Kalimat \"Adik makan roti.\" Objeknya adalah ….",["roti"],"Roti.");
m.is("B10","spo","Kalimat \"Ibu menyiram bunga.\" Objeknya adalah ….",["bunga"],"Bunga.");
})();
