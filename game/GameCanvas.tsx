import { Center, Hud, OrthographicCamera, PerspectiveCamera } from "@react-three/drei/native";
import { Canvas } from "@react-three/fiber/native";
import { useGame } from "./GameContext";
import { SaveSlotMenu } from "./SaveSlotMenu";
import { OverworldDisplay } from "./OverworldDisplay";
import { HudPrompt } from "./HudPrompt";
import { DanceDisplay } from "./DanceDisplay";
import { DanceHud } from "./DanceHud";
import { OverworldHud } from "./OverworldHud";
import { Player1, Player2, Typography, useHudUnits, useInputListeners, useModelLoader } from "shared";
import { PauseMenu } from "./PauseMenu";
import { EffectComposer, Outline } from "@react-three/postprocessing";
import { useRef } from "react";
import { CharacterSelector } from "./CharacterSelector";
import { IntroDisplay } from "./IntroDisplay";

export function GameCanvas() {
    const game = useGame();
    const modelLoader = useModelLoader();
    const canvasRef = useRef(null)

    useInputListeners(game.isSaveSlotSeleced, Player1, {
        onStart() {
            game.pause(1);
        },
        onCircle() {
            if (!game.isDanceActive) game.toggleCharacterSelector()
        }
    });

    useInputListeners(game.isSaveSlotSeleced && game.isPlayer2Connected, Player2, {
        onStart() {
            game.pause(2);
        },
        onCircle() {
            if (!game.isDanceActive) game.toggleCharacterSelector()
        }
    });

    return (
        <Canvas gl={{ localClippingEnabled: true }} style={{ backgroundColor: 'white' }} ref={canvasRef}>
            {!game.isSaveSlotSeleced
                && <IntroDisplay canvas={canvasRef.current as any} />
            }
            {game.isOverworldVisible
                && <OverworldDisplay />
            }
            {game.isDanceVisible
                && <DanceDisplay />
            }
            {game.isIntroFinished &&
                <Hud>
                    <OrthographicCamera
                        makeDefault
                        position={[0, 0, 10]}
                        zoom={100}
                    />
                    <ambientLight intensity={1} />
                    <directionalLight intensity={6} position={[5, 1, 5]} />;
                    {!game.isSaveSlotSeleced && !modelLoader.isLoading
                        && <SaveSlotMenu />
                    }
                    {game.isOverworldVisible && !game.isCharacterSelectorOpen
                        && <OverworldHud />
                    }
                    {game.isDanceVisible
                        && <DanceHud />
                    }
                    {game.isPaused
                        && <PauseMenu />
                    }
                    {game.isCharacterSelectorOpen
                        && <CharacterSelector />
                    }
                    {!game.isCharacterSelectorOpen &&
                        <HudPrompt />}
                    {modelLoader.isLoading && modelLoader.isLongLoad && <LoadingScrim />}

                </Hud>}
        </Canvas>
    );
}

function LoadingScrim() {
    const hud = useHudUnits();
    return (
        <>
            <mesh position={[0, 0, 2]}>
                <boxGeometry args={[hud.dw(100), hud.dh(100)]} />
                <meshStandardMaterial color="black" />
            </mesh>
            <Center position={[0, 0, 3]}>
                <Typography variant="hud" >
                    Loading...
                </Typography>
            </Center>
        </>
    )
}