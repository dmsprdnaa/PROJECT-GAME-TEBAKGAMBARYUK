from gtts import gTTS
import os

# folder output
folder = "audio_huruf"
os.makedirs(folder, exist_ok=True)

# daftar huruf A-Z
huruf_list = [chr(i) for i in range(65, 91)]

# mapping pelafalan biar lebih natural (fonik Indonesia)
map_baca = {
    "A": "a", "B": "be", "C": "ce", "D": "de", "E": "e",
    "F": "ef", "G": "ge", "H": "ha", "I": "i", "J": "je",
    "K": "ka", "L": "el", "M": "em", "N": "en", "O": "o",
    "P": "pe", "Q": "kiu", "R": "er", "S": "es", "T": "te",
    "U": "u", "V": "ve", "W": "we", "X": "eks", "Y": "ye", "Z": "zet"
}

for huruf in huruf_list:
    text = map_baca[huruf]

    tts = gTTS(text=text, lang='id')
    filename = f"{folder}/{huruf.lower()}.mp3"

    tts.save(filename)
    print(f"✔ {filename} berhasil dibuat")

print("\n🎉 Semua audio huruf A-Z selesai!")