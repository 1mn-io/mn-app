import { Cue } from './vtt';
export declare function run(tts: any, cues: Cue[], mapping: Record<string, string>, cfg: {
    speed: number;
    chunkStrategy: string;
    maxChunkChars: number;
    maxContextChars: number;
    timingMode: "vtt" | "sequential" | "natural";
    overlapPolicy: "truncate" | "allow";
}, onProgress: (p: number, msg: string) => void): Promise<Blob>;
