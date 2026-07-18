const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxBZLpmD9sp_nr9gtzFS5FwWGEw6e3PUIP_UdKynKQn_2cmsgaLYlRMLYP2F49w8_bH/exec";

let html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    {
        fps: 20, // lebih cepat (bisa diganti 30 kalau HP kuat)
        qrbox: { width: 250, height: 250 }
    }
);

function onScanSuccess(decodedText) {

    // Hentikan scanner sementara
    html5QrcodeScanner.pause();

    // Sembunyikan kamera
    document.getElementById("reader").style.display = "none";

    // Tampilkan loading
    document.getElementById("status").innerHTML = `
        <h2>⏳ Mengecek tiket...</h2>
    `;

    fetch(WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
            ticket: decodedText
        })
    })

    .then(res => res.json())

    .then(data => {

        if (data.status == "success") {

            document.getElementById("status").innerHTML = `
                <h1 style="color:green;">✅ BERHASIL</h1>
                <h2>${data.nama}</h2>
                <h2>Meja ${data.meja}</h2>
            `;

        }

        else if (data.status == "used") {

            document.getElementById("status").innerHTML = `
                <h1 style="color:orange;">⚠️ SUDAH CHECK-IN</h1>
                <h2>${data.nama}</h2>
            `;

        }

        else {

            document.getElementById("status").innerHTML = `
                <h1 style="color:red;">❌ TIKET TIDAK DITEMUKAN</h1>
            `;

        }

        document.getElementById("nextScan").style.display = "block";

    })

    .catch(error => {

        console.error(error);

        document.getElementById("status").innerHTML = `
            <h1 style="color:red;">❌ Gagal koneksi server</h1>
        `;

        document.getElementById("nextScan").style.display = "block";

    });

}

html5QrcodeScanner.render(onScanSuccess);

document.getElementById("nextScan").onclick = function () {

    // Tampilkan kamera lagi
    document.getElementById("reader").style.display = "block";

    // Reset status
    document.getElementById("status").innerHTML =
        "Silakan scan tiket";

    // Sembunyikan tombol
    document.getElementById("nextScan").style.display = "none";

    // Lanjut scan
    html5QrcodeScanner.resume();

};
