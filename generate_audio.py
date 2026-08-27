from gtts import gTTS
import os

# Data kata (ambil dari JSON kamu)
data = [
    ("hewan", "singa"),
    ("hewan", "gajah"),
    ("hewan", "jerapah"),
    ("hewan", "zebra"),
    ("hewan", "monyet"),
    ("hewan", "panda"),
    ("hewan", "buaya"),
    ("hewan", "penguin"),
    ("hewan", "kangguru"),
    ("hewan", "lebah"),

    ("buah", "apel"),
    ("buah", "pisang"),
    ("buah", "semangka"),
    ("buah", "stroberi"),
    ("buah", "anggur"),
    ("buah", "nanas"),
    ("buah", "alpukat"),
    ("buah", "kelapa"),
    ("buah", "jeruk"),
    ("buah", "mangga"),

    ("warna", "merah"),
    ("warna", "biru"),
    ("warna", "kuning"),
    ("warna", "hijau"),
    ("warna", "oranye"),
    ("warna", "ungu"),
    ("warna", "hitam"),
    ("warna", "putih"),
    ("warna", "cokelat"),
    ("warna", "merah muda"),

    ("kendaraan", "mobil"),
    ("kendaraan", "sepeda"),
    ("kendaraan", "pesawat"),
    ("kendaraan", "kapal"),
    ("kendaraan", "kereta"),
    ("kendaraan", "helikopter"),
    ("kendaraan", "motor"),
    ("kendaraan", "bus"),
    ("kendaraan", "ambulans"),
    ("kendaraan", "roket"),

    ("benda", "laptop"),
    ("benda", "buku"),
    ("benda", "jam"),
    ("benda", "telepon"),
    ("benda", "gitar"),
    ("benda", "tas"),
    ("benda", "kacamata"),
    ("benda", "kursi"),
    ("benda", "payung"),
    ("benda", "teleskop")
]

# Generate audio
for kategori, kata in data:
    folder = f"assets/audio/{kategori}"
    os.makedirs(folder, exist_ok=True)

    tts = gTTS(text=kata, lang='id')
    filename = f"{folder}/{kata}.mp3"

    tts.save(filename)
    print(f"✔ Saved: {filename}")