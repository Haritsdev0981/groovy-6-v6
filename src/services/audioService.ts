class AudioGenerator {
  private isMuted: boolean = false;
  private ambientAudio: HTMLAudioElement | null = null;
  private triumphAudio: HTMLAudioElement | null = null;
  private farewellAudio: HTMLAudioElement | null = null;

  constructor() {
    // Inisialisasi ditunda sampai interaksi pengguna untuk mematuhi kebijakan browser
  }

  public init() {
    // Inisialisasi audio jika belum ada
    if (!this.ambientAudio) {
      this.ambientAudio = new Audio('/audio/multo.mp3');
      this.ambientAudio.loop = true;
      this.ambientAudio.volume = this.isMuted ? 0 : 0.4; // Volume 40%
    }
    if (!this.triumphAudio) {
      this.triumphAudio = new Audio('/audio/success.mp3');
      this.triumphAudio.volume = this.isMuted ? 0 : 0.6; // Volume 60%
    }
    if (!this.farewellAudio) {
      this.farewellAudio = new Audio('/audio/fail.mp3');
      this.farewellAudio.volume = this.isMuted ? 0 : 0.6; // Volume 60%
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (this.ambientAudio) this.ambientAudio.volume = muted ? 0 : 0.4;
    if (this.triumphAudio) this.triumphAudio.volume = muted ? 0 : 0.6;
    if (this.farewellAudio) this.farewellAudio.volume = muted ? 0 : 0.6;
  }

  public stopAmbient() {
    if (this.ambientAudio) {
      this.ambientAudio.pause();
    }
  }

  public playAmbientOcean() {
    this.init();
    if (this.ambientAudio) {
      this.ambientAudio.currentTime = 0;
      this.ambientAudio.play().catch(e => console.warn("Gagal memutar audio ambient:", e));
    }
  }

  public playTriumphFanfare() {
    this.stopAmbient();
    this.init();
    if (this.triumphAudio) {
      this.triumphAudio.currentTime = 0;
      this.triumphAudio.play().catch(e => console.warn("Gagal memutar audio triumph:", e));
    }
  }

  public playFarewellSound() {
    this.stopAmbient();
    this.init();
    if (this.farewellAudio) {
      this.farewellAudio.currentTime = 0;
      this.farewellAudio.play().catch(e => console.warn("Gagal memutar audio farewell:", e));
    }
  }
}

export const audioGenerator = new AudioGenerator();

