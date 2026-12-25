import { InputProvider, ModelLoaderProvider, BuildVideoPlayer, SoundtrackProvider } from "shared";
import { GameCanvas } from "./GameCanvas";
import { GameProvider } from "./GameContext";
import { aladdinModels, beautyAndTheBeastModels, castleModels, cocoModels, encantoModels, frozenModels, moanaModels } from "rooms";

const models = [
    beautyAndTheBeastModels.display,
    beautyAndTheBeastModels.ghost,
    cocoModels.display,
    cocoModels.ghost,
    aladdinModels.display,
    aladdinModels.ghost,
    moanaModels.display,
    moanaModels.ghost,
    encantoModels.display,
    encantoModels.ghost,
    castleModels.display,
    castleModels.ghost,
    frozenModels.display,
    frozenModels.ghost,
]

export function GameDisplay() {
    return (
        <InputProvider>
            <SoundtrackProvider>
                <GameProvider>
                    <ModelLoaderProvider preload={models}>
                        <GameCanvas />
                    </ModelLoaderProvider>
                    <BuildVideoPlayer />
                </GameProvider>
            </SoundtrackProvider>
        </InputProvider>
    )
}
