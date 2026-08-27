import { Injectable } from '@angular/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

@Injectable({
  providedIn: 'root'
})
export class AudioService {

  // ======================
  // 🎵 STATE AUDIO
  // ======================
  bgm: HTMLAudioElement | null = null;

  bgmVolume: number = 0.5;
  sfxVolume: number = 0.8;

  private isBgmPlaying: boolean = false;

  constructor() {
    this.loadSettings();
  }

  // ======================
  // 💾 PERSISTENCE
  // ======================
  private loadSettings() {
    const savedBgm = localStorage.getItem('bgmVolume');
    const savedSfx = localStorage.getItem('sfxVolume');
    
    if (savedBgm !== null) this.bgmVolume = parseFloat(savedBgm);
    if (savedSfx !== null) this.sfxVolume = parseFloat(savedSfx);
  }

  private saveSettings() {
    localStorage.setItem('bgmVolume', this.bgmVolume.toString());
    localStorage.setItem('sfxVolume', this.sfxVolume.toString());
  }

  // ======================
  // 🎵 BGM CONTROL (BACKGROUND MUSIC)
  // ======================
  playBgm() {
    if (!this.bgm) {
      this.bgm = new Audio('assets/audio/bgm/background.mp3');
      this.bgm.loop = true;
    }

    if (this.isBgmPlaying) {
      this.bgm.volume = this.bgmVolume;
      return;
    }

    this.bgm.volume = this.bgmVolume;
    
    this.bgm.play()
      .then(() => {
        this.isBgmPlaying = true;
      })
      .catch(err => {
        console.warn('Audio play tertunda:', err);
        this.isBgmPlaying = false;
      });
  }

  stopBgm() {
    if (!this.bgm) return;
    this.bgm.pause();
    this.bgm.currentTime = 0;
    this.bgm = null;
    this.isBgmPlaying = false;
  }

  pauseBgm() {
    if (this.bgm) {
      this.bgm.pause();
    }
  }

  resumeBgm() {
    if (this.bgm) {
      this.bgm.volume = this.bgmVolume;
      this.bgm.play().catch(err => console.warn('Gagal resume BGM:', err));
    }
  }

  // ======================
  // 🎚️ VOLUME CONTROL BGM
  // ======================
  setBgmVolume(val: number) {
    this.bgmVolume = val;
    this.saveSettings();
    console.log(`BGM Volume set to: ${val}`);

    if (this.bgm) {
      this.bgm.volume = val;
      console.log(`Audio object volume updated to: ${this.bgm.volume}`);
    } else {
      console.warn('BGM object not initialized yet.');
    }
  }

  getBgmVolume() {
    return this.bgmVolume;
  }

  // ======================
  // 🔊 VOLUME CONTROL SFX
  // ======================
  setSfxVolume(val: number) {
    this.sfxVolume = val;
    this.saveSettings();
  }

  getSfxVolume() {
    return this.sfxVolume;
  }

  // ======================
  // 🔊 SFX PLAYER
  // ======================
  playSfx(file: string) {
    const fileName = file.toLowerCase().trim();
    const paths = [
      `assets/audio/assets/audio/sfx/${fileName}.mp3`,
      `assets/audio/sfx/${fileName}.mp3`
    ];

    this.playWithFallback(paths, () => {
      if (fileName === 'wrong') {
        this.speakTTS('Salah');
      } else if (fileName === 'correct') {
        this.speakTTS('Benar');
      }
    });
  }

  playLetter(char: string) {
    if (!char) return;
    const paths = [
      `assets/audio/huruf/${char.toLowerCase()}.mp3`,
      `assets/audio/assets/audio/huruf/${char.toLowerCase()}.mp3`
    ];
    this.playWithFallback(paths, () => {
      this.speakTTS(char);
    });
  }

  /**
   * 🔥 Putar suara nama jawaban
   * Coba file MP3 dulu, kalau tidak ada langsung pakai Native TTS
   */
  playVoice(category: string, name: string) {
    if (!category || !name) return;
    const cat = category.toLowerCase().trim();
    const nameClean = name.toLowerCase().trim();
    const fileName = nameClean.replace(/\s/g, '');
    
    const paths = [
      `assets/audio/assets/audio/${cat}/${fileName}.mp3`,
      `assets/audio/assets/audio/${cat}/${nameClean}.mp3`,
      `assets/audio/${cat}/${fileName}.mp3`,
      `assets/audio/${cat}/${nameClean}.mp3`
    ];

    this.playWithFallback(paths, () => {
      // 🔥 File MP3 tidak ditemukan → pakai Native TTS (Capacitor plugin)
      console.log(`Audio file tidak ada untuk "${name}", menggunakan TTS native.`);
      this.speakTTS(name);
    });
  }

  /**
   * Suara klik standar untuk feedback tombol
   */
  playClick() {
    const paths = [
      `assets/audio/sfx/click.mp3`,
      `assets/audio/assets/audio/sfx/click.mp3`,
      `assets/audio/sfx/pop.mp3`
    ];
    this.playWithFallback(paths);
  }

  /**
   * Helper: coba memutar audio dari beberapa path secara berurutan
   */
  private playWithFallback(paths: string[], onAllFailed?: () => void) {
    const tryPlay = (index: number) => {
      if (index >= paths.length) {
        if (onAllFailed) onAllFailed();
        return;
      }

      const sound = new Audio();
      sound.volume = this.sfxVolume;

      let alreadyHandled = false;
      const handleNext = () => {
        if (!alreadyHandled) {
          alreadyHandled = true;
          tryPlay(index + 1);
        }
      };

      sound.onerror = () => handleNext();
      sound.src = paths[index];
      
      sound.play()
        .catch(() => handleNext());
    };

    tryPlay(0);
  }

  // ======================
  // 🔊 NATIVE TTS (Capacitor Plugin)
  // Bekerja di Android WebView — tidak seperti Web Speech API
  // ======================
  private speakTTS(text: string) {
    TextToSpeech.speak({
      text: text,
      lang: 'id-ID',
      rate: 1.0,
      volume: this.sfxVolume
    }).catch(err => {
      console.error('Native TTS gagal:', err);
      // Fallback terakhir: Web Speech API (untuk browser desktop/testing)
      this.webSpeechFallback(text);
    });
  }

  /**
   * Fallback Web Speech API (hanya untuk testing di browser desktop)
   */
  private webSpeechFallback(text: string) {
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 1.0;
      utterance.volume = this.sfxVolume;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Web Speech TTS juga gagal:', e);
    }
  }
}

