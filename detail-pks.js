// Database Data Pengurus PKS
const dataPKS = {
    "komandan": {
        nama: "NAMA KOMANDAN PKS",
        jabatan: "KOMANDAN PKS",
        slogan: "Lead with Discipline, Act with Integrity.",
        tipe: "visimisi",
        visi: ["Mewujudkan satuan PKS yang berwibawa.", "Meningkatkan kedisiplinan taruna di lingkungan sekolah."],
        misi: ["Menegakkan aturan sekolah secara adil.", "Menjadi teladan dalam sikap dan ucapan.", "Memperkuat solidaritas antar anggota PKS."]
    },
    "wadan": {
        nama: "NAMA WADAN PKS",
        jabatan: "WAKIL KOMANDAN PKS",
        slogan: "Satu Komando, Satu Tujuan.",
        tipe: "visimisi",
        visi: ["Membantu Komandan dalam ketertiban taruna.", "Menjaga stabilitas internal organisasi."],
        misi: ["Mengawasi kinerja rutin anggota.", "Menjalankan roda organisasi saat komandan berhalangan.", "Meningkatkan kualitas fisik dan mental anggota."]
    },
    "sekretaris": {
        nama: "NAMA SEKRETARIS PKS",
        jabatan: "SEKRETARIS PKS",
        slogan: "Administrative Excellence.",
        tipe: "tugas",
        tugas: [
            "Mengelola database pelanggaran siswa.",
            "Menyusun jadwal piket pengamanan gerbang.",
            "Bertanggung jawab atas administrasi surat-menyurat.",
            "Mendokumentasikan laporan kegiatan harian PKS."
        ]
    },
    "bendahara": {
        nama: "NAMA BENDAHARA PKS",
        jabatan: "BENDAHARA PKS",
        slogan: "Honesty is the Best Policy.",
        tipe: "tugas",
        tugas: [
            "Mengelola dana kas operasional PKS.",
            "Membantu pengadaan atribut dan seragam PKS.",
            "Menyusun laporan keuangan iuran anggota.",
            "Memastikan transparansi penggunaan anggaran satuan."
        ]
    },
    "bendahara1": {
        nama: "NAMA BENDAHARA 1 PKS",
        jabatan: "BENDAHARA 1 PKS",
        slogan: "Honesty is the Best Policy.",
        tipe: "tugas",
        tugas: [
            "Mengelola dana kas operasional PKS.",
            "Membantu pengadaan atribut dan seragam PKS.",
            "Menyusun laporan keuangan iuran anggota.",
            "Memastikan transparansi penggunaan anggaran satuan."
        ]
    },
    "bendahara2": {
        nama: "NAMA BENDAHARA 2 PKS",
        jabatan: "BENDAHARA 2 PKS",
        slogan: "Honesty is the Best Policy.",
        tipe: "tugas",
        tugas: [
            "Mengelola dana kas operasional PKS.",
            "Membantu pengadaan atribut dan seragam PKS.",
            "Menyusun laporan keuangan iuran anggota.",
            "Memastikan transparansi penggunaan anggaran satuan."
        ]
    }
};

// Logika mengambil ID dari URL (?id=komandan)
const urlParams = new URLSearchParams(window.location.search);
const pksID = urlParams.get('id') || 'komandan';
const person = dataPKS[pksID];

if (person) {
    document.getElementById('nama-pks').innerText = person.nama;
    document.getElementById('label-jabatan').innerText = person.jabatan;
    document.getElementById('slogan-pks').innerText = person.slogan;

    const contentArea = document.getElementById('content-area');
    
    if (person.tipe === "visimisi") {
        contentArea.innerHTML = `
            <div class="grid-container">
                <div class="box">
                    <h2>VISI</h2>
                    <ul>${person.visi.map(v => `<li>${v}</li>`).join('')}</ul>
                </div>
                <div class="divider"></div>
                <div class="box">
                    <h2>MISI</h2>
                    <ul>${person.misi.map(m => `<li>${m}</li>`).join('')}</ul>
                </div>
            </div>
        `;
    } else {
        contentArea.innerHTML = `
            <div class="box" style="text-align: left;">
                <h2>TUGAS & TANGGUNG JAWAB</h2>
                <ul>${person.tugas.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>
        `;
    }
}