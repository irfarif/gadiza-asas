(() => {
const m = mapel("quran", { nama: "Al-Qur’an Hadis", ikon: "📖", warna: "#15803d" });
const ar = t => `<span class="ar">${t}</span>`;
const arb = t => `<span class="ar ar-blok">${t}</span>`;

const LH = ["تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ","مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ","سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ","وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ","فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ"];
const LHA = ["Binasalah kedua tangan Abu Lahab dan benar-benar binasa dia.","Tidaklah berguna baginya hartanya dan apa yang dia usahakan.","Kelak dia akan masuk ke dalam api yang bergejolak.","Dan (begitu pula) istrinya, pembawa kayu bakar.","Di lehernya ada tali dari sabut."];
const NS = ["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ","وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا","فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا"];
const NSA = ["Apabila telah datang pertolongan Allah dan kemenangan,","dan engkau melihat manusia berbondong-bondong masuk agama Allah,","maka bertasbihlah dengan memuji Tuhanmu dan mohonlah ampun kepada-Nya. Sungguh, Dia Maha Penerima tobat."];
const tabelSurah = (A, T) => `<table>${A.map((a, i) => `<tr><td style="width:2.5em">${i + 1}</td><td style="text-align:right">${ar(a)}</td><td>${T[i]}</td></tr>`).join("")}</table>`;

/* ================= RANGKUMAN ================= */
m.bab("lahab", "QS. Al-Lahab", `
<p><b>Surah Al-Lahab</b> adalah surah ke-<b>111</b> dalam Al-Qur’an. Jumlah ayatnya <b>5 ayat</b>, termasuk surah <b>Makkiyah</b> (turun di Makkah).</p>
<p>Al-Lahab artinya <b>gejolak api</b>. Nama lainnya adalah surah <b>Al-Masad</b>, artinya <b>tali dari sabut</b>.</p>
${tabelSurah(LH, LHA)}
<h3>Kisah Abu Lahab</h3>
<ul><li>Abu Lahab adalah <b>paman Nabi Muhammad saw.</b> yang sangat <b>memusuhi</b> dakwah Nabi.</li>
<li>Istrinya bernama <b>Ummu Jamil</b>. Ia suka menaruh <b>duri dan kayu</b> di jalan yang dilewati Nabi, sehingga disebut <b>pembawa kayu bakar</b>.</li>
<li>Harta Abu Lahab <b>tidak dapat menolongnya</b> dari azab Allah.</li></ul>
<div class="ingat">Pelajaran: jangan memusuhi orang yang mengajak kepada kebaikan. Harta tidak bisa menolong orang yang durhaka kepada Allah.</div>`);

m.bab("nasr", "QS. An-Nasr", `
<p><b>Surah An-Nasr</b> adalah surah ke-<b>110</b>. Jumlah ayatnya <b>3 ayat</b>, termasuk surah <b>Madaniyah</b> (turun di Madinah).</p>
<p>An-Nasr artinya <b>pertolongan</b>.</p>
${tabelSurah(NS, NSA)}
<h3>Isi kandungan</h3>
<ul><li>Allah memberi <b>pertolongan dan kemenangan</b> kepada Nabi Muhammad saw. (Fathu Makkah).</li>
<li>Banyak orang <b>berbondong-bondong masuk Islam</b>.</li>
<li>Perintah untuk <b>bertasbih</b> (Subhanallah), <b>memuji Allah</b>, dan <b>beristighfar</b> (Astaghfirullah).</li></ul>
<div class="ingat">Ketika mendapat kemenangan atau nikmat, kita harus bersyukur, bertasbih, dan beristighfar, bukan sombong.</div>`);

m.bab("tajwid", "Tajwid: Alif Lam Qomariyah dan Syamsiyah", `
<p>Alif lam (${ar("ال")}) dibaca dengan dua cara, tergantung huruf sesudahnya.</p>
<h3>1. Alif Lam Qomariyah</h3>
<p>Lam dibaca <b>jelas</b> (izhar). Lam-nya ber-<b>sukun</b> ${ar("لْ")}.</p>
<p>Contoh: ${ar("اَلْقَمَرُ")} (al-qamaru), ${ar("اَلْحَمْدُ")} (al-hamdu), ${ar("اَلْفَتْحُ")} (al-fathu), ${ar("اَلْكِتَابُ")} (al-kitabu)</p>
<p>Hurufnya ada 14: ${ar("ا ب غ ح ج ك و خ ف ع ق ي م ه")}</p>
<h3>2. Alif Lam Syamsiyah</h3>
<p>Lam <b>tidak dibaca</b> (lebur/idgham). Huruf sesudahnya ber-<b>tasydid</b> ${ar("ـّـ")}.</p>
<p>Contoh: ${ar("اَلشَّمْسُ")} (asy-syamsu), ${ar("اَلنَّاسُ")} (an-nasu), ${ar("اَلرَّحْمٰنُ")} (ar-rahmanu), ${ar("اَلصَّلَاةُ")} (ash-shalatu)</p>
<p>Hurufnya ada 14: ${ar("ت ث د ذ ر ز س ش ص ض ط ظ ل ن")}</p>
<div class="ingat"><b>Qomariyah</b> = lam berbunyi, ada <b>sukun</b> di lam (seperti bulan 🌙, qamar).<br><b>Syamsiyah</b> = lam tidak berbunyi, ada <b>tasydid</b> di huruf berikutnya (seperti matahari ☀️, syams).</div>`);

/* ================= PILIHAN GANDA ================= */
m.pg("A1","lahab","Surah Al-Lahab adalah surah ke- … dalam Al-Qur’an.",["111","110","112","114"],"Al-Lahab surah ke-111.");
m.pg("A1","lahab","Surah ke-111 dalam Al-Qur’an adalah surah ….",["Al-Lahab","An-Nasr","Al-Ikhlas","Al-Falaq"],"111 = Al-Lahab.");
m.pg("A2","lahab","Jumlah ayat surah Al-Lahab ada … ayat.",["5","3","4","6"],"5 ayat.");
m.pg("A2","lahab","Surah Al-Lahab terdiri atas ….",["5 ayat","3 ayat","7 ayat","8 ayat"],"5 ayat.");
m.pg("A3","lahab","Nama lain surah Al-Lahab adalah surah ….",["Al-Masad","An-Nasr","Al-Kautsar","Al-Ikhlas"],"Nama lain: Al-Masad.");
m.pg("A3","lahab","Al-Masad artinya ….",["tali dari sabut","pertolongan","gejolak api","kemenangan"],"Masad = sabut.");
m.pg("A4","lahab","Al-Lahab artinya ….",["gejolak api","pertolongan","bulan","manusia"],"Lahab = gejolak api.");
m.pg("A4","lahab","Surah Al-Lahab termasuk surah ….",["Makkiyah","Madaniyah","Qomariyah","Syamsiyah"],"Turun di Makkah.");
m.pg("A5","lahab","Abu Lahab adalah … Nabi Muhammad saw.",["paman","kakek","sepupu","sahabat"],"Abu Lahab paman Nabi.");
m.pg("A5","lahab","Sikap Abu Lahab kepada Nabi Muhammad saw. adalah ….",["memusuhi dakwah Nabi","membela Nabi","menolong Nabi","mengikuti Nabi"],"Abu Lahab memusuhi Nabi.");
m.pg("A6","lahab","Istri Abu Lahab dalam surah Al-Lahab disebut sebagai ….",["pembawa kayu bakar","pembawa air","penjual kurma","penolong Nabi"],"Hammalatal hathab = pembawa kayu bakar.");
m.pg("A6","lahab","Istri Abu Lahab suka menaruh … di jalan yang dilewati Nabi.",["duri dan kayu","bunga","makanan","air"],"Duri dan kayu.");
m.pg("A7","nasr","An-Nasr artinya ….",["pertolongan","gejolak api","tali sabut","manusia"],"Nasr = pertolongan.");
m.pg("A7","nasr","Surah yang artinya pertolongan adalah ….",["An-Nasr","Al-Lahab","Al-Masad","An-Nas"],"An-Nasr.");
m.pg("A8","nasr","Jumlah ayat surah An-Nasr ada … ayat.",["3","5","4","6"],"3 ayat.");
m.pg("A8","nasr","Surah An-Nasr adalah surah ke- ….",["110","111","112","109"],"Surah ke-110.");
m.pg("A9","nasr","Surah An-Nasr termasuk surah Madaniyah, artinya diturunkan di ….",["Madinah","Makkah","Mesir","Yaman"],"Madaniyah = Madinah.");
m.pg("A9","nasr","Surah An-Nasr termasuk golongan surah ….",["Madaniyah","Makkiyah","Qomariyah","Syamsiyah"],"Madaniyah.");
m.pg("A10","nasr","Dalam surah An-Nasr, Allah memerintahkan kita untuk ….",["bertasbih dan beristighfar","berperang","berdagang","tidur"],"Tasbih dan istighfar (ayat 3).");
m.pg("A10","nasr","Bacaan istighfar adalah ….",["Astaghfirullah","Subhanallah","Alhamdulillah","Allahu Akbar"],"Istighfar = Astaghfirullah.");
m.pg("A10","nasr","Bacaan tasbih adalah ….",["Subhanallah","Astaghfirullah","Bismillah","Insyaallah"],"Tasbih = Subhanallah.");
m.pg("A11","tajwid","Alif lam yang dibaca jelas disebut alif lam ….",["qomariyah","syamsiyah","mad","ghunnah"],"Dibaca jelas = qomariyah.");
m.pg("A11","tajwid","Alif lam qomariyah dibaca ….",["jelas (izhar)","lebur (idgham)","dengung","panjang"],"Qomariyah = izhar.");
m.pg("A12","tajwid","Alif lam yang tidak dibaca (lebur) disebut alif lam ….",["syamsiyah","qomariyah","sukun","tanwin"],"Lebur = syamsiyah.");
m.pg("A12","tajwid","Alif lam syamsiyah dibaca ….",["lebur (idgham)","jelas (izhar)","pendek","berhenti"],"Syamsiyah = idgham.");
m.pg("A13","tajwid","Tanda alif lam qomariyah adalah lam-nya berharakat ….",["sukun","tasydid","fathah","kasrah"],"Lam sukun → qomariyah.");
m.pg("A13","tajwid","Tanda alif lam syamsiyah adalah huruf sesudah lam berharakat ….",["tasydid","sukun","dammah","tanwin"],"Ada tasydid → syamsiyah.");
m.pg("A14","tajwid",`Lafal ${ar("اَلْقَمَرُ")} termasuk bacaan alif lam ….`,["qomariyah","syamsiyah","idgham","ikhfa"],"Ada lam sukun → qomariyah.");
m.pg("A14","tajwid",`Lafal ${ar("اَلْحَمْدُ")} dibaca ….`,["al-hamdu (qomariyah)","ah-hamdu (syamsiyah)","hamdu tanpa al","al-hamdun"],"Qomariyah, lam dibaca jelas.");
m.pg("A15","tajwid",`Lafal ${ar("اَلشَّمْسُ")} termasuk bacaan alif lam ….`,["syamsiyah","qomariyah","izhar","mad"],"Ada tasydid → syamsiyah.");
m.pg("A15","tajwid",`Lafal ${ar("اَلنَّاسُ")} dibaca ….`,["an-nasu","al-nasu","al-naasu dengan lam jelas","nasu"],"Syamsiyah: lam lebur → an-nasu.");
m.pg("A16","tajwid","Contoh bacaan alif lam qomariyah adalah ….",[ar("اَلْكِتَابُ"),ar("اَلشَّمْسُ"),ar("اَلنَّاسُ"),ar("اَلرَّحْمٰنُ")],"Al-kitabu, lam sukun.");
m.pg("A16","tajwid","Contoh bacaan alif lam syamsiyah adalah ….",[ar("اَلرَّحْمٰنُ"),ar("اَلْقَمَرُ"),ar("اَلْحَمْدُ"),ar("اَلْكِتَابُ")],"Ar-rahmanu, ada tasydid.");
m.pg("A17","tajwid",`Dalam surah An-Nasr terdapat lafal ${ar("وَالْفَتْحُ")}. Bacaan alif lam pada lafal ini adalah ….`,["qomariyah","syamsiyah","idgham","ghunnah"],"Al-fathu, lam sukun → qomariyah.");
m.pg("A17","tajwid",`Dalam surah An-Nasr terdapat lafal ${ar("النَّاسَ")}. Bacaan alif lam pada lafal ini adalah ….`,["syamsiyah","qomariyah","izhar","mad thabi'i"],"An-nasa, ada tasydid → syamsiyah.");
m.pg("A18","nasr",`Lanjutan ayat ${ar("إِذَا جَاءَ نَصْرُ اللَّهِ")} adalah ….`,[ar("وَالْفَتْحُ"),ar("أَفْوَاجًا"),ar("وَتَبَّ"),ar("وَمَا كَسَبَ")],"Idzaa jaa-a nashrullaahi wal fat-h.");
m.pg("A18","nasr",`Ayat pertama surah An-Nasr adalah ….`,[ar(NS[0]),ar(LH[0]),ar(NS[2]),ar(LH[3])],"Ayat 1 An-Nasr.");
m.pg("A18","nasr",`${ar("وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا")} adalah surah An-Nasr ayat ke- ….`,["2","1","3","4"],"Ayat 2.");
m.pg("A19","lahab",`Lanjutan ayat ${ar("تَبَّتْ يَدَا أَبِي لَهَبٍ")} adalah ….`,[ar("وَتَبَّ"),ar("وَالْفَتْحُ"),ar("أَفْوَاجًا"),ar("تَوَّابًا")],"Tabbat yadaa abii lahabiw wa tabb.");
m.pg("A19","lahab",`Ayat ${ar("وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ")} adalah surah Al-Lahab ayat ke- ….`,["4","2","3","5"],"Ayat 4.");
m.pg("A19","lahab",`Ayat terakhir surah Al-Lahab adalah ….`,[ar(LH[4]),ar(LH[0]),ar(LH[2]),ar(NS[2])],"Ayat 5: fii jiidihaa hablum mim masad.");
m.pg("A20","tajwid","Jika setelah alif lam ada huruf ق (qaf), bacaannya adalah ….",["qomariyah","syamsiyah","idgham","ikhfa"],"Qaf huruf qomariyah.");
m.pg("A20","tajwid","Jika setelah alif lam ada huruf ش (syin), bacaannya adalah ….",["syamsiyah","qomariyah","izhar","qalqalah"],"Syin huruf syamsiyah.");

/* ================= ISIAN ================= */
m.is("B1","lahab","Surah Al-Lahab terdiri atas … ayat.",["5","lima"],"5 ayat.");
m.is("B1","lahab","Surah Al-Lahab adalah surah ke- ….",["111","seratus sebelas"],"111.");
m.is("B2","lahab","Nama lain surah Al-Lahab adalah surah Al- ….",["masad","al masad"],"Al-Masad.");
m.is("B2","lahab","Abu Lahab adalah … Nabi Muhammad saw.",["paman"],"Paman.");
m.is("B3","nasr","An-Nasr artinya ….",["pertolongan"],"Pertolongan.");
m.is("B3","nasr","Surah An-Nasr terdiri atas … ayat.",["3","tiga"],"3 ayat.");
m.is("B4","nasr","Surah An-Nasr termasuk golongan surah ….",["madaniyah","madaniyyah"],"Madaniyah.");
m.is("B4","nasr","Bacaan istighfar adalah Astagh ….",["firullah","astaghfirullah"],"Astaghfirullah.");
m.is("B5","tajwid","Alif lam yang dibaca jelas disebut alif lam ….",["qomariyah","qamariyah","qomariah"],"Qomariyah.");
m.is("B5","tajwid","Alif lam yang dibaca lebur disebut alif lam ….",["syamsiyah","syamsiah","syamsiyyah"],"Syamsiyah.");
m.is("B6","tajwid","Pada alif lam qomariyah, huruf lam berharakat ….",["sukun","mati"],"Sukun.");
m.is("B6","tajwid","Pada alif lam syamsiyah, huruf sesudah lam berharakat ….",["tasydid","syaddah","tasdid"],"Tasydid.");
m.is("B7","tajwid",`Lafal ${ar("اَلشَّمْسُ")} termasuk bacaan alif lam ….`,["syamsiyah","syamsiah","syamsiyyah"],"Syamsiyah.");
m.is("B7","tajwid",`Lafal ${ar("اَلْقَمَرُ")} termasuk bacaan alif lam ….`,["qomariyah","qamariyah","qomariah"],"Qomariyah.");
m.is("B8","tajwid","Alif lam qomariyah disebut juga bacaan iz ….",["har","izhar","idhar"],"Izhar.");
m.is("B8","tajwid","Alif lam syamsiyah disebut juga bacaan id ….",["gham","idgham","idgam"],"Idgham.");
m.is("B9","nasr","Dalam surah An-Nasr, kita diperintahkan bertasbih dan ber ….",["istighfar","istigfar"],"Beristighfar.");
m.is("B9","nasr","Bacaan tasbih adalah Subhan ….",["allah","subhanallah"],"Subhanallah.");
m.is("B10","lahab","Istri Abu Lahab disebut sebagai pembawa kayu ….",["bakar"],"Kayu bakar.");
m.is("B10","lahab","Surah Al-Lahab termasuk golongan surah ….",["makkiyah","makiyah","makkiyyah"],"Makkiyah.");
})();
