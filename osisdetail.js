// DATA ANGGOTA OSIS (Edit teks di sini sesuai kebutuhan)
const osisData = {
    "ketua": {
        role: "KETUA OSIS",
        image: "assets/ketua.png",
        visi: "Menjadikan OSIS sebagai wadah aspirasi yang inklusif, inovatif, dan berlandaskan kekeluargaan untuk seluruh siswa.",
        misi: [
            "Membuka 'Kotak Aspirasi' digital untuk mendengar ide teman-teman.",
            "Mengadakan event kreatif yang mengikuti tren masa kini.",
            "Menciptakan lingkungan sekolah yang nyaman dan solid."
        ]
    },
    "wakil": {
        role: "WAKIL KETUA",
        image: "assets/wakil.png",
        visi: "Mendampingi ketua dalam mewujudkan kedisiplinan dan sinergi antar ekstrakurikuler.",
        misi: [
            "Mengoptimalkan koordinasi antar sekbid.",
            "Mengawasi pelaksanaan program kerja agar tepat sasaran.",
            "Menjadi jembatan komunikasi antara siswa dan guru."
        ]
    },
    "sekretaris": {
        role: "SEKRETARIS",
        image: "assets/sekretaris.png",
        visi: "Tertib administrasi untuk organisasi yang transparan dan akuntabel.",
        misi: [
            "Digitalisasi arsip dan surat menyurat.",
            "Menyusun jadwal kegiatan yang rapi dan terpublikasi.",
            "Membuat notulensi rapat yang jelas untuk evaluasi."
        ]
    },
    "bendahara1": {
        role: "BENDAHARA 1",
        image: "assets/bendahara1.png",
        visi: "Pengelolaan keuangan yang jujur, transparan, dan efisien.",
        misi: [
            "Membuat laporan keuangan bulanan yang bisa diakses pengurus.",
            "Mengalokasikan dana kegiatan seefektif mungkin.",
            "Mencari sumber pendanaan kreatif (danus)."
        ]
    },
    "bendahara2": {
        role: "BENDAHARA 2",
        image: "assets/bendahara2.png",
        visi: "Membantu kelancaran sirkulasi keuangan untuk setiap event.",
        misi: [
            "Membantu pencatatan uang masuk dan keluar harian.",
            "Mengelola uang kas rutin dengan disiplin.",
            "Bertanggung jawab atas inventaris keuangan."
        ]
    }
};

// LOGIKA HALAMAN DETAIL
document.addEventListener("DOMContentLoaded", function() {
    // Cek apakah kita sedang di halaman detail
    if (window.location.pathname.includes("detail-osis.html")) {
        
        // Ambil parameter ID dari URL (contoh: ?id=ketua)
        const params = new URLSearchParams(window.location.search);
        const memberId = params.get('id');

        // Cari data berdasarkan ID
        const data = osisData[memberId];

        if (data) {
            // Masukkan data ke HTML
            document.getElementById('d-role').innerText = data.role;
            document.getElementById('d-image').src = data.image;
            document.getElementById('d-visi').innerText = data.visi;
            
            // Masukkan list Misi
            const misiList = document.getElementById('d-misi');
            misiList.innerHTML = ""; // Kosongkan dulu
            data.misi.forEach(item => {
                const li = document.createElement('li');
                li.innerText = item;
                misiList.appendChild(li);
            });
        } else {
            // Jika ID tidak ditemukan
            document.querySelector('.detail-card').innerHTML = "<h2 style='padding:50px;'>Data Anggota Tidak Ditemukan</h2>";
        }
    }
});
// Contoh cara memasukkan data agar masuk ke kolom yang benar
const data = {
    role: "KETUA OSIS",
    image: "assets/ketua.png",
    visi: "<p>Menjadikan OSIS sebagai wadah aspirasi yang inklusif, inovatif, dan berlandaskan kekeluargaan.</p>",
    misi: "<ul><li>Membuka kotak aspirasi digital.</li><li>Mengadakan event kreatif.</li><li>Membangun sinergi ekskul.</li></ul>"
};

document.getElementById('p-role').innerText = data.role;
document.getElementById('p-image').src = data.image;
document.getElementById('p-visi').innerHTML = data.visi;
document.getElementById('p-misi').innerHTML = data.misi;
