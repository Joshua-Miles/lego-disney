import { Audio, AVPlaybackSource } from "expo-av";
import { useEffect, useState } from "react";

export function useSong(source: AVPlaybackSource) {
    const [song, setSong] = useState<Audio.Sound | null>(null);

    async function createSong() {
        const { sound: song } = await Audio.Sound.createAsync(source);
        setSong(song)
    }

    useEffect(() => {
        createSong();
    }, [])

    return song;
}