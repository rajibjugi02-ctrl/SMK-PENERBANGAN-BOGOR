document.getElementById('send-btn').addEventListener('click', function() {
    const forInput = document.getElementById('input-for');
    const messageInput = document.getElementById('input-message');
    const popup = document.getElementById('popup-success');

    // Cek jika kosong
    if (forInput.value.trim() === "" || messageInput.value.trim() === "") {
        alert("Harap isi semua kolom!");
        return;
    }

    // 1. Tampilkan Pop Up
    popup.style.display = 'flex';

    // 2. Kosongkan Form
    forInput.value = "";
    messageInput.value = "";

    // 3. Sembunyikan Pop Up otomatis setelah 2.5 detik
    setTimeout(function() {
        popup.style.display = 'none';
    }, 2500);
});