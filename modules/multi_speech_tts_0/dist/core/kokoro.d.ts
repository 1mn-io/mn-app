import { KokoroTTS } from 'kokoro-js';
export declare function loadKokoro(onProgress?: (p: number, msg: string) => void): Promise<KokoroTTS>;
export declare function listVoices(tts: KokoroTTS): {
    id: string;
    label: any;
    lang: any;
    gender: any;
}[];
export declare function synth(tts: KokoroTTS, text: string, voice: string, speed: number): Promise<Float32Array>;
export declare function chunkText(text: string, strategy: string, max: number): string[];
export declare function synthCue(tts: KokoroTTS, text: string, voice: string, baseSpeed: number, wpm: number | undefined, strategy: string, max: number): Promise<Float32Array>;
