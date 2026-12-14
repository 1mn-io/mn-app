export type Cue = {
    start: number;
    end: number;
    speakerId: string;
    speakerKey: string;
    speakerLabel: string;
    text: string;
    wpm?: number;
    pause_before?: number;
    pause_after?: number;
    rawMeta?: string;
    source?: "vtt" | "json";
};
export declare function toSec(t: string): number;
export declare function formatVTTTime(seconds: number): string;
export declare function parseVTT(raw: string): Cue[];
export declare function generateVTT(cues: Cue[], timings: Array<{
    start: number;
    end: number;
}>): string;
export declare function parseJSON(raw: string): Cue[];
export declare function generateJSON(cues: Cue[], timings: Array<{
    start: number;
    end: number;
}>): string;
export declare function extractSpeakers(cues: Cue[]): {
    key: string;
    label: string;
    count: number;
}[];
