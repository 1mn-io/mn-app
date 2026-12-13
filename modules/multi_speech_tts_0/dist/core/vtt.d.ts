export type Cue = {
    start: number;
    end: number;
    speakerId: string;
    speakerKey: string;
    speakerLabel: string;
    text: string;
};
export declare function toSec(t: string): number;
export declare function parseVTT(raw: string): Cue[];
export declare function extractSpeakers(cues: Cue[]): {
    key: string;
    label: string;
    count: number;
}[];
