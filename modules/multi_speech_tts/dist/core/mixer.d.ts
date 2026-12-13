export declare function scheduleMix(clips: Array<{
    start: number;
    end: number;
    pcm: Float32Array;
}>, mode: "vtt" | "sequential" | "natural", overlapPolicy: "truncate" | "allow"): Promise<AudioBuffer>;
export declare function toWav(buffer: AudioBuffer): Blob;
