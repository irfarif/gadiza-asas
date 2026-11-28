(() => {
const m = mapel("sunda", { nama: "Basa Sunda", ikon: "🎋", warna: "#65a30d" });

/* ================= RANGKUMAN ================= */
m.bab("rasa", "Perasaan (Kaanjeuran)", `
<p>Rupa-rupa perasaan dina basa Sunda (macam-macam perasaan):</p>
<table><tr><th>Basa Sunda</th><th>Artina</th><th>Conto kajadian</th></tr>
<tr><td>😊 <b>bungah</b></td><td>senang</td><td>meunang hadiah, jadi <b>juara</b></td></tr>
<tr><td>😢 <b>sedih</b> / <b>sesah</b></td><td>sedih</td><td>ucing leungit, cocooan ruksak</td></tr>
<tr><td>😠 <b>ambek</b></td><td>marah</td><td>dipoyok (diejek) babaturan</td></tr>
<tr><td>😨 <b>sieun</b></td><td>takut</td><td>aya gelap, aya sora gelap (petir)</td></tr>
<tr><td>😲 <b>reuwas</b></td><td>kaget</td><td>ujug-ujug aya sora tarik</td></tr>
<tr><td>😳 <b>isin</b></td><td>malu</td><td>salah ngajawab hareupeun kelas</td></tr>
<tr><td>🤕 <b>nyeri</b></td><td>sakit</td><td><b>nyeri huntu</b> (sakit gigi), <b>labuh</b> (jatuh)</td></tr></table>
<h3>Empati ka babaturan (peduli kepada teman)</h3>
<ul><li>Lamun aya babaturan <b>gering</b> (sakit), urang <b>nganjang/ngalongok</b> (menjenguk) jeung <b>ngadoakeun</b> sangkan gancang cageur.</li>
<li>Lamun babaturan <b>labuh</b>, urang <b>nulungan</b> (menolong), ulah diseungseurikeun (ditertawakan).</li>
<li>Lamun babaturan <b>juara</b>, urang ngucapkeun <b>wilujeng</b> (selamat).</li></ul>`);

m.bab("sehat", "Ngajaga Kasehatan Diri", `
<p>Cara ngajaga kasehatan awak (cara menjaga kesehatan badan):</p>
<table><tr><th>Basa Sunda</th><th>Artina</th></tr>
<tr><td><b>Ngumbah leungeun</b> samemeh jeung sanggeus dahar</td><td>Cuci tangan sebelum dan sesudah makan</td></tr>
<tr><td><b>Mandi</b> sapoe dua kali</td><td>Mandi sehari dua kali</td></tr>
<tr><td><b>Gosok huntu</b> samemeh sare</td><td>Gosok gigi sebelum tidur</td></tr>
<tr><td><b>Dahar</b> sangu, sayur, lauk, jeung bubuahan</td><td>Makan nasi, sayur, lauk, dan buah</td></tr>
<tr><td><b>Olahraga</b> sangkan awak bugar</td><td>Olahraga supaya badan bugar</td></tr>
<tr><td><b>Sare</b> anu cukup, ulah begadang</td><td>Tidur yang cukup, jangan begadang</td></tr>
<tr><td>Ulah <b>jajan sambarangan</b></td><td>Jangan jajan sembarangan</td></tr></table>
<div class="ingat">Kecap penting: <b>dahar</b> = makan · <b>nginum</b> = minum · <b>sare</b> = tidur · <b>leungeun</b> = tangan · <b>huntu</b> = gigi · <b>cai</b> = air · <b>sabun</b> = sabun · <b>cageur</b> = sehat/sembuh · <b>gering</b> = sakit</div>`);

m.bab("jalan", "Ngajaga Kasalametan di Lalu Lintas", `
<ul><li><b>Meuntas</b> (menyeberang) jalan di <b>zebra cross</b>.</li>
<li>Samemeh meuntas, <b>tingali ka katuhu jeung ka kenca</b> (lihat ke kanan dan ke kiri).</li>
<li><b>Leumpang</b> (berjalan kaki) di <b>trotoar</b>, ulah di tengah jalan.</li>
<li>Ulah <b>ulin</b> (bermain) di jalan gede.</li></ul>
<h3>Lampu lalu lintas</h3>
<table><tr><td>🔴 <b>Beureum</b> (merah)</td><td><b>Eureun</b> (berhenti)</td></tr>
<tr><td>🟡 <b>Koneng</b> (kuning)</td><td><b>Ati-ati</b> / siap-siap</td></tr>
<tr><td>🟢 <b>Hejo</b> (hijau)</td><td><b>Maju</b> / leumpang (jalan)</td></tr></table>
<div class="ingat"><b>katuhu</b> = kanan · <b>kenca</b> = kiri · <b>meuntas</b> = menyeberang · <b>leumpang</b> = berjalan · <b>eureun</b> = berhenti</div>`);

m.bab("kelas", "Sikap di Kelas", `
<p>Lamun guru keur nerangkeun di kelas, sikep urang kudu:</p>
<ul><li><b>Ngadengekeun</b> (mendengarkan) kalawan anteng.</li>
<li><b>Ulah ngobrol</b> jeung babaturan.</li>
<li><b>Ulah ulin</b> atawa lulumpatan.</li>
<li>Lamun hayang nanya, <b>ngacungkeun leungeun</b> heula (mengangkat tangan dulu).</li></ul>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","rasa","Dina basa Sunda, senang teh disebut ….",["bungah","sedih","ambek","sieun"],"Senang = bungah.");
m.pg("A1","rasa","Rina meunang juara hiji. Rina ngarasa ….",["bungah","sedih","ambek","sieun"],"Juara → bungah.");
m.pg("A1","rasa","Hasan meunang hadiah ti bapa. Hasan ngarasa ….",["bungah","ambek","sieun","nyeri"],"Dapat hadiah → bungah.");
m.pg("A2","rasa","Ambek dina basa Indonesia hartina ….",["marah","senang","takut","sedih"],"Ambek = marah.");
m.pg("A2","rasa","Doni dipoyok ku babaturanana. Beungeut Doni beureum. Doni keur ….",["ambek","bungah","seuri","sare"],"Diejek → ambek.");
m.pg("A2","rasa","Sieun dina basa Indonesia hartina ….",["takut","senang","marah","malu"],"Sieun = takut.");
m.pg("A3","rasa","Adi keur nyeri huntu. Adi ngarasa ….",["nyeri","bungah","seuri","reueus"],"Sakit gigi → nyeri.");
m.pg("A3","rasa","Siti labuh tina sapedah, tuurna raheut. Siti ngarasa ….",["nyeri","bungah","ambek","isin"],"Jatuh → nyeri (sakit).");
m.pg("A3","rasa","Nyeri huntu hartina sakit ….",["gigi","perut","kepala","tangan"],"Huntu = gigi.");
m.pg("A4","sehat","Samemeh dahar, urang kudu ngumbah ….",["leungeun","suku","sirah","baju"],"Cuci tangan = ngumbah leungeun.");
m.pg("A4","sehat","Ngumbah leungeun hartina ….",["mencuci tangan","mencuci kaki","mandi","menyikat gigi"],"Ngumbah leungeun = cuci tangan.");
m.pg("A5","sehat","Dahar dina basa Indonesia hartina ….",["makan","minum","tidur","mandi"],"Dahar = makan.");
m.pg("A5","sehat","Kadaharan anu sehat nyaeta ….",["sangu, sayur, jeung bubuahan","permen jeung coklat","es jeung jajanan","kurupuk wungkul"],"Makanan sehat.");
m.pg("A6","sehat","Sangkan awak bugar, urang kudu rajin ….",["olahraga","sare beurang wae","jajan","ulin hape"],"Olahraga.");
m.pg("A6","sehat","Mandi teh sapoe … kali.",["dua","hiji","lima","sapuluh"],"Mandi dua kali sehari.");
m.pg("A7","sehat","Sangkan huntu teu ruksak, urang kudu rajin ….",["gosok huntu","dahar permen","nginum es","ulin"],"Gosok gigi.");
m.pg("A7","sehat","Gosok huntu hadena dilakukeun samemeh ….",["sare","ulin","diuk","leumpang"],"Sebelum tidur.");
m.pg("A8","sehat","Sare hartina ….",["tidur","makan","mandi","bermain"],"Sare = tidur.");
m.pg("A8","sehat","Barudak kudu sare anu cukup, ulah ….",["begadang","dahar","mandi","olahraga"],"Jangan begadang.");
m.pg("A9","jalan","Meuntas jalan anu aman nyaeta di ….",["zebra cross","tengah jalan","tikungan","tukangeun mobil"],"Zebra cross.");
m.pg("A9","jalan","Meuntas dina basa Indonesia hartina ….",["menyeberang","berjalan","berlari","berhenti"],"Meuntas = menyeberang.");
m.pg("A10","jalan","Lampu lalu lintas warna beureum hartina ….",["eureun","maju","ati-ati","lumpat"],"Beureum = eureun (berhenti).");
m.pg("A10","jalan","Beureum dina basa Indonesia hartina ….",["merah","hijau","kuning","biru"],"Beureum = merah.");
m.pg("A11","jalan","Lampu lalu lintas warna hejo hartina ….",["maju","eureun","ati-ati","balik"],"Hejo = maju (jalan).");
m.pg("A11","jalan","Hejo dina basa Indonesia hartina ….",["hijau","merah","kuning","putih"],"Hejo = hijau.");
m.pg("A12","jalan","Lampu lalu lintas warna koneng hartina ….",["ati-ati","eureun","maju","parkir"],"Koneng = ati-ati.");
m.pg("A12","jalan","Koneng dina basa Indonesia hartina ….",["kuning","merah","hijau","hitam"],"Koneng = kuning.");
m.pg("A13","jalan","Leumpang di sisi jalan gede kudu dina ….",["trotoar","tengah jalan","jalur mobil","walungan"],"Trotoar.");
m.pg("A13","jalan","Samemeh meuntas jalan, urang kudu nempo ka katuhu jeung ka ….",["kenca","luhur","handap","tukang"],"Katuhu dan kenca (kanan-kiri).");
m.pg("A14","rasa","Aya babaturan anu gering. Sikep urang anu hade nyaeta ….",["nganjang jeung ngadoakeun sangkan gancang cageur","dipoyok","diantep wae","diseungseurikeun"],"Menjenguk dan mendoakan.");
m.pg("A14","rasa","Babaturan labuh di buruan sakola. Urang kudu ….",["nulungan","nyeungseurikeun","ngantep","lumpat"],"Menolong.");
m.pg("A15","kelas","Lamun guru keur nerangkeun di kelas, urang kudu ….",["ngadengekeun kalawan anteng","ngobrol jeung babaturan","ulin","sare"],"Mendengarkan dengan tenang.");
m.pg("A15","kelas","Lamun hayang nanya ka guru, urang kudu … heula.",["ngacungkeun leungeun","ngagorowok","nangtung dina meja","kaluar kelas"],"Mengangkat tangan dulu.");
m.pg("A16","sehat","Leungeun dina basa Indonesia hartina ….",["tangan","kaki","kepala","mata"],"Leungeun = tangan.");
m.pg("A16","sehat","Huntu dina basa Indonesia hartina ….",["gigi","rambut","telinga","hidung"],"Huntu = gigi.");
m.pg("A17","sehat","Ulah jajan sambarangan, sabab bisa ngabalukarkeun ….",["gering","bungah","pinter","jangkung"],"Bisa sakit.");
m.pg("A17","sehat","Gering dina basa Indonesia hartina ….",["sakit","sehat","senang","lapar"],"Gering = sakit.");
m.pg("A18","rasa","Isin dina basa Indonesia hartina ….",["malu","marah","takut","kaget"],"Isin = malu.");
m.pg("A18","rasa","Ujug-ujug aya sora tarik pisan. Dewi ngarasa ….",["reuwas","bungah","isin","seuri"],"Kaget = reuwas.");
m.pg("A19","sehat","Nginum dina basa Indonesia hartina ….",["minum","makan","mandi","tidur"],"Nginum = minum.");
m.pg("A19","sehat","Cai anu hade diinum nyaeta cai ….",["herang anu geus asak","kotor","walungan","solokan"],"Air bersih yang sudah dimasak.");
m.pg("A20","jalan","Ulin bal di jalan gede teh ….",["bahaya","aman","alus","dianjurkeun"],"Berbahaya.");
m.pg("A20","jalan","Leumpang dina basa Indonesia hartina ….",["berjalan","berlari","berhenti","duduk"],"Leumpang = berjalan.");

/* ================= ISIAN ================= */
m.is("B1","rasa","Senang dina basa Sunda nyaeta ….",["bungah"],"Bungah.");
m.is("B1","rasa","Takut dina basa Sunda nyaeta ….",["sieun"],"Sieun.");
m.is("B2","sehat","Samemeh dahar urang kudu ngumbah ….",["leungeun"],"Leungeun (tangan).");
m.is("B2","sehat","Makan dina basa Sunda nyaeta ….",["dahar","tuang"],"Dahar.");
m.is("B3","sehat","Tidur dina basa Sunda nyaeta ….",["sare","kulem"],"Sare.");
m.is("B3","sehat","Gigi dina basa Sunda nyaeta ….",["huntu","waos"],"Huntu.");
m.is("B4","sehat","Sangkan awak bugar urang kudu rajin ….",["olahraga"],"Olahraga.");
m.is("B4","sehat","Sakit dina basa Sunda nyaeta ….",["gering","nyeri"],"Gering / nyeri.");
m.is("B5","jalan","Meuntas jalan anu aman di zebra ….",["cross","zebra cross","kros"],"Zebra cross.");
m.is("B5","jalan","Menyeberang dina basa Sunda nyaeta ….",["meuntas"],"Meuntas.");
m.is("B6","jalan","Lampu beureum hartina ….",["eureun","berhenti"],"Eureun.");
m.is("B6","jalan","Merah dina basa Sunda nyaeta ….",["beureum"],"Beureum.");
m.is("B7","jalan","Lampu hejo hartina ….",["maju","jalan","leumpang"],"Maju.");
m.is("B7","jalan","Hijau dina basa Sunda nyaeta ….",["hejo"],"Hejo.");
m.is("B8","jalan","Kuning dina basa Sunda nyaeta ….",["koneng"],"Koneng.");
m.is("B8","jalan","Leumpang di sisi jalan gede kudu dina ….",["trotoar"],"Trotoar.");
m.is("B9","rasa","Marah dina basa Sunda nyaeta ….",["ambek"],"Ambek.");
m.is("B9","rasa","Malu dina basa Sunda nyaeta ….",["isin"],"Isin.");
m.is("B10","jalan","Kanan dina basa Sunda nyaeta ….",["katuhu"],"Katuhu.");
m.is("B10","jalan","Kiri dina basa Sunda nyaeta ….",["kenca","kiwa"],"Kenca.");
})();
