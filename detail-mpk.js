const dataPengurus = {
    "ketua": {
        nama: "NAMA KETUA MPK",
        jabatan: "KETUA MPK",
        slogan: "Legislate & Evaluate!",
        tipe: "visimisi",
        visi: ["Menjadikan MPK sebagai wadah aspirasi yang transparan.", "Meningkatkan koordinasi aktif dengan OSIS."],
        misi: ["Mengawasi kinerja OSIS secara objektif.", "Menyelenggarakan forum diskusi taruna rutin.", "Membangun kedisiplinan internal organisasi."]
    },
    "wakil": {
        nama: "NAMA WAKIL MPK",
        jabatan: "WAKIL MPK",
        slogan: "Collaborative Leadership",
        tipe: "visimisi",
        visi: ["Membantu Ketua dalam mewujudkan transparansi.", "Menjaga stabilitas organisasi."],
        misi: ["Mendampingi Ketua dalam setiap evaluasi.", "Menjadi jembatan antara pengurus dan anggota.", "Mengoptimalkan fungsi administratif."]
    },
    "sekretaris1": {
        nama: "NAMA SEKRETARIS 1",
        jabatan: "SEKRETARIS 1",
        slogan: "Precision & Order",
        tipe: "tugas",
        tugas: [
            "Mengelola persuratan internal dan eksternal.",
            "Menyusun agenda rapat bulanan MPK.",
            "Mendokumentasikan seluruh hasil evaluasi kinerja OSIS.",
            "Bertanggung jawab atas arsip data organisasi."
        ]
    },
    "bendahara1": {
        nama: "NAMA BENDAHARA 1",
        jabatan: "BENDAHARA 1",
        slogan: "Transparency & Accountability",
        tipe: "tugas",
        tugas: [
            "Mengelola anggaran keuangan MPK.",
            "Menyusun laporan keuangan rutin bulanan.",
            "Mengawasi aliran dana program kerja OSIS.",
            "Bertanggung jawab atas administrasi keuangan organisasi."
        ]
    }
};

// Fungsi mengambil ID dari URL
const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'ketua'; // Default ketua jika id tidak ditemukan
const person = dataPengurus[id];

if (person) {
    document.getElementById('nama-pengurus').innerText = person.nama;
    document.getElementById('jabatan-label').innerText = person.jabatan;
    document.getElementById('slogan').innerText = person.slogan;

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