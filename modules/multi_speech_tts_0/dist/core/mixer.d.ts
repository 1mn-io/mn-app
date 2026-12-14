export declare function scheduleMix(clips: Array<{
    start: number;
    end: number;
    pcm: Float32Array;
    pause_before?: number;
    pause_after?: number;
}>, mode: "vtt" | "sequential" | "natural" | "sequential_chain", overlapPolicy: "truncate" | "allow", pauseUnitMultiplier?: number): Promise<{
    buffer: AudioBuffer;
    timings: Array<{
        start: number;
        end: number;
    }>;
}>;
export declare function toWav(buffer: AudioBuffer): Blob;
