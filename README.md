# HeartGuard: Aplikasi Web Prediksi Penyakit Jantung

HeartGuard adalah aplikasi web interaktif yang dibangun menggunakan framework Flask (Python) untuk memprediksi risiko penyakit jantung pada seorang pasien. Aplikasi ini menggunakan model _machine learning_ (K-Nearest Neighbors) yang telah dilatih sebelumnya untuk memberikan prediksi secara _real-time_ berdasarkan data klinis yang dimasukkan oleh pengguna.

![Contoh Tampilan Aplikasi](screenshot.png)
_Catatan: Tampilan HeartGuard._

---

## ✨ Fitur Utama

- **Antarmuka Modern**: Desain UI/UX yang bersih, minimalis, dan responsif dengan tema gelap (_dark mode_) dan efek _glassmorphism_.
- **Prediksi Instan**: Mendapatkan hasil prediksi secara dinamis tanpa perlu me-refresh halaman berkat teknologi AJAX.
- **Informatif**: Hasil tidak hanya menampilkan label ("Risiko Tinggi" / "Risiko Rendah"), tetapi juga **tingkat keyakinan (probabilitas)** dari model dalam bentuk persentase dan progress bar.
- **Backend Andal**: Dibangun di atas Flask, sebuah micro-framework Python yang ringan dan cepat.
- **Model Tersimpan**: Menggunakan model dan scaler yang telah disimpan dengan `joblib` untuk konsistensi prediksi.

## 🛠️ Teknologi yang Digunakan

- **Backend**: Python, Flask
- **Machine Learning**: Scikit-learn, Joblib, NumPy
- **Frontend**: HTML, Tailwind CSS, JavaScript (Fetch API)

## 📁 Struktur Proyek

```text
/heart-disease-predictor
│
├── app.py                  # Logika utama backend Flask
│
├── /models/                # Menyimpan model ML & scaler
│   ├── knn_model.joblib
│   └── scaler.joblib
│
├── /static/                # Aset frontend
│   ├── /js/
│   │   └── main.js         # Logika interaktivitas frontend
│   └── /img/               # Folder untuk gambar
│       └── favicon.png     # Ikon untuk tab browser
│
├── /templates/             # File template HTML
│   └── index.html          # Halaman utama aplikasi
│
├── requirements.txt        # Daftar dependensi Python
└── README.md               # File ini
```

## 🚀 Instalasi dan Cara Menjalankan

Berikut adalah langkah-langkah untuk menjalankan aplikasi ini di lingkungan lokal Anda.

### 1. Prasyarat

- Python 3.8 atau versi lebih baru.
- `pip` (package installer untuk Python).

### 2. Setup

**a. Clone Repository**

```bash
git clone https://github.com/goeroeku/heart-disease-predictor
cd heart-disease-predictor
```

**b. Buat dan Aktifkan Virtual Environment (Direkomendasikan)**

- **Windows**:

  ```bash
  python -m venv venv
  .\venv\Scripts\activate
  ```

- **macOS / Linux**:

  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

**c. Install Dependensi**

Install semua library Python yang dibutuhkan menggunakan file `requirements.txt`.

```bash
pip install -r requirements.txt
```

**d. Siapkan Model**

Pastikan Anda sudah menempatkan file model dan scaler yang telah dilatih ke dalam folder `/models`:

- `models/knn_model.joblib`
- `models/scaler.joblib`

### 3. Menjalankan Aplikasi

Setelah semua setup selesai, jalankan server Flask dengan perintah berikut:

```bash
python app.py
```

Aplikasi akan berjalan dan dapat diakses melalui browser di alamat:
**http://127.0.0.1:5000**

## 💡 Cara Menggunakan

1. Buka aplikasi di browser.
2. Isi semua 13 kolom pada formulir dengan data pasien yang relevan.
3. Klik tombol **"Prediksi Risiko"**.
4. Hasil analisis akan muncul secara dinamis di bawah formulir.

---

## ✍️ Author

- **Nama**: Agus Indra Cahaya
- **Email**: [goeroeku@gmail.com](mailto:goeroeku@gmail.com)

---

### ⚠️ Disclaimer Medis

Aplikasi ini dibuat untuk tujuan **edukasi dan demonstrasi proyek** semata. Hasil prediksi dari model ini **TIDAK DAPAT DIJADIKAN SEBAGAI PENGGANTI** diagnosis, nasihat, atau penanganan medis profesional. Selalu konsultasikan kondisi kesehatan Anda dengan dokter atau tenaga medis yang berkualifikasi.
