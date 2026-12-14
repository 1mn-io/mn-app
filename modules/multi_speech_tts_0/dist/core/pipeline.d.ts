import { Cue } from './vtt';
export declare function run(tts: any, cues: Cue[], mapping: Record<string, string>, cfg: {
    speed: number;
    chunkStrategy: string;
    maxChunkChars: number;
    maxContextChars: number;
    timingMode: "vtt" | "sequential" | "natural" | "sequential_chain";
    overlapPolicy: "truncate" | "allow";
    pauseUnit: "ms" | "sec";
}, onProgress: (p: number, msg: string) => void): Promise<{
    wav: Blob;
    vtt: string;
    json: string;
}>;
