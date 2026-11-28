import { useGame } from "game/GameContext";
import { useRef, useState } from "react";
import { Player1, useInputListeners, useModelLoader, useSoundtrackPlayer } from "shared";

import { castleModels, moanaModels, cocoModels, aladdinModels, frozenModels, encantoModels, beautyAndTheBeastModels } from "rooms";

const rooms = [
    castleModels,
    moanaModels,
    cocoModels,
    aladdinModels,
    frozenModels,
    encantoModels,
    beautyAndTheBeastModels
]

const buildAudio = require('./build.mp3');
const buildDone = require('./build-done.mp3');


const buildVideos: Record<string, any> = {
    Castle: require('./beauty and the beast.mp4'),
    Moana: require('./moana.mp4'),
    Coco: require('./beauty and the beast.mp4'),
    Aladdin: require('./beauty and the beast.mp4'),
    Frozen: require('./beauty and the beast.mp4'),
    Encanto: require('./encanto.mp4'),
    'Beauty and the Beast': require('./beauty and the beast.mp4')
}

export function BuildVideoPlayer() {
    const game = useGame();
    const hudPrompt = game.hudPrompt;
    const modelLoader = useModelLoader();
    const audioPlayer = useSoundtrackPlayer();

    const [isBuilding, setIsBuilding] = useState(false)

    const videoRef = useRef<HTMLVideoElement>(null);
    useInputListeners(hudPrompt?.type === 'build' && hudPrompt.price <= game.studs, Player1, {
        onSelectPressed() {
            if (hudPrompt?.type !== 'build' || !videoRef.current) return;
            setIsBuilding(true);
            if (!videoRef.current.src) {
                console.log(buildVideos[hudPrompt.room])
                videoRef.current.src = buildVideos[hudPrompt.room];
            }
            videoRef.current.play();
            audioPlayer.replace(buildAudio, 0, { loop: true })
            const room = rooms.find(room => room.name === hudPrompt.room)
            if (!room) return;            
            modelLoader.preload(room.display)
        },

        onSelectReleased() {
            videoRef.current?.pause();
            audioPlayer.pause(buildAudio, 0)
        }
    })

    function handleEnded() {
        setIsBuilding(false);
        audioPlayer.pause(buildAudio, 0)
        audioPlayer.replace(buildDone, 0)
        game.finishBuild();
        if (videoRef.current) videoRef.current.src = '';
    }

    if (hudPrompt?.type !== 'build') return null;

    return (
        <video ref={videoRef} style={{ position: 'fixed', height: '80vh', width: '100vw', visibility: isBuilding ? 'visible' : 'hidden' }} onEnded={handleEnded} >
            {/* <source src={buildVideos[hudPrompt.room]} type="video/mp4" /> */}
        </video>
    )
}
