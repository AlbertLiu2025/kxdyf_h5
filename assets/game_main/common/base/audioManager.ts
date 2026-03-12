import { sys } from "cc";
import { AudioSource } from "cc";
import { AudioClip } from "cc";
import { LocalStorage } from "framework/localStorage/LocalStorage";
import { ResLoader } from "framework/utils/ResLoader";
import path from "path";

let C_LOCAL_CACHE_KEY = {
  MUSIC: "key_value_music",
  SOUND: "key_value_sound"
}

let resLoader = ResLoader.getInstance()

/**音频管理器 */
export class AudioMgr {
  protected _clipList: Map<string, AudioClip>;
  protected _soundAudioSource: AudioSource;
  protected _musicAudioSource: AudioSource;

  private static instance = null;

  private _isLoading: boolean;

  public static getInstance(): AudioMgr {
    if (!AudioMgr.instance) {
      AudioMgr.instance = new AudioMgr();
    }
    return AudioMgr.instance;
  }


  private _isPlayMusic: boolean;
  public get isPlayMusic(): boolean {
    return this._isPlayMusic;
  }
  public set isPlayMusic(v: boolean) {
    this._isPlayMusic = v;
    LocalStorage.set(C_LOCAL_CACHE_KEY.MUSIC, v == true ? "1" : "0");
    // this.playMusic();
  }

  private _isPlaySound: boolean;
  public get isPlaySound(): boolean {
    return this._isPlaySound;
  }
  public set isPlaySound(v: boolean) {
    LocalStorage.set(C_LOCAL_CACHE_KEY.SOUND, v == true ? "1" : "0");
    this._isPlaySound = v;
  }

  constructor() {
    this._isLoading = false;
    this._clipList = new Map();
    this._soundAudioSource = new AudioSource();
    this._musicAudioSource = new AudioSource();
    // this._soundAudioSource.volume = 0.5;
    this._musicAudioSource.volume = 0.1;
    this._soundAudioSource.volume = 0.4;
  }

  public async init() {
    //加载公共音乐
    this._isLoading = true;
    let key_music = LocalStorage.get(C_LOCAL_CACHE_KEY.MUSIC,"1");
    let key_sound = LocalStorage.get(C_LOCAL_CACHE_KEY.SOUND,"1");

    if (key_music === null) {
      LocalStorage.set(C_LOCAL_CACHE_KEY.MUSIC, "1");
      key_music = "1";
    }

    if (key_sound === null) {
      LocalStorage.set(C_LOCAL_CACHE_KEY.SOUND, "1");
      key_sound = "1";
    }

    this._isPlayMusic = key_music === "1";
    this._isPlaySound = key_sound === "1";

  }

  public async playSound(key: string) {
    console.log("playSound:", key)
    if (!this._isLoading || !this._isPlaySound) {
      return;
    }
    if (this._clipList[key]) {
      this._soundAudioSource.playOneShot(this._clipList[key]);
    } else {
      let clip = await this.loadAudioClip(key);
      this._clipList[key] = clip;
      this._soundAudioSource.playOneShot(this._clipList[key]);
    }
  }

  public async playMusic(path: string) {
    if (!this._isLoading) return;

    if (this._isPlayMusic) {
      this.stopMusic();
      let clip = await this.loadAudioClip(path);
      this._musicAudioSource.clip = clip
      this._musicAudioSource.loop = true;
      this._musicAudioSource.play();
    } else {
      this.stopMusic();
    }
  }

  private loadAudioClip(path: string) {
    return new Promise<AudioClip>((resolve, reject) => {
      resLoader.loadAudioClip(path, (err, clip: AudioClip) => {
        if (err) {
          console.log("loadAudioClip error:",path,err);
          reject();
        }
        else {
          resolve(clip);
        }
      });
    })

  }

  /**
   * stopMusic
   */
  public stopMusic() {
    this._musicAudioSource.stop();
  }
}

export const kAudioMrg = AudioMgr.getInstance()