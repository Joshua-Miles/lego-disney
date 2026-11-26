import { useLoader } from "@react-three/fiber";
import { useMemo } from "react";
import { FileLoader } from "three";
import { parseSm } from "./parseSm";
import { BpmChange } from "./parseSm/types";

export type StepDirection = 'up' | 'down' | 'left' | 'right';

export type DanceStep = {
    direction: StepDirection
    timestamp: number
    duration: number
}


const beatsToMilliseconds = (beats: number, bpmChanges: BpmChange[]): number => {
    let timestamp = 0;
    let remainingBeats = beats;
    let i = 0;
    while (bpmChanges[i] !== null && bpmChanges[i].endOffset !== null && (bpmChanges[i].endOffset as number) < beats) {
        const bpm = bpmChanges[i].bpm;
        const durationInBeats = (bpmChanges[i].endOffset as number) - Math.max(bpmChanges[i].startOffset, 0);
        timestamp += durationInBeats * (60000 / bpm)
        remainingBeats -= durationInBeats
        i++;
    }
    if (!bpmChanges[i]) {
        throw Error('Failed converting beats to timestamp');
    }
    timestamp += remainingBeats * (60000 / bpmChanges[i].bpm);
    return timestamp;
}




const directionsArr = [
    'left',
    'down',
    'up',
    'right',
    'left',
    'down',
    'up',
    'right'
] as const;

export function useSteps(source: string, chartName: string) {
    const smFile = useLoader(FileLoader, source);
    return useMemo(() => {
        const sm = parseSm(smFile.toString());
        const chart = sm.charts[chartName];
        console.log(sm)
        const beatsPerMeasure = 4;
        const bpmChanges = chart.bpm.map(change => ({
            ...change,
            startOffset: change.startOffset * beatsPerMeasure,
            endOffset: change.endOffset ? change.endOffset * beatsPerMeasure : null
        }));
        const offset = chart.bpm[0].startOffset * -1;
        const offsetInMilliseconds = offset * beatsPerMeasure * (60000 / bpmChanges[0].bpm)

        const notes: DanceStep[] = []

        for (let arrow of chart.arrows) {
            const directions = [0, 1, 2, 3].filter(i => arrow.direction[i] === '1')
            for (let direction of directions) {
                notes.push({
                    direction: directionsArr[direction],
                    timestamp: beatsToMilliseconds(arrow.offset * beatsPerMeasure, bpmChanges) + offsetInMilliseconds,
                    duration: 0
                })
            }
        }

        const freezes = chart.freezes.map((freeze): DanceStep => ({
            direction: directionsArr[freeze.direction],
            timestamp: beatsToMilliseconds(freeze.startOffset * beatsPerMeasure, bpmChanges) + offsetInMilliseconds,
            duration: beatsToMilliseconds((freeze.endOffset - freeze.startOffset) * beatsPerMeasure, bpmChanges) - 250
        }))

        return [
            ...notes.filter(note => note.direction !== undefined),
            ...freezes
        ].sort((a, b) => a.timestamp - b.timestamp)
    }, [source])
}