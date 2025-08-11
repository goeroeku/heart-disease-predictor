// Menunggu hingga seluruh halaman HTML selesai dimuat sebelum menjalankan script
document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Pilih Semua Elemen HTML yang Dibutuhkan ---
  const predictionForm = document.getElementById("prediction-form");
  const resultCard = document.getElementById("result-card");
  const resultIcon = document.getElementById("result-icon");
  const resultText = document.getElementById("result-text");
  const confidenceBar = document.getElementById("confidence-bar");
  const confidenceText = document.getElementById("confidence-text");

  // --- 2. Tambahkan Event Listener pada Formulir ---
  predictionForm.addEventListener("submit", async (event) => {
    // Mencegah perilaku default formulir (yang akan me-refresh halaman)
    event.preventDefault();

    // Tampilkan loading state pada tombol (opsional, tapi baik untuk UX)
    const submitButton = predictionForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = "Menganalisis...";
    submitButton.disabled = true;

    // Sembunyikan kartu hasil sebelumnya jika ada
    resultCard.classList.add("hidden");

    // --- 3. Kumpulkan Data dari Formulir ---
    // Gunakan FormData untuk mengambil semua nilai dari input
    const formData = new FormData(predictionForm);

    // Ubah FormData menjadi objek JavaScript biasa
    const dataToSend = {};
    formData.forEach((value, key) => {
      dataToSend[key] = value;
    });

    // --- 4. Kirim Data ke Backend Flask ---
    try {
      const response = await fetch("/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        // Jika server mengembalikan error (misal: 400, 500)
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      // --- 5. Tampilkan Hasil Prediksi ---
      displayResults(result);
    } catch (error) {
      // Tangani jika terjadi error pada jaringan atau server
      console.error("Error saat melakukan prediksi:", error);
      // Tampilkan pesan error kepada pengguna (opsional)
      resultText.textContent = "Gagal melakukan analisis. Silakan coba lagi.";
      resultText.classList.remove("text-red-400", "text-green-400");
      resultIcon.innerHTML = "";
      resultCard.classList.remove("hidden");
    } finally {
      // Kembalikan tombol ke keadaan semula setelah selesai
      submitButton.innerHTML = originalButtonText;
      submitButton.disabled = false;
    }
  });

  // --- Fungsi Helper untuk Menampilkan Hasil ---
  function displayResults(data) {
    const { prediction, confidence } = data;
    const confidencePercent = (confidence * 100).toFixed(2);

    // Ikon untuk hasil prediksi (SVG)
    const highRiskIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    const lowRiskIcon = `<svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;

    // Hapus kelas warna sebelumnya
    resultText.classList.remove("text-red-400", "text-green-400");

    if (prediction === 1) {
      // Jika hasil prediksi adalah 'Sakit'
      resultIcon.innerHTML = highRiskIcon;
      resultText.textContent = "Risiko Tinggi";
      resultText.classList.add("text-red-400");
    } else {
      // Jika hasil prediksi adalah 'Sehat'
      resultIcon.innerHTML = lowRiskIcon;
      resultText.textContent = "Risiko Rendah";
      resultText.classList.add("text-green-400");
    }

    // Update confidence bar dan text
    confidenceBar.style.width = `${confidencePercent}%`;
    confidenceText.textContent = `${confidencePercent}%`;

    // Tampilkan kartu hasil dengan animasi fade-in
    resultCard.classList.remove("hidden");
  }
});
