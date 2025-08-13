// Anda bisa menggunakan Aladhan API untuk mendapatkan jadwal sholat
// Ganti dengan koordinat lokasi Anda
const latitude = -6.595038; // Contoh koordinat Cijeruk
const longitude = 106.790900; // Contoh koordinat Cijeruk

function getPrayerTimes() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    // Mengambil jadwal sholat dari API
    fetch(`http://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${latitude}&longitude=${longitude}&method=2`)
        .then(response => response.json())
        .then(data => {
            const times = data.data.timings;
            document.getElementById('subuh-time').innerText = times.Fajr;
            document.getElementById('dzuhur-time').innerText = times.Dhuhr;
            document.getElementById('ashar-time').innerText = times.Asr;
            document.getElementById('maghrib-time').innerText = times.Maghrib;
            document.getElementById('isya-time').innerText = times.Isha;

            // Memperbarui tanggal Hijriah
            const hijriDate = data.data.date.hijri;
            const hijriString = `${hijriDate.day} ${hijriDate.month.en} ${hijriDate.year} H`;
            document.getElementById('tanggal-hijriah').innerText = hijriString;
        })
        .catch(error => {
            console.error('Error fetching prayer times:', error);
            // Tampilkan pesan error atau jadwal default jika gagal
        });
}

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('current-time').innerText = `${hours}:${minutes}:${seconds}`;

    // Memperbarui tanggal Masehi
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('tanggal-masehi').innerText = now.toLocaleDateString('id-ID', options);
}

// Panggil fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    getPrayerTimes(); // Panggil pertama kali
    updateClock();    // Panggil pertama kali
    setInterval(updateClock, 1000); // Perbarui jam setiap detik
    // Atur interval untuk memperbarui jadwal sholat, misalnya setiap 24 jam
    setInterval(getPrayerTimes, 24 * 60 * 60 * 1000);
});