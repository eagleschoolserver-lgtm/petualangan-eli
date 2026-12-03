JEJAK KASIH YESUS — RPG 2D DESA RAJAWALI
Media pembelajaran Pendidikan Agama Kristen dan Budi Pekerti Kelas X
PKBM Eagle School

CARA MENJALANKAN
1. Ekstrak folder ZIP.
2. Buka index.html menggunakan browser modern (Chrome, Edge, Firefox).
3. Klik Mulai Petualangan. Musik mulai setelah interaksi pengguna.
4. Tidak memerlukan instalasi, framework, server, CDN, atau koneksi internet.

KONTROL
- WASD / tombol panah: berjalan
- E: berbicara dengan NPC terdekat
- M: membuka peta
- Spasi / klik: mempercepat dialog
- Joystick tombol arah dan Sentuh/Bicara: perangkat layar sentuh
- Jurnal Misi: melihat progres dan ayat Alkitab

MATERI DAN ALUR
Game mengikuti storyboard JEJAK KASIH YESUS:
1. Menolong Sesama — Lukas 10:25–37
2. Menjaga Lingkungan Bersama — Matius 5:16
3. Berani Berlaku Jujur — Filipi 2:4–5
4. Melayani Tanpa Memilih — Yohanes 13:14–15
5. Membangun Kerukunan — Matius 5:9
6. Refleksi komitmen tindakan nyata
Jawaban salah memberi umpan balik edukatif dan dapat dicoba kembali. Tidak mengurangi nyawa, sesuai storyboard.
Skor maksimal 600 (100 poin per misi dan refleksi).

PENYIMPANAN
Progres disimpan pada localStorage browser jika tersedia. Hapus data situs/browser untuk menghapus penyimpanan manual atau gunakan Reset & Mulai Ulang.

ASET
- assets/images/desa-damai.png: ilustrasi peta desa RPG top-down bergaya pixel-painted.\n- assets/images/pak-dedie-atlas.png: sprite sheet karakter Pak Dedie tampak depan, samping, belakang, samping.\n- assets/images/pak-dedie-*.png: sprite arah untuk render karakter di game.
- assets/images/karakter-atlas.png: atlas karakter.
- assets/audio/musik-latar-original.wav: musik instrumental original sintetis, loop lembut.
Seluruh aset dipanggil menggunakan path relatif lokal.

KREDIT SESUAI SPESIFIKASI
Dibuat oleh: Fath Fadhilah Wardiwira
Gambar: ChatGPT
Musik: instrumental original dibuat untuk proyek ini.

CATATAN PENGEMBANGAN
Versi ini merupakan prototipe playable mandiri. Peta permainan dan interaksi utama digambar secara prosedural pada canvas; ilustrasi desa dan atlas karakter disediakan sebagai aset lokal. Nama karakter/tempat dalam game merupakan simulasi fiktif.
\nPENYESUAIAN VISUAL VERSI 2\nPeta diperbarui mengikuti referensi visual pengguna: plaza tengah, jalur batu, sungai dan jembatan, pasar, rumah, klinik, taman, dan panggung. Model karakter menggunakan sprite sheet empat arah yang diunggah pengguna.\n
UPDATE KARAKTER VERSI 3
- Eli kini menggunakan sprite empat arah dari gambar seragam sekolah yang diunggah pengguna.
- NPC memakai ilustrasi karakter terpisah: Pak Budi (petani), Maria (relawan kesehatan), Nenek Hana (lansia), dan Riko (remaja).
- Pak Dedie tetap dipertahankan sebagai kepala sekolah dengan pakaian batik dari sprite sebelumnya.
- Portrait dialog NPC juga menggunakan gambar karakter, bukan emoji.

PEMBARUAN KARAKTER VERSI 4 — TURNAROUND SHEET TERBARU
Karakter Eli diperbarui dari lembar empat arah seragam sekolah terbaru.
Karakter NPC yang dipakai dari turnaround sheet:
- Bu Ester — penasihat desa / wanita tua
- Kak Dina — pembimbing / guru
- Pak Arman — guru / pembina
- Raka — teman / sahabat
Pak Dedie tetap dipertahankan sebagai kepala sekolah dengan model batik dari versi sebelumnya.
Setiap NPC memiliki aset tampak depan, belakang, kiri, kanan serta potret dialog.

