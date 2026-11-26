import { Audio } from "expo-av";
import { useEffect, useRef, useState } from "react";
import { DanceStep, fadeOut } from "shared";
import { Dance, DanceState } from "./Dance";
import { useGame } from "game/GameContext";

const FRAMES_PER_SECOND = 1000 / 60;

export function useDance(song: Audio.Sound | null, steps: DanceStep[], numberOfPlayers: number, onFinished?: (dance: Dance) => any, autoPlay: boolean = true) {
    const game = useGame();
    const [danceState, setDanceState] = useState<DanceState>({
        currentTimestamp: 0,
        score: 0,
        players: new Array(numberOfPlayers).fill(null).map(() => ({
            stepTimes: [],
            releaseTimes: [],
            score: 0,
            health: 5,
            feedback: null
        }))
    })

    const hasFinishedRef = useRef(false);

    const dance = new Dance(steps, danceState, setDanceState);

    const danceRef = useRef(dance);
    danceRef.current = dance;

    if (autoPlay) {
        useEffect(() => {
            if (game.isPaused) {
                song?.pauseAsync()
            } else {
                song?.playAsync()
            }
        }, [game.isPaused])
    }

    useEffect(() => {
        if (!song) return;
        /** @ts-ignore */
        window.song = song
        const interval = setInterval(async function () {
            const dance = danceRef.current;
            const status = await song.getStatusAsync();
            if (!status.isLoaded) return;
            const lastStepTime = dance.steps.reduce((time, step) => Math.max(time, step.timestamp + step.duration), -Infinity)
            const endSongTime = status.durationMillis;
            const endTime = endSongTime ? endSongTime : lastStepTime;
            if ((status.positionMillis >= endTime && !hasFinishedRef.current) || (game.isIntroFinished && dance.anyPlayerDied())) {
                hasFinishedRef.current = true;
                fadeOut(song, 2000);
                onFinished?.(dance)
            }
            if (status.positionMillis >= (status.durationMillis ?? 0)) return;
            if (status.positionMillis === 0) return;
            const currentTimestamp = status.positionMillis;
            dance.update(dance => dance
                .setCurrentTimestamp(currentTimestamp)
            )
        }, FRAMES_PER_SECOND)
        return () => clearInterval(interval);
    }, [song])

    return dance;
}