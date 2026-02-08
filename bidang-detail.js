const bidangData = {
    "1": {
        name: "BIDANG 1",
        image: "https://i.ibb.co.com/Q3tfZd6d/twinkling-watermelon-cast-removebg-preview.png",
        label: "Tentang Bidang 1",
        desc1: "Bidang 1 hadir sebagai kompas spiritual bagi taruna-taruni, memastikan setiap langkah perjuangan selalu beriringan dengan nilai Ketuhanan.",
        desc2: "Fokus utama kami adalah pembinaan mental spiritual dan karakter religius di lingkungan penerbangan."
    },
    "2": {
        name: "BIDANG 2",
        image: "https://i.ibb.co.com/DgggL9R9/download-6-removebg-preview.png",
        label: "Tentang Bidang 2",
        desc1: "Bidang 2 membina budi pekerti luhur dan akhlak mulia guna menciptakan disiplin tinggi.",
        desc2: "Kami bertanggung jawab atas tata tertib dan etika perilaku taruna/taruni sehari-hari."
    },
    "3": {
        name: "BIDANG 3",
        image: "https://i.ibb.co.com/Q3tfZd6d/twinkling-watermelon-cast-removebg-preview.png",
        label: "Tentang Bidang 3",
        desc1: "Berfokus pada pembinaan kepribadian unggul, wawasan kebangsaan, dan bela negara.",
        desc2: "Kami mengelola kegiatan upacara dan pelestarian nilai-nilai patriotisme sekolah."
    },
    "4": {
        name: "BIDANG 4",
        image: "https://i.ibb.co.com/DgggL9R9/download-6-removebg-preview.png",
        label: "Tentang Bidang 4",
        desc1: "Wadah pembinaan prestasi akademik, seni, dan olahraga sesuai minat bakat taruna.",
        desc2: "Kami mendorong kompetisi sehat dan pengembangan kreativitas di berbagai bidang lomba."
    },
    "5": {
        name: "BIDANG 5",
        image: "https://i.ibb.co.com/Q3tfZd6d/twinkling-watermelon-cast-removebg-preview.png",
        label: "Tentang Bidang 5",
        desc1: "Menangani pendidikan politik, demokrasi, hak asasi manusia, dan lingkungan hidup.",
        desc2: "Kami melatih kepekaan sosial dan tanggung jawab taruna terhadap alam dan masyarakat."
    },
    "6": {
        name: "BIDANG 6",
        image: "https://i.ibb.co.com/DgggL9R9/download-6-removebg-preview.png",
        label: "Tentang Bidang 6",
        desc1: "Bidang kreativitas, keterampilan, dan kewirausahaan taruna/taruni.",
        desc2: "Kami membekali taruna dengan jiwa entrepreneur dan keterampilan praktis untuk masa depan."
    },
    "7": {
        name: "BIDANG 7",
        image: "https://i.ibb.co.com/Q3tfZd6d/twinkling-watermelon-cast-removebg-preview.png",
        label: "Tentang Bidang 7",
        desc1: "Deskripsi singkat mengenai Bidang 7 dan fokus utamanya dalam organisasi.",
        desc2: "Penjelasan lebih lanjut tentang tanggung jawab dan kegiatan Bidang 7."
    },
    "8": {
        name: "BIDANG 8",
        image: "https://i.ibb.co.com/DgggL9R9/download-6-removebg-preview.png",
        label: "Tentang Bidang 8",
        desc1: "Deskripsi singkat mengenai Bidang 8 dan fokus utamanya dalam organisasi.",
        desc2: "Penjelasan lebih lanjut tentang tanggung jawab dan kegiatan Bidang 8."
    },
    "9": {
        name: "BIDANG 9",
        image: "https://i.ibb.co.com/Q3tfZd6d/twinkling-watermelon-cast-removebg-preview.png",
        label: "Tentang Bidang 9",
        desc1: "Deskripsi singkat mengenai Bidang 9 dan fokus utamanya dalam organisasi.",
        desc2: "Penjelasan lebih lanjut tentang tanggung jawab dan kegiatan Bidang 9."
    },
    "10": {
        name: "BIDANG 10",
        image: "https://i.ibb.co.com/DgggL9R9/download-6-removebg-preview.png",
        label: "Tentang Bidang 10",
        desc1: "Deskripsi singkat mengenai Bidang 10 dan fokus utamanya dalam organisasi.",
        desc2: "Penjelasan lebih lanjut tentang tanggung jawab dan kegiatan Bidang 10."
    }
};

document.addEventListener("DOMContentLoaded", function() {
    // Menangkap ID dari URL browser
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    
    // Mencocokkan ID dengan database bidangData
    const data = bidangData[id];

    if (data) {
        // Mengupdate teks dan gambar secara otomatis
        document.getElementById('b-name').innerText = data.name;
        document.getElementById('b-image').src = data.image;
        document.getElementById('b-label-tentang').innerText = data.label;
        document.getElementById('b-desc1').innerText = data.desc1;
        document.getElementById('b-desc2').innerText = data.desc2;
        
        // Mengubah title browser agar sesuai
        document.title = "Detail " + data.name + " - SMK Penerbangan";
    }
});