PEMBARUAN NPC MAYA & BENI
- Nama Bu Ester diperbarui menjadi Bu Esther pada misi dan dialog.
- NPC pasangan Raka & Kak Dina pada misi Membangun Kerukunan diganti menjadi Maya & Beni.
- Model Maya dan Beni menggunakan lembar turnaround yang diunggah pengguna, dengan aset tampak depan, belakang, kiri, dan kanan.
- Maya & Beni ditempatkan bersama di depan bangunan/rumah bagian bawah-tengah peta, pada area tanah/jalan di depan bangunan, bukan di atas atap.
- Potret dialog untuk Maya & Beni menampilkan kedua karakter.

PEMBARUAN TERBARU
- NPC Bu Esther diganti namanya menjadi Nenek Sarah; model/ilustrasi NPC lama tetap digunakan.
- Banner instruksi misi diberi prioritas lapisan di atas peta dan label NPC tidak digambar di area teks instruksi.

PERBAIKAN ALUR PROLOG → MISI 1
Penyebab: status HUD dan kompas sebelumnya menggunakan jumlah misi selesai (0) untuk menentukan apakah prolog masih aktif. Setelah dialog Pak Dedie selesai, jumlah misi selesai tetap 0 sehingga instruksi tetap menunjuk kembali ke Pak Dedie.
Perbaikan: status prolog sekarang memakai penanda prologDone tersendiri. Setelah dialog Pak Dedie dituntaskan, game menyimpan status prolog dan langsung mengarahkan pemain ke NPC misi pertama, Nenek Sarah. Status prolog juga dipulihkan dari localStorage saat Lanjutkan.

PEMBARUAN SISTEM JALUR / COLLISION MAP
- Eli hanya dapat bergerak pada jalur yang ditandai dalam assets/images/walkable-mask.png.
- Mask jalur mencakup jalan desa, plaza yang dapat dilalui, akses pasar/klinik, dan halaman panggung.
- Atap rumah, pepohonan, sungai, batu, bangunan, dan area taman yang bukan jalur diblokir.
- Tabrakan memakai pemeriksaan beberapa titik di sekitar kaki karakter dan pergerakan per sumbu agar Eli dapat meluncur di tepi jalan tanpa menembus penghalang.
- Titik awal dan titik NPC diselaraskan dengan jalur agar tujuan misi tetap dapat dicapai.
- Posisi save lama yang berada di luar jalur akan dipindahkan ke titik jalan terdekat ketika mask dimuat.

PEMBARUAN PERGERAKAN ELI — VERSI 2
- Perbaikan utama: sistem collision tidak lagi membaca piksel dari file gambar mask secara asinkron. Penyebab Eli tidak bisa bergerak adalah ketergantungan pada event pemuatan gambar mask; bila event terlewat/terhambat, seluruh titik dianggap tidak bisa dilalui.
- Sistem sekarang menggunakan geometri jalur langsung di JavaScript (poligon area paving dan garis tengah jalan), sehingga tetap berjalan offline dari file:// tanpa canvas image readback.
- Pak Dedie dipindahkan ke bagian atas taman/plaza tengah (480,130), tepat di jalur paving sebelah utara pohon taman.
- Posisi awal Eli dipindahkan ke jalan utama bawah (480,380).
- Jalur diperlebar dan ditambah koneksi dari jalan utama ke plaza, rumah warga, pasar, klinik, serta akses panggung.
- Pepohonan dan planter besar tetap menjadi penghalang. Pergerakan diuji dengan radius kaki karakter.
- Titik Eli, Pak Dedie, Nenek Sarah, Raka, Pak Arman, Kak Dina, dan Maya & Beni sudah diuji berada pada area yang dapat dilalui dan terhubung dalam satu jaringan jalur.

PEMBARUAN JALUR BERDASARKAN SCREENSHOT PENGGUNA
- Jalur paving vertikal di sisi kiri dan kanan plaza ditambahkan sebagai area yang dapat dilalui Eli, sesuai koridor jalan pada screenshot.
- Koridor vertikal diperlebar (44 px pada koordinat peta) dan disambungkan ke plaza serta jalan utama bawah.
- Jalur utama dan konektor paving diperlebar secukupnya; pemeriksaan rintangan pohon/planter tetap aktif.
- Pak Dedie dipindahkan dari y=130 ke y=275 (x=480), yaitu di sisi selatan/depan pohon taman. Kaki karakter berada di jalan tepat di depan planter, sedangkan bagian kepala berada di bawah banner instruksi sehingga tidak tertutup kotak teks.
- Target kompas Prolog mengikuti posisi baru Pak Dedie.
- Pemeriksaan konektivitas area: posisi awal Eli, Pak Dedie, jalur vertikal kiri/kanan dan seluruh titik NPC berada pada satu jaringan jalur yang terhubung.

