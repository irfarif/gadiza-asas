(() => {
const m = mapel("pancasila", { nama: "Pendidikan Pancasila", ikon: "🦅", warna: "#be123c" });

const SILA = [
  ["Ketuhanan Yang Maha Esa", "⭐", "bintang", "rajin beribadah, menghormati teman yang berbeda agama"],
  ["Kemanusiaan yang Adil dan Beradab", "⛓️", "rantai", "saling menyayangi, menolong teman yang kesusahan"],
  ["Persatuan Indonesia", "🌳", "pohon beringin", "bermain dengan semua teman tanpa membeda-bedakan, cinta tanah air"],
  ["Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", "🐃", "kepala banteng", "musyawarah saat memilih ketua kelas, menghargai pendapat teman"],
  ["Keadilan Sosial bagi Seluruh Rakyat Indonesia", "🌾", "padi dan kapas", "berbagi dengan adil, tidak serakah, suka menabung"],
];
const URUT = ["pertama","kedua","ketiga","keempat","kelima"];

/* ================= RANGKUMAN ================= */
m.bab("aturan", "Aku Patuh Aturan di Rumah", `
<p><b>Aturan</b> adalah petunjuk tentang apa yang <b>boleh</b> dan <b>tidak boleh</b> dilakukan. Di rumah juga ada aturan yang dibuat <b>orang tua</b>.</p>
<h3>Contoh aturan di rumah</h3>
<ul><li>Bangun tidur, <b>merapikan tempat tidur</b> sendiri.</li>
<li>Salat tepat waktu.</li>
<li>Mengucapkan <b>salam</b> saat masuk dan keluar rumah.</li>
<li>Saat ada <b>tamu</b>, bersikap sopan dan tidak berlarian.</li>
<li>Membantu orang tua: menyapu, mencuci piring sendiri, menyiram tanaman.</li>
<li>Menaruh barang di tempatnya, belajar pada jam belajar.</li></ul>
<h3>Manfaat patuh aturan</h3>
<ul><li>Rumah menjadi <b>tertib, rapi, dan nyaman</b>.</li><li>Keluarga hidup rukun.</li><li>Kita menjadi anak yang <b>disiplin</b> dan disayang orang tua.</li></ul>`);

m.bab("pancasila", "Lambang, Sila, dan Makna Pancasila", `
<ul><li><b>Pancasila</b> adalah <b>dasar negara</b> Indonesia. Panca = lima, sila = dasar.</li>
<li>Lambang negara Indonesia adalah <b>Garuda Pancasila</b> 🦅.</li>
<li>Semboyan pada pita yang dicengkeram Garuda: <b>Bhinneka Tunggal Ika</b>, artinya <b>berbeda-beda tetapi tetap satu</b>.</li>
<li>Pancasila lahir pada <b>1 Juni 1945</b>.</li></ul>
<table><tr><th>Sila</th><th>Bunyi</th><th>Lambang</th><th>Contoh pengamalan</th></tr>
${SILA.map((s, i) => `<tr><td>${i + 1}</td><td><b>${s[0]}</b></td><td>${s[1]} ${s[2]}</td><td>${s[3]}</td></tr>`).join("")}</table>`);

m.bab("pahlawan", "Pahlawan Nasional dan Perumus Pancasila", `
<p><b>Pahlawan</b> adalah orang yang berjuang dengan berani untuk bangsa dan negara.</p>
<table><tr><th>Tokoh</th><th>Jasanya</th></tr>
<tr><td><b>R.A. Kartini</b></td><td>Dari Jepara. Memperjuangkan agar <b>perempuan boleh bersekolah</b> (emansipasi). Hari Kartini diperingati tiap <b>21 April</b>. Bukunya: <i>Habis Gelap Terbitlah Terang</i>.</td></tr>
<tr><td><b>Sultan Hasanuddin</b></td><td>Raja Gowa dari <b>Sulawesi Selatan</b>. Melawan penjajah Belanda. Dijuluki <b>Ayam Jantan dari Timur</b>.</td></tr>
<tr><td><b>Cut Nyak Dien</b></td><td>Pahlawan <b>perempuan dari Aceh</b> yang berperang melawan Belanda.</td></tr>
<tr><td><b>Ir. Soekarno</b></td><td>Perumus Pancasila, menyampaikan pidato <b>1 Juni 1945</b>. <b>Presiden pertama</b> Indonesia dan proklamator.</td></tr>
<tr><td><b>Mr. Moh. Yamin</b></td><td>Perumus Pancasila, menyampaikan usulan dasar negara pada <b>29 Mei 1945</b>.</td></tr>
<tr><td><b>Mr. Soepomo</b></td><td>Perumus Pancasila, menyampaikan usulan dasar negara pada <b>31 Mei 1945</b>.</td></tr></table>
<h3>Cara menghargai jasa pahlawan</h3>
<ul><li>Rajin belajar.</li><li>Mengikuti upacara bendera dengan tertib.</li><li>Mendoakan para pahlawan.</li><li>Mencintai tanah air dan rukun dengan teman.</li></ul>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","aturan","Bangun tidur, sebaiknya kita ….",["merapikan tempat tidur sendiri","langsung bermain","tidur lagi","membiarkan kasur berantakan"],"Merapikan tempat tidur.");
m.pg("A1","aturan","Aturan di rumah dibuat oleh ….",["orang tua","teman","guru","tetangga"],"Orang tua.");
m.pg("A2","aturan","Saat ada tamu di rumah, sikap kita adalah ….",["bersalaman dan bersikap sopan","berlarian di ruang tamu","berteriak-teriak","mengintip sambil tertawa"],"Sopan kepada tamu.");
m.pg("A2","aturan","Saat masuk rumah, kita mengucapkan ….",["salam","selamat tinggal","terima kasih","maaf"],"Assalamu'alaikum.");
m.pg("A3","aturan","Contoh membantu orang tua di rumah adalah ….",["mencuci piring sendiri setelah makan","menonton TV seharian","mengotori lantai","bermain terus"],"Membantu orang tua.");
m.pg("A3","aturan","Ibu sedang menyapu. Sikap yang baik adalah ….",["membantu ibu","bermain di dalam rumah","mengotori lantai lagi","pura-pura tidur"],"Membantu ibu.");
m.pg("A4","aturan","Manfaat mematuhi aturan di rumah adalah ….",["rumah menjadi tertib dan nyaman","rumah menjadi berantakan","sering bertengkar","dimarahi orang tua"],"Tertib dan nyaman.");
m.pg("A4","aturan","Anak yang selalu mematuhi aturan disebut anak yang ….",["disiplin","malas","nakal","sombong"],"Disiplin.");
m.pg("A5","pancasila","Dasar negara Indonesia adalah ….",["Pancasila","Garuda","Bhinneka Tunggal Ika","Merah Putih"],"Dasar negara = Pancasila.");
m.pg("A5","pancasila","Pancasila terdiri atas … sila.",["5","3","4","6"],"Panca = lima.");
m.pg("A6","pancasila","Lambang negara Indonesia adalah ….",["Garuda Pancasila","bendera Merah Putih","pohon beringin","burung merpati"],"Garuda Pancasila.");
m.pg("A6","pancasila","Burung yang menjadi lambang negara Indonesia adalah burung ….",["garuda","merpati","elang jawa","cendrawasih"],"Garuda.");
m.pg("A7","pancasila","Semboyan negara Indonesia adalah ….",["Bhinneka Tunggal Ika","Garuda Pancasila","Tut Wuri Handayani","Merdeka"],"Bhinneka Tunggal Ika.");
m.pg("A7","pancasila","Bhinneka Tunggal Ika artinya ….",["berbeda-beda tetapi tetap satu","bersatu kita teguh","sama-sama berbeda","satu untuk semua"],"Berbeda-beda tetapi tetap satu.");
SILA.forEach((s, i) => m.pg("A8","pancasila",`Bunyi sila ${URUT[i]} Pancasila adalah ….`,[s[0], ...SILA.filter((_, j) => j !== i).slice(0, 3).map(x => x[0])],`Sila ${i + 1}: ${s[0]}.`));
SILA.forEach((s, i) => m.pg("A9","pancasila",`Lambang sila ${URUT[i]} Pancasila adalah ….`,[s[2], ...SILA.filter((_, j) => j !== i).slice(1, 4).map(x => x[2])],`Sila ${i + 1}: ${s[2]}.`));
SILA.forEach((s, i) => m.pg("A10","pancasila",`<span class="emoji-besar">${s[1]}</span><br>Lambang ${s[2]} terdapat pada sila ke- ….`,[String(i + 1), ...[1,2,3,4,5].filter(x => x !== i + 1).slice(0, 3).map(String)],`${s[2]} = sila ke-${i + 1}.`));
m.pg("A11","pancasila","Rajin salat dan berdoa merupakan pengamalan sila ke- ….",["1","2","3","5"],"Sila 1: Ketuhanan.");
m.pg("A11","pancasila","Menghormati teman yang berbeda agama saat beribadah adalah pengamalan sila ke- ….",["1","3","4","5"],"Sila 1.");
m.pg("A12","pancasila","Menolong teman yang jatuh merupakan pengamalan sila ke- ….",["2","1","4","5"],"Sila 2: Kemanusiaan.");
m.pg("A12","pancasila","Bermain dengan semua teman tanpa membeda-bedakan merupakan pengamalan sila ke- ….",["3","1","2","5"],"Sila 3: Persatuan.");
m.pg("A13","pancasila","Memilih ketua kelas dengan musyawarah merupakan pengamalan sila ke- ….",["4","2","3","5"],"Sila 4: Kerakyatan/musyawarah.");
m.pg("A13","pancasila","Membagi kue dengan adil kepada adik merupakan pengamalan sila ke- ….",["5","1","3","4"],"Sila 5: Keadilan sosial.");
m.pg("A14","pancasila","Hari lahir Pancasila diperingati setiap tanggal ….",["1 Juni","17 Agustus","21 April","10 November"],"1 Juni.");
m.pg("A14","pancasila","Semboyan Bhinneka Tunggal Ika tertulis pada … yang dicengkeram Garuda.",["pita","perisai","sayap","ekor"],"Pita.");
m.pg("A15","pahlawan","Pahlawan perempuan yang memperjuangkan agar perempuan boleh bersekolah adalah ….",["R.A. Kartini","Cut Nyak Dien","Sultan Hasanuddin","Ir. Soekarno"],"R.A. Kartini.");
m.pg("A15","pahlawan","R.A. Kartini berasal dari ….",["Jepara","Aceh","Makassar","Bandung"],"Jepara, Jawa Tengah.");
m.pg("A16","pahlawan","Hari Kartini diperingati setiap tanggal ….",["21 April","1 Juni","17 Agustus","10 November"],"21 April.");
m.pg("A16","pahlawan","Buku kumpulan surat R.A. Kartini berjudul ….",["Habis Gelap Terbitlah Terang","Bhinneka Tunggal Ika","Indonesia Raya","Malin Kundang"],"Habis Gelap Terbitlah Terang.");
m.pg("A17","pahlawan","Sultan Hasanuddin dijuluki ….",["Ayam Jantan dari Timur","Singa dari Barat","Harimau Sumatra","Elang dari Jawa"],"Ayam Jantan dari Timur.");
m.pg("A17","pahlawan","Pahlawan yang dijuluki Ayam Jantan dari Timur adalah ….",["Sultan Hasanuddin","Cut Nyak Dien","R.A. Kartini","Mr. Soepomo"],"Sultan Hasanuddin.");
m.pg("A18","pahlawan","Cut Nyak Dien adalah pahlawan perempuan dari ….",["Aceh","Jepara","Makassar","Papua"],"Aceh.");
m.pg("A18","pahlawan","Pahlawan perempuan dari Aceh yang berperang melawan Belanda adalah ….",["Cut Nyak Dien","R.A. Kartini","Dewi Sartika","Sultan Hasanuddin"],"Cut Nyak Dien.");
m.pg("A19","pahlawan","Tokoh perumus Pancasila yang menjadi presiden pertama Indonesia adalah ….",["Ir. Soekarno","Mr. Soepomo","Moh. Yamin","Sultan Hasanuddin"],"Ir. Soekarno.");
m.pg("A19","pahlawan","Berikut yang termasuk tokoh perumus Pancasila adalah ….",["Moh. Yamin, Mr. Soepomo, dan Ir. Soekarno","R.A. Kartini dan Cut Nyak Dien","Sultan Hasanuddin dan Cut Nyak Dien","Kartini dan Hasanuddin"],"Yamin, Soepomo, Soekarno.");
m.pg("A19","pahlawan","Ir. Soekarno menyampaikan usulan Pancasila pada tanggal ….",["1 Juni 1945","29 Mei 1945","31 Mei 1945","17 Agustus 1945"],"1 Juni 1945.");
m.pg("A20","pahlawan","Cara menghargai jasa pahlawan adalah ….",["rajin belajar dan mengikuti upacara dengan tertib","bermain saat upacara","malas belajar","mencoret-coret buku"],"Rajin belajar, upacara tertib.");
m.pg("A20","pahlawan","Saat upacara bendera, sikap kita adalah ….",["berdiri tegak dan tertib","mengobrol dengan teman","duduk-duduk","bercanda"],"Tertib.");

/* ================= ISIAN ================= */
m.is("B1","aturan","Aturan di rumah dibuat oleh ….",["orang tua","ayah dan ibu","ayah ibu","bapak ibu"],"Orang tua.");
m.is("B1","aturan","Bangun tidur, kita merapikan tempat ….",["tidur"],"Tempat tidur.");
m.is("B2","aturan","Mematuhi aturan membuat rumah menjadi … dan nyaman.",["tertib","rapi","bersih","aman"],"Tertib.");
m.is("B2","aturan","Saat masuk rumah, kita mengucapkan ….",["salam","assalamualaikum","assalamu alaikum"],"Salam.");
m.is("B3","pancasila","Dasar negara Indonesia adalah ….",["pancasila"],"Pancasila.");
m.is("B3","pancasila","Pancasila terdiri atas … sila.",["5","lima"],"5 sila.");
m.is("B4","pancasila","Lambang negara Indonesia adalah Garuda ….",["pancasila"],"Garuda Pancasila.");
m.is("B4","pancasila","Semboyan negara Indonesia adalah Bhinneka Tunggal ….",["ika"],"Bhinneka Tunggal Ika.");
m.is("B5","pancasila","Lambang sila pertama adalah ….",["bintang"],"Bintang.");
m.is("B5","pancasila","Lambang sila ketiga adalah pohon ….",["beringin"],"Pohon beringin.");
m.is("B6","pancasila","Lambang sila kedua adalah ….",["rantai"],"Rantai.");
m.is("B6","pancasila","Lambang sila keempat adalah kepala ….",["banteng"],"Kepala banteng.");
m.is("B7","pahlawan","Pahlawan yang memperjuangkan pendidikan perempuan adalah R.A. ….",["kartini"],"R.A. Kartini.");
m.is("B7","pahlawan","Hari Kartini diperingati setiap tanggal 21 ….",["april"],"21 April.");
m.is("B8","pahlawan","Sultan Hasanuddin dijuluki Ayam Jantan dari ….",["timur"],"Timur.");
m.is("B8","pahlawan","Cut Nyak Dien adalah pahlawan perempuan dari ….",["aceh"],"Aceh.");
m.is("B9","pahlawan","Presiden pertama Indonesia adalah Ir. ….",["soekarno","sukarno"],"Ir. Soekarno.");
m.is("B9","pahlawan","Hari lahir Pancasila diperingati setiap tanggal 1 ….",["juni"],"1 Juni.");
m.is("B10","pancasila","Lambang sila kelima adalah padi dan ….",["kapas"],"Padi dan kapas.");
m.is("B10","pancasila","Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap ….",["satu","satu jua"],"Tetap satu.");
})();
