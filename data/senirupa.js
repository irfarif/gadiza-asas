(() => {
const m = mapel("senirupa", { nama: "Seni Rupa", ikon: "🎨", warna: "#db2777",
  praktik: "Ujian Seni Rupa berupa praktik membuat kolase biji-bijian pada sketsa gambar (matahari, kupu-kupu, atau bunga). Baca langkah-langkahnya, siapkan bahan, lalu berlatih di rumah. Soal latihan di bawah hanya untuk mengenal materinya." });

/* ================= RANGKUMAN ================= */
m.bab("kolase", "Kolase Biji-Bijian", `
<p><b>Kolase</b> adalah karya seni rupa yang dibuat dengan cara <b>menempelkan</b> berbagai bahan pada gambar (sketsa).</p>
<p>Kolase biji-bijian berarti kita menempelkan <b>biji-bijian</b> pada gambar.</p>
<h3>Bahan dan alat</h3>
<table><tr><th>Bahan</th><th>Alat</th></tr>
<tr><td>🫘 kacang merah, kacang hijau, kedelai<br>🌽 biji jagung<br>🍚 beras, beras ketan hitam<br>🌻 biji-bijian lain yang kering</td>
<td>📄 kertas bergambar sketsa (karton)<br>✏️ pensil<br>🧴 lem<br>🖌️ kuas kecil atau lidi untuk meratakan lem<br>🧻 lap/tisu</td></tr></table>
<h3>Langkah-langkah</h3>
<ol><li>Siapkan <b>sketsa gambar</b>: matahari ☀️, kupu-kupu 🦋, atau bunga 🌼.</li>
<li>Pilih biji sesuai <b>warna</b> bagian gambar. Contoh: matahari → jagung (kuning), daun → kacang hijau.</li>
<li>Oleskan <b>lem sedikit-sedikit</b>, satu bagian dulu.</li>
<li>Tempelkan biji <b>rapat dan rapi</b>, mulai dari <b>garis tepi</b> lalu ke tengah.</li>
<li>Lanjutkan ke bagian berikutnya sampai seluruh gambar penuh.</li>
<li>Biarkan <b>kering</b>, lalu bersihkan sisa lem dan biji yang berserakan.</li></ol>
<div class="ingat">Karya yang bagus itu: <b>rapi</b> (tidak keluar garis), <b>bersih</b> (lem tidak belepotan), <b>rapat</b> (tidak banyak celah), dan <b>kreatif</b> (warna biji dipilih dengan bagus).</div>`);

m.bab("cek", "Daftar Cek Latihan Praktik", `
<p>Centang setiap langkah yang sudah kamu lakukan saat berlatih di rumah bersama Ayah atau Ibu.</p>
<div class="cek-praktik" id="cekPraktik">
${["Menyiapkan sketsa gambar (matahari, kupu-kupu, atau bunga)","Menyiapkan biji-bijian kering berbagai warna","Menyiapkan lem dan kuas kecil","Memilih biji yang warnanya cocok untuk tiap bagian gambar","Mengoleskan lem sedikit demi sedikit","Menempel biji mulai dari garis tepi","Biji ditempel rapat, tidak banyak celah","Tidak ada biji yang keluar dari garis","Lem tidak belepotan, kertas tetap bersih","Merapikan meja dan membuang sisa biji setelah selesai"].map((t, i) => `<label><input type="checkbox" data-cek="${i}"> ${t}</label>`).join("")}
</div>`);

/* ================= LATIHAN ================= */
m.pg("A1","kolase","Karya seni yang dibuat dengan cara menempelkan bahan pada gambar disebut ….",["kolase","lukisan","patung","anyaman"],"Kolase = menempel.");
m.pg("A1","kolase","Teknik membuat kolase adalah ….",["menempel","menggunting saja","mewarnai dengan krayon","melipat"],"Menempel.");
m.pg("A2","kolase","Bahan yang dipakai pada kolase biji-bijian adalah ….",["kacang hijau dan jagung","batu dan pasir basah","kain dan benang","plastik dan kaleng"],"Biji-bijian.");
m.pg("A2","kolase","Yang termasuk biji-bijian adalah ….",["kacang merah","daun kering","kertas","kapas"],"Kacang merah = biji.");
m.pg("A3","kolase","Alat untuk merekatkan biji pada kertas adalah ….",["lem","gunting","penggaris","penghapus"],"Lem.");
m.pg("A3","kolase","Agar lem rata dan tidak belepotan, kita menggunakan ….",["kuas kecil atau lidi","sendok besar","tangan basah","sapu"],"Kuas kecil.");
m.pg("A4","kolase","Untuk bagian matahari yang berwarna kuning, biji yang cocok adalah ….",["jagung","kacang hijau","ketan hitam","kacang merah"],"Jagung kuning.");
m.pg("A4","kolase","Untuk bagian daun yang berwarna hijau, biji yang cocok adalah ….",["kacang hijau","jagung","beras","kacang merah"],"Kacang hijau.");
m.pg("A5","kolase","Menempel biji sebaiknya dimulai dari ….",["garis tepi gambar","luar kertas","mana saja asal cepat","tengah lalu keluar garis"],"Mulai dari tepi.");
m.pg("A5","kolase","Lem dioleskan dengan cara ….",["sedikit-sedikit per bagian","sekaligus seluruh kertas","sebanyak-banyaknya","di atas biji"],"Sedikit-sedikit.");
m.pg("A6","kolase","Ciri kolase yang bagus adalah ….",["rapi, bersih, dan rapat","biji keluar garis","lem belepotan","banyak celah"],"Rapi, bersih, rapat.");
m.pg("A6","kolase","Setelah kolase selesai ditempel, sebaiknya ….",["dibiarkan sampai kering","langsung dilipat","dicuci dengan air","diinjak"],"Dibiarkan kering.");
m.is("B1","kolase","Kolase dibuat dengan cara ….",["menempel","ditempel","tempel"],"Menempel.");
m.is("B2","kolase","Alat untuk merekatkan biji pada kertas adalah ….",["lem"],"Lem.");
m.is("B3","kolase","Biji yang berwarna kuning dan cocok untuk matahari adalah biji ….",["jagung"],"Jagung.");
})();