PENYESUAIAN POSISI PAK DEDIE
- Pak Dedie dinaikkan sedikit pada peta: koordinat kaki dari y=275 menjadi y=260 (x=480 tetap).
- Target kompas Prolog mengikuti posisi Pak Dedie yang baru.
- Posisi y=260 tetap berada di area plaza/jalan yang dapat dilalui dan tidak masuk ke zona pohon/planter menurut collision geometry.
PANDUAN MENANDAI JALUR UNTUK PENYEMPURNAAN BERIKUTNYA
- Buka gambar peta desa-damai.png, buat salinan/duplikat, lalu gambar garis tebal transparan (misalnya hijau terang) tepat di tengah semua jalan yang boleh dilalui.
- Gunakan warna merah/merah muda untuk area yang tidak boleh dilalui bila ingin menandai penghalang.
- Jangan mengubah ukuran/crop gambar; pertahankan resolusi asli dan kirimkan versi bertanda.
- Beri tanda titik untuk posisi NPC dan area depan rumah yang bisa diinjak. Ini membantu menyelaraskan jalur dengan bentuk paving secara akurat.

PEMBARUAN COLLISION BERDASARKAN PETA BERTANDA PENGGUNA
- Walkable mask dibangun langsung dari anotasi peta yang diunggah: hijau = jalur dapat dilalui, kuning = titik berdiri NPC yang juga dapat diinjak, biru = titik awal Eli, merah = area terlarang.
- Sistem hanya memakai komponen jalur utama yang terhubung dengan titik spawn biru, sehingga coretan warna yang terpisah tidak menjadi jalan.
- Collision mask disimpan sebagai row-span data di JavaScript (sinkron, tanpa menunggu image load/canvas readback), sehingga kompatibel dengan pembukaan offline file://.
- Titik NPC mengikuti pusat tanda kuning: Pak Dedie (479,205), Raka (800,218), Nenek Sarah (72,367), Pak Arman (242,365), Kak Dina (795,380), Maya & Beni (479,379).
- Titik awal Eli mengikuti tanda biru (477,510).
- Banner misi dipindah ke kiri atas agar tidak menutupi wajah Pak Dedie yang berdiri di area taman tengah.
- Peta anotasi asli disimpan di assets/images/peta-jalur-bertanda.webp dan mask hasil ekstraksi di assets/images/walkable-mask.png.

PERBAIKAN AKSES RAKA — HOTFIX
- Ditemukan leher jalur sempit antara jaringan jalan utama dan area depan pasar Raka. Mask sebelumnya menunjukkan kedua area bersentuhan, tetapi setelah memperhitungkan radius collision 8 px keduanya terpisah untuk karakter.
- Jalur penghubung diperlebar secara lokal pada koordinat dunia sekitar (735,263) sampai (775,259), lebar 34 px. Penghubung ini berada pada area terbuka depan pasar, bukan pada atap kios.
- Mask diperbarui dan disimpan kembali sebagai row-span JavaScript agar pemeriksaan gerak tetap sinkron/offline.
- Validasi collision: posisi spawn Eli (477,510) dan posisi Raka (800,218) kini berada pada komponen aman yang sama setelah erosi radius collision karakter.
- File assets/images/akses-raka-preview.png memperlihatkan area penghubung yang diperlebar (warna amber hanya untuk dokumentasi).

