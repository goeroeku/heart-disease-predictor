# --- 1. Impor Library yang Dibutuhkan ---
from flask import Flask, request, jsonify, render_template
import joblib
import numpy as np
import os

# --- 2. Inisialisasi Aplikasi Flask ---
app = Flask(__name__)

# --- 3. Muat Model dan Scaler ---
# Tentukan path ke folder model
model_dir = 'models'
model_path = os.path.join(model_dir, 'model_knn.joblib')
scaler_path = os.path.join(model_dir, 'scaler.joblib')

# Muat file model dan scaler
# Gunakan try-except untuk menangani error jika file tidak ditemukan
try:
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    print("Model dan scaler berhasil dimuat.")
except FileNotFoundError:
    model = None
    scaler = None
    print(f"Error: Pastikan file 'model_knn.joblib' dan 'scaler.joblib' ada di dalam folder '{model_dir}'.")
    # Anda bisa menambahkan logika untuk menghentikan aplikasi jika model tidak ada
    # exit()

# --- 4. Definisikan Route untuk Halaman Utama ---
@app.route('/')
def home():
    """
    Fungsi ini akan dijalankan saat pengguna mengakses halaman utama.
    Ia akan menampilkan file 'index.html'.
    """
    return render_template('index.html')

# --- 5. Definisikan Route untuk Prediksi ---
@app.route('/predict', methods=['POST'])
def predict():
    """
    Fungsi ini akan dijalankan saat ada permintaan POST ke '/predict'.
    Ini akan menerima data pasien, melakukan prediksi, dan mengembalikan hasilnya.
    """
    # Periksa apakah model sudah berhasil dimuat
    if model is None or scaler is None:
        return jsonify({'error': 'Model atau scaler tidak tersedia. Periksa log server.'}), 500

    try:
        # Ambil data JSON dari permintaan
        data = request.get_json()

        # Ekstrak semua 13 fitur dari data
        # Urutan harus sama persis dengan saat training model
        features = [
            float(data['age']),
            float(data['sex']),
            float(data['cp']),
            float(data['trestbps']),
            float(data['chol']),
            float(data['fbs']),
            float(data['restecg']),
            float(data['thalach']),
            float(data['exang']),
            float(data['oldpeak']),
            float(data['slope']),
            float(data['ca']),
            float(data['thal'])
        ]

        # Ubah list fitur menjadi NumPy array 2D
        # Model scikit-learn mengharapkan input dalam bentuk 2D
        final_features = np.array([features])

        # Lakukan scaling pada data baru menggunakan scaler yang sudah dimuat
        scaled_features = scaler.transform(final_features)

        # Lakukan prediksi menggunakan model yang sudah dimuat
        prediction = model.predict(scaled_features)

        # Dapatkan probabilitas prediksi
        # predict_proba mengembalikan probabilitas untuk setiap kelas [prob_kelas_0, prob_kelas_1]
        probability = model.predict_proba(scaled_features)

        # Ambil probabilitas untuk kelas yang diprediksi
        confidence = probability[0][prediction[0]]

        # Kirim kembali hasil dalam format JSON
        return jsonify({
            'prediction': int(prediction[0]),
            'confidence': float(confidence)
        })

    except Exception as e:
        # Tangani jika terjadi error (misalnya, data tidak lengkap)
        return jsonify({'error': str(e)}), 400

# --- 6. Jalankan Aplikasi ---
if __name__ == '__main__':
    # debug=True akan membuat server otomatis restart saat ada perubahan kode
    # dan menampilkan pesan error yang lebih detail di browser.
    # Matikan debug=True saat aplikasi sudah siap untuk production.
    app.run(debug=True)
