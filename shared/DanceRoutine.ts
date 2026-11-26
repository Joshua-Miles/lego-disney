import { AVPlaybackSource } from "expo-av";

export type DanceRoutine = {
    title: string;
    chartName: string;
    song: AVPlaybackSource;
    smFile: string;
}