PERBAIKAN GERAK SETELAH BERINTERAKSI DENGAN RAKA + JOYSTICK PID/IFP
- Akar masalah setelah aktivitas: finishBack() sebelumnya memindahkan Eli ke koordinat NPC y+55 tanpa memeriksa collision. Koordinat hasil teleport itu berada di luar area walkable mask, sehingga semua arah gerak ditolak oleh canMoveTo().
- Sekarang setelah aktivitas, Eli ditempatkan pada titik jalan aman terdekat di sekitar NPC (radius pencarian 28–100 px), dengan radius collision kaki diperhitungkan. Pemeriksaan memastikan posisi hasil penempatan benar-benar dapat dilalui.
- Perbaikan berlaku untuk semua misi, bukan hanya Raka. Posisi hasil kembali dari misi Raka telah diuji berada pada jaringan jalur aman yang sama dengan titik awal Eli dan Pak Arman.
- Kontrol sentuh diganti menjadi joystick analog virtual bundar, mengikuti referensi gambar pengguna: cakram gelap berbingkai emas, empat penunjuk arah, dan knob bundar emas yang mengikuti jari.
- Joystick mendukung pointer/touch drag, pembatasan radius knob, pelepasan sentuhan otomatis, dan menggabungkan input analog dengan keyboard. Cocok untuk layar sentuh pada perangkat PID/IFP.
- Tombol Sentuh/Bicara tetap tersedia saat Eli berada dekat NPC.
- Lebar render sprite NPC diperkecil dari 54 px menjadi 42 px; Pak Dedie dari 54 px menjadi 44 px. Maya dan Beni juga dibuat lebih ramping dan tetap terpisah.
- File tetap berjalan offline; tidak memakai framework, CDN, atau server.

PEMBARUAN NAVIGASI LAYAR SENTUH DAN PROPORSI NPC
- Panel kontrol sentuh kini menyediakan pilihan mode melalui tombol "Joystick" / "Tombol Arah".
- Mode Joystick mempertahankan kontrol analog bundar yang mengikuti sentuhan/drag.
- Mode Tombol Arah menampilkan D-pad empat arah (atas, bawah, kiri, kanan) dengan tombol besar, tahan-untuk-berjalan, pointer capture, dan pelepasan aman saat sentuhan berakhir. D-pad cocok untuk layar sentuh PID/IFP.
- Tombol "Sentuh / Bicara" tetap muncul ketika Eli berada dekat NPC.
- Sprite NPC dibuat lebih ramping: Pak Dedie 36x75 px; NPC lain 34x70 px; pasangan Maya & Beni masing-masing 34x70 px. Tinggi karakter dipertahankan agar tidak mengubah titik kaki.
- Keyboard WASD/panah tetap berfungsi seperti sebelumnya.

PEMBARUAN IKON KONTROL DAN MUSIK LATAR
- HUD memiliki tombol ikon gamepad (🎮). Ketuk untuk menampilkan atau menyembunyikan panel navigasi sentuh; indikator tombol berubah saat kontrol tampil.
- Panel kontrol mendukung dua mode yang sudah ada: joystick analog dan D-pad tombol arah, dapat diganti dari tombol mode pada panel.
- Musik latar diganti dengan komposisi instrumental original khusus game (tanpa lagu rohani berhak cipta): piano hangat, petikan senar akustik, pad string lembut, motif flute dan bell yang cerah.
- Musik berdurasi sekitar 45,7 detik, stereo WAV PCM, berulang (loop), volume awal lembut tetap dikendalikan oleh pengaturan musik. Pemutaran dimulai setelah interaksi pemain sesuai aturan autoplay browser.
- Semua aset audio lokal; tidak memakai CDN, tautan luar, framework, atau server.

PEMBARUAN START GAME, ANIMASI NPC, DAN SOUND MISI BERHASIL
- Tombol "Mulai Petualangan" kini menyembunyikan layar judul dan langsung menampilkan layar game 16:9, lalu membawa viewport ke game dan memfokuskan canvas agar kontrol keyboard langsung siap digunakan.
- Sprite Pak Dedie diperlebar dari 36 px menjadi 46 px dengan tinggi tetap 75 px, sehingga proporsi visualnya lebih seimbang.
- Semua NPC diberi animasi idle halus: bergeser horizontal sekitar 3 px dan bob vertikal sekitar 1 px secara sinusoidal. Nama NPC mengikuti pergeseran sprite; posisi interaksi/collision tetap pada titik asli agar NPC mudah didekati.
- Saat jawaban benar dan misi berhasil diselesaikan, game memainkan jingle pendek empat nada yang meningkat (sine chime) sebagai umpan balik keberhasilan. Efek mengikuti sakelar Efek Suara; jika dimatikan, jingle tidak dimainkan.
- Musik latar dan aset tetap lokal/offline.
