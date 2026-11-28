(() => {
const m = mapel("hifdz", { nama: "Tahfidz Al-Qur’an", ikon: "🕌", warna: "#047857" });
const ar = t => `<span class="ar">${t}</span>`;
const arb = t => `<span class="ar ar-blok">${t}</span>`;

const AD = ["وَالْعَادِيَاتِ ضَبْحًا","فَالْمُورِيَاتِ قَدْحًا","فَالْمُغِيرَاتِ صُبْحًا","فَأَثَرْنَ بِهِ نَقْعًا","فَوَسَطْنَ بِهِ جَمْعًا","إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ","وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ","وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ","أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ","وَحُصِّلَ مَا فِي الصُّدُورِ","إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ"];
const ADA = ["Demi kuda perang yang berlari kencang terengah-engah,","dan kuda yang memercikkan bunga api (dengan pukulan kuku kakinya),","dan kuda yang menyerang (dengan tiba-tiba) pada waktu pagi,","sehingga menerbangkan debu,","lalu menyerbu ke tengah-tengah kumpulan musuh,","sungguh, manusia itu sangat ingkar (tidak bersyukur) kepada Tuhannya,","dan sesungguhnya dia (manusia) menyaksikan (mengakui) keingkarannya,","dan sesungguhnya cintanya kepada harta benar-benar berlebihan.","Maka tidakkah dia mengetahui apabila apa yang di dalam kubur dikeluarkan,","dan apa yang tersimpan di dalam dada dilahirkan?","Sungguh, Tuhan mereka pada hari itu Maha Mengetahui keadaan mereka."];
const ZL = ["إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا","وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا","وَقَالَ الْإِنْسَانُ مَا لَهَا","يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا","بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا","يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ","فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ","وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ"];
const ZLA = ["Apabila bumi diguncangkan dengan guncangan yang dahsyat,","dan bumi telah mengeluarkan beban-beban berat (yang dikandung)nya,","dan manusia bertanya, “Apa yang terjadi pada bumi ini?”","Pada hari itu bumi menyampaikan beritanya,","karena sesungguhnya Tuhanmu telah memerintahkan (yang sedemikian itu) padanya.","Pada hari itu manusia keluar dari kuburnya dalam keadaan berkelompok-kelompok, untuk diperlihatkan kepada mereka (balasan) semua perbuatannya.","Maka barang siapa mengerjakan kebaikan seberat zarrah, niscaya dia akan melihat (balasan)nya,","dan barang siapa mengerjakan kejahatan seberat zarrah, niscaya dia akan melihat (balasan)nya."];
const BY = ["لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ","رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً","فِيهَا كُتُبٌ قَيِّمَةٌ","وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ","وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ","إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ","إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ","جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ"];
const BYA = ["Orang-orang yang kafir dari golongan Ahli Kitab dan orang-orang musyrik tidak akan meninggalkan (agama mereka) sampai datang kepada mereka bukti yang nyata,","(yaitu) seorang Rasul dari Allah yang membacakan lembaran-lembaran yang suci (Al-Qur’an),","di dalamnya terdapat (isi) kitab-kitab yang lurus (benar).","Dan tidaklah terpecah-belah orang-orang Ahli Kitab, melainkan setelah datang kepada mereka bukti yang nyata.","Padahal mereka hanya diperintah menyembah Allah dengan ikhlas menaati-Nya semata-mata karena (menjalankan) agama, dan juga agar melaksanakan salat dan menunaikan zakat; dan yang demikian itulah agama yang lurus (benar).","Sungguh, orang-orang yang kafir dari golongan Ahli Kitab dan orang-orang musyrik (akan masuk) ke neraka Jahanam; mereka kekal di dalamnya selama-lamanya. Mereka itu adalah sejahat-jahat makhluk.","Sungguh, orang-orang yang beriman dan mengerjakan kebajikan, mereka itu adalah sebaik-baik makhluk.","Balasan mereka di sisi Tuhan mereka ialah surga ‘Adn yang mengalir di bawahnya sungai-sungai; mereka kekal di dalamnya selama-lamanya. Allah rida terhadap mereka dan mereka pun rida kepada-Nya. Yang demikian itu adalah (balasan) bagi orang yang takut kepada Tuhannya."];
const BL = ["لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ","وَأَنْتَ حِلٌّ بِهَٰذَا الْبَلَدِ","وَوَالِدٍ وَمَا وَلَدَ","لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي كَبَدٍ","أَيَحْسَبُ أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ","يَقُولُ أَهْلَكْتُ مَالًا لُبَدًا","أَيَحْسَبُ أَنْ لَمْ يَرَهُ أَحَدٌ","أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ","وَلِسَانًا وَشَفَتَيْنِ","وَهَدَيْنَاهُ النَّجْدَيْنِ","فَلَا اقْتَحَمَ الْعَقَبَةَ","وَمَا أَدْرَاكَ مَا الْعَقَبَةُ","فَكُّ رَقَبَةٍ","أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ","يَتِيمًا ذَا مَقْرَبَةٍ","أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ","ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ","أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ","وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ","عَلَيْهِمْ نَارٌ مُؤْصَدَةٌ"];
const BLA = ["Aku bersumpah dengan negeri ini (Makkah),","dan engkau (Muhammad) bertempat di negeri ini,","dan demi (pertalian) bapak dan anaknya.","Sungguh, Kami telah menciptakan manusia dalam keadaan susah payah.","Apakah dia (manusia) itu mengira bahwa tidak ada sesuatu pun yang berkuasa atasnya?","Dia mengatakan, “Aku telah menghabiskan harta yang banyak.”","Apakah dia mengira bahwa tidak ada sesuatu pun yang melihatnya?","Bukankah Kami telah menjadikan untuknya sepasang mata,","dan lidah dan sepasang bibir?","Dan Kami telah menunjukkan kepadanya dua jalan (kebajikan dan kejahatan),","tetapi dia tidak menempuh jalan yang mendaki dan sukar?","Dan tahukah kamu apakah jalan yang mendaki dan sukar itu?","(Yaitu) melepaskan perbudakan (hamba sahaya),","atau memberi makan pada hari terjadi kelaparan,","(kepada) anak yatim yang ada hubungan kerabat,","atau orang miskin yang sangat fakir.","Kemudian dia termasuk orang-orang yang beriman dan saling berpesan untuk bersabar dan saling berpesan untuk berkasih sayang.","Mereka (orang-orang yang beriman dan saling berpesan itu) adalah golongan kanan.","Dan orang-orang yang kafir kepada ayat-ayat Kami, mereka itu adalah golongan kiri.","Mereka berada dalam neraka yang ditutup rapat."];
const tabelSurah = (A, T) => `<table>${A.map((a, i) => `<tr><td style="width:2.5em">${i + 1}</td><td style="text-align:right">${ar(a)}</td><td>${T[i]}</td></tr>`).join("")}</table>`;

/* ================= RANGKUMAN ================= */
m.bab("adiyat", "QS. Al-‘Adiyat", `
<table><tr><th>Surah ke-</th><td>100</td></tr><tr><th>Jumlah ayat</th><td><b>11 ayat</b></td></tr><tr><th>Turun di</th><td><b>Makkah</b> (Makkiyah)</td></tr><tr><th>Artinya</th><td><b>Kuda perang yang berlari kencang</b></td></tr></table>
${tabelSurah(AD, ADA)}
<div class="ingat">Isi pokok: Allah bersumpah dengan kuda perang. Manusia sering <b>tidak bersyukur</b> kepada Allah dan <b>terlalu cinta harta</b>. Kita harus pandai bersyukur.</div>`);

m.bab("zalzalah", "QS. Az-Zalzalah", `
<table><tr><th>Surah ke-</th><td>99</td></tr><tr><th>Jumlah ayat</th><td><b>8 ayat</b></td></tr><tr><th>Turun di</th><td><b>Madinah</b> (Madaniyah)</td></tr><tr><th>Artinya</th><td><b>Guncangan</b> (gempa bumi)</td></tr></table>
${tabelSurah(ZL, ZLA)}
<div class="ingat">Isi pokok: pada hari kiamat bumi diguncang dengan dahsyat. Semua perbuatan, <b>sekecil zarrah</b> (debu) pun, baik atau buruk, akan <b>dilihat balasannya</b> (ayat 7 dan 8).</div>`);

m.bab("bayyinah", "QS. Al-Bayyinah", `
<table><tr><th>Surah ke-</th><td>98</td></tr><tr><th>Jumlah ayat</th><td><b>8 ayat</b></td></tr><tr><th>Turun di</th><td><b>Madinah</b> (Madaniyah)</td></tr><tr><th>Artinya</th><td><b>Bukti yang nyata</b></td></tr></table>
${tabelSurah(BY, BYA)}
<div class="ingat">Isi pokok: Allah mengutus Rasul membawa <b>bukti yang nyata</b>. Kita diperintah menyembah Allah dengan <b>ikhlas</b>, <b>salat</b>, dan <b>zakat</b>. Orang beriman dan beramal saleh adalah <b>sebaik-baik makhluk</b>.</div>`);

m.bab("balad", "QS. Al-Balad", `
<table><tr><th>Surah ke-</th><td>90</td></tr><tr><th>Jumlah ayat</th><td><b>20 ayat</b></td></tr><tr><th>Turun di</th><td><b>Makkah</b> (Makkiyah)</td></tr><tr><th>Artinya</th><td><b>Negeri</b></td></tr></table>
${tabelSurah(BL, BLA)}
<div class="ingat">Allah bersumpah dengan <b>kota Makkah</b>. Allah memberi manusia <b>dua mata, lidah, dan dua bibir</b>, serta menunjukkan <b>dua jalan</b> (baik dan buruk). Jalan yang baik: menolong <b>anak yatim</b> dan <b>orang miskin</b>.</div>`);

/* ======== pembuat soal lanjutan ayat ======== */
function lanjut(kode, bab, A, nama, idx) {
  idx.forEach(i => {
    const benar = A[i + 1];
    const lain = A.filter((_, j) => j !== i + 1 && j !== i);
    const pick = [lain[(i * 3) % lain.length], lain[(i * 3 + 1) % lain.length], lain[(i * 3 + 2) % lain.length]].filter((v, k, a) => a.indexOf(v) === k);
    while (pick.length < 3) pick.push(lain.find(x => !pick.includes(x)));
    m.pg(kode, bab, `Lanjutan ayat berikut adalah ….${arb(A[i])}<div class="muted small">QS. ${nama} ayat ${i + 1}</div>`, [ar(benar), ...pick.map(ar)], `Ayat ${i + 2}: ${ar(benar)}`);
  });
}
function noAyat(kode, bab, A, nama, idx) {
  idx.forEach(i => {
    const sal = [i + 2, i, i + 3, i - 1, i + 4, i - 2, i + 5, i - 3].filter(x => x >= 1 && x <= A.length && x !== i + 1).slice(0, 3);
    m.pg(kode, bab, `Ayat berikut adalah QS. ${nama} ayat ke- ….${arb(A[i])}`, [String(i + 1), ...sal.map(String)], `Ini ayat ke-${i + 1}.`);
  });
}

/* ================= PILIHAN GANDA ================= */
// Al-'Adiyat: PG 1,2,3,14,18
m.pg("A1","adiyat","Jumlah ayat surah Al-‘Adiyat ada … ayat.",["11","8","20","5"],"Al-‘Adiyat 11 ayat.");
m.pg("A1","adiyat","Surah yang terdiri atas 11 ayat adalah ….",["Al-‘Adiyat","Az-Zalzalah","Al-Bayyinah","Al-Balad"],"Al-‘Adiyat 11 ayat.");
m.pg("A2","adiyat","Surah Al-‘Adiyat diturunkan di kota ….",["Makkah","Madinah","Mesir","Syam"],"Makkiyah, turun di Makkah.");
m.pg("A2","adiyat","Surah Al-‘Adiyat termasuk golongan surah ….",["Makkiyah","Madaniyah","Qomariyah","Syamsiyah"],"Makkiyah.");
lanjut("A3","adiyat",AD,"Al-‘Adiyat",[0,1,2,5]);
m.pg("A14","adiyat","Al-‘Adiyat artinya ….",["kuda perang yang berlari kencang","guncangan","bukti yang nyata","negeri"],"‘Adiyat = kuda yang berlari kencang.");
m.pg("A14","adiyat","Dalam surah Al-‘Adiyat, Allah bersumpah dengan ….",["kuda perang","kota Makkah","matahari","buah tin"],"Bersumpah dengan kuda perang.");
m.pg("A18","adiyat","Ayat pertama surah Al-‘Adiyat adalah ….",[ar(AD[0]),ar(ZL[0]),ar(BL[0]),ar(AD[5])],"Wal ‘aadiyaati dhabhaa.");
noAyat("A18","adiyat",AD,"Al-‘Adiyat",[5,8]);
// Az-Zalzalah: PG 4,5,6,12,13,16,19
m.pg("A4","zalzalah","Jumlah ayat surah Az-Zalzalah ada … ayat.",["8","11","20","5"],"Az-Zalzalah 8 ayat.");
m.pg("A4","zalzalah","Surah Az-Zalzalah terdiri atas ….",["8 ayat","11 ayat","20 ayat","3 ayat"],"8 ayat.");
m.pg("A5","zalzalah","Az-Zalzalah artinya ….",["guncangan","negeri","bukti yang nyata","kuda perang"],"Zalzalah = guncangan (gempa).");
m.pg("A5","zalzalah","Surah yang artinya guncangan adalah ….",["Az-Zalzalah","Al-Balad","Al-Bayyinah","Al-‘Adiyat"],"Az-Zalzalah.");
lanjut("A6","zalzalah",ZL,"Az-Zalzalah",[0,1,2,6]);
noAyat("A12","zalzalah",ZL,"Az-Zalzalah",[0,3,6,7]);
m.pg("A13","zalzalah","Surah Az-Zalzalah menceritakan tentang ….",["bumi diguncang pada hari kiamat","kuda perang","kota Makkah","Abu Lahab"],"Guncangan bumi pada hari kiamat.");
m.pg("A13","zalzalah","Menurut surah Az-Zalzalah, perbuatan baik sekecil zarrah akan ….",["dilihat balasannya","dilupakan","hilang","tidak dihitung"],"Ayat 7: akan dilihat balasannya.");
m.pg("A16","zalzalah",`Lanjutan ayat ${ar("فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ")} adalah ….`,[ar("خَيْرًا يَرَهُ"),ar("شَرًّا يَرَهُ"),ar("زِلْزَالَهَا"),ar("أَثْقَالَهَا")],"Ayat 7: khairan yarah.");
m.pg("A16","zalzalah",`Lanjutan ayat ${ar("وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ")} adalah ….`,[ar("شَرًّا يَرَهُ"),ar("خَيْرًا يَرَهُ"),ar("مَا لَهَا"),ar("أَخْبَارَهَا")],"Ayat 8: syarran yarah.");
m.pg("A19","zalzalah","Surah Az-Zalzalah termasuk golongan surah ….",["Madaniyah","Makkiyah","Qomariyah","Syamsiyah"],"Madaniyah.");
m.pg("A19","zalzalah","Ayat pertama surah Az-Zalzalah adalah ….",[ar(ZL[0]),ar(AD[0]),ar(BY[2]),ar(BL[0])],"Idzaa zulzilatil ardhu zilzaalahaa.");
// Al-Bayyinah: PG 7,8,15,17
m.pg("A7","bayyinah","Jumlah ayat surah Al-Bayyinah ada … ayat.",["8","11","20","5"],"Al-Bayyinah 8 ayat.");
m.pg("A7","bayyinah","Surah Al-Bayyinah dan Az-Zalzalah sama-sama terdiri atas … ayat.",["8","11","20","3"],"Keduanya 8 ayat.");
m.pg("A8","bayyinah","Surah Al-Bayyinah termasuk golongan surah ….",["Madaniyah","Makkiyah","Qomariyah","Syamsiyah"],"Madaniyah, turun di Madinah.");
m.pg("A8","bayyinah","Surah Al-Bayyinah diturunkan di kota ….",["Madinah","Makkah","Thaif","Yaman"],"Madinah.");
m.pg("A15","bayyinah","Al-Bayyinah artinya ….",["bukti yang nyata","guncangan","negeri","kuda perang"],"Bayyinah = bukti yang nyata.");
m.pg("A15","bayyinah","Surah yang artinya bukti yang nyata adalah ….",["Al-Bayyinah","Al-Balad","Az-Zalzalah","Al-‘Adiyat"],"Al-Bayyinah.");
m.pg("A17","bayyinah",`Lanjutan ayat ${ar("رَسُولٌ مِنَ اللَّهِ يَتْلُو")} adalah ….`,[ar("صُحُفًا مُطَهَّرَةً"),ar("كُتُبٌ قَيِّمَةٌ"),ar("خَيْرُ الْبَرِيَّةِ"),ar("زِلْزَالَهَا")],"Ayat 2: shuhufam muthahharah.");
m.pg("A17","bayyinah",`Lanjutan ayat ${ar("رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً")} adalah ….`,[ar("فِيهَا كُتُبٌ قَيِّمَةٌ"),ar("وَالْعَادِيَاتِ ضَبْحًا"),ar("وَوَالِدٍ وَمَا وَلَدَ"),ar("فَكُّ رَقَبَةٍ")],"Ayat 3: fiihaa kutubun qayyimah.");
m.pg("A17","bayyinah",`Ayat pertama surah Al-Bayyinah diawali dengan ….`,[ar("لَمْ يَكُنِ الَّذِينَ كَفَرُوا"),ar("إِذَا زُلْزِلَتِ الْأَرْضُ"),ar("لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ"),ar("وَالْعَادِيَاتِ ضَبْحًا")],"Lam yakunil ladziina kafaruu.");
// Al-Balad: PG 9,10,11,20
m.pg("A9","balad","Jumlah ayat surah Al-Balad ada … ayat.",["20","8","11","5"],"Al-Balad 20 ayat.");
m.pg("A9","balad","Surah yang terdiri atas 20 ayat adalah ….",["Al-Balad","Al-Bayyinah","Az-Zalzalah","Al-‘Adiyat"],"Al-Balad.");
m.pg("A10","balad","Al-Balad artinya ….",["negeri","guncangan","bukti yang nyata","kuda perang"],"Balad = negeri.");
m.pg("A10","balad","Surah yang artinya negeri adalah ….",["Al-Balad","Al-Bayyinah","Az-Zalzalah","Al-‘Adiyat"],"Al-Balad.");
m.pg("A11","balad","Dalam surah Al-Balad, Allah bersumpah dengan kota ….",["Makkah","Madinah","Yerusalem","Thaif"],"Negeri ini = Makkah.");
m.pg("A11","balad",`Kata ${ar("الْبَلَدِ")} pada ayat pertama surah Al-Balad maksudnya adalah kota ….`,["Makkah","Madinah","Mesir","Baghdad"],"Kota Makkah.");
m.pg("A20","balad",`Lanjutan ayat ${ar("لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ")} adalah ….`,[ar("وَأَنْتَ حِلٌّ بِهَٰذَا الْبَلَدِ"),ar("وَوَالِدٍ وَمَا وَلَدَ"),ar("فَالْمُورِيَاتِ قَدْحًا"),ar("فِيهَا كُتُبٌ قَيِّمَةٌ")],"Ayat 2.");
lanjut("A20","balad",BL,"Al-Balad",[2,7,11]);

/* ================= ISIAN ================= */
m.is("B1","adiyat","Surah Al-‘Adiyat terdiri atas … ayat.",["11","sebelas"],"11 ayat.");
m.is("B1","adiyat","Surah Al-‘Adiyat adalah surah ke- ….",["100","seratus"],"Surah ke-100.");
m.is("B2","adiyat","Surah Al-‘Adiyat diturunkan di kota ….",["makkah","mekah","mekkah","makah"],"Makkah.");
m.is("B2","adiyat","Surah Al-‘Adiyat termasuk golongan surah ….",["makkiyah","makiyah","makkiyyah"],"Makkiyah.");
m.is("B3","zalzalah","Surah Az-Zalzalah terdiri atas … ayat.",["8","delapan"],"8 ayat.");
m.is("B3","zalzalah","Az-Zalzalah artinya ….",["guncangan","goncangan","gempa","gempa bumi","kegoncangan","keguncangan"],"Guncangan.");
m.is("B4","zalzalah","Perbuatan baik sekecil zarrah pun akan dilihat ….",["balasannya","balasan"],"Balasannya.");
m.is("B4","zalzalah","Surah Az-Zalzalah adalah surah ke- ….",["99","sembilan puluh sembilan"],"Surah ke-99.");
m.is("B5","bayyinah","Surah Al-Bayyinah terdiri atas … ayat.",["8","delapan"],"8 ayat.");
m.is("B5","bayyinah","Al-Bayyinah artinya bukti yang ….",["nyata"],"Bukti yang nyata.");
m.is("B6","bayyinah","Surah Al-Bayyinah termasuk golongan surah ….",["madaniyah","madaniyyah"],"Madaniyah.");
m.is("B6","bayyinah","Surah Al-Bayyinah diturunkan di kota ….",["madinah"],"Madinah.");
m.is("B7","balad","Surah Al-Balad terdiri atas … ayat.",["20","dua puluh"],"20 ayat.");
m.is("B7","balad","Surah Al-Balad adalah surah ke- ….",["90","sembilan puluh"],"Surah ke-90.");
m.is("B8","balad","Al-Balad artinya ….",["negeri","kota"],"Negeri.");
m.is("B8","balad","Surah Al-Balad termasuk golongan surah ….",["makkiyah","makiyah","makkiyyah"],"Makkiyah.");
m.is("B9","adiyat","Al-‘Adiyat artinya kuda … yang berlari kencang.",["perang"],"Kuda perang.");
m.is("B9","adiyat","Dalam surah Al-‘Adiyat, Allah bersumpah demi ….",["kuda perang","kuda"],"Kuda perang.");
m.is("B10","balad","Kota yang disumpahkan Allah dalam surah Al-Balad adalah ….",["makkah","mekah","mekkah","makah"],"Makkah.");
m.is("B10","balad","Allah memberi manusia sepasang … untuk melihat (QS. Al-Balad ayat 8).",["mata"],"Sepasang mata.");
})();
