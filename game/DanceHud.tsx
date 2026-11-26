import { useGame } from "./GameContext";
import { HealthDisplay, InputListeners, MinifigureAvatar, Player1, Player2, SinglePlayerDanceHud, Typography, useDance, useHudUnits, useInputListeners, useSong, useSteps } from "shared";
import { useEffect, useState } from "react";
import { Center } from "@react-three/drei";
import { charactersIndex } from "characters";
import { Stud } from "shared/Stud";
import { Dance, PlayerDance } from "shared/Dance/Dance";
import { DanceResultDisplay } from "shared/DanceResultDisplay";

export function DanceHud() {
    const game = useGame();
    const hud = useHudUnits();
    const [result, setResult] = useState<Dance | null>(null)

    const routine = game.selectedDanceRoutine;

    if (!routine) throw Error('Cannot Render DanceDisplay when no routine is selected')

    function handleFinished(dance: Dance) {
        setResult(dance)
    }

    const steps = useSteps(routine.smFile, routine.chartName)
    const song = useSong(routine.song);
    const dance = useDance(song, steps, game.isPlayer2Connected ? 2 : 1, handleFinished);

    useEffect(() => {
        if (song) song?.playAsync();
    }, [song])

    const player1 = dance.getPlayer(0);
    const player2 = game.isPlayer2Connected ? dance.getPlayer(1) : null;

    const getListeners = (player: PlayerDance): InputListeners => ({
        onUpPressed: () => player.update(player => player.handleInputPress('up')),
        onUpReleased: () => player.update(player => player.handleInputRelease('up')),
        onDownPressed: () => player.update(player => player.handleInputPress('down')),
        onDownReleased: () => player.update(player => player.handleInputRelease('down')),
        onLeftPressed: () => player.update(player => player.handleInputPress('left')),
        onLeftReleased: () => player.update(player => player.handleInputRelease('left')),
        onRightPressed: () => player.update(player => player.handleInputPress('right')),
        onRightReleased: () => player.update(player => player.handleInputRelease('right')),
    })

    useInputListeners(game.isDanceActive, Player1, getListeners(player1));
    useInputListeners(game.isDanceActive, Player2, player2 ? getListeners(player2) : {})

    if (result) return <DanceResultDisplay dance={dance} />

    return (
        <>
            <Center bottom right cacheKey={player1.displayScore}
                position={[hud.w(1.5), hud.h(1), 1]}
            >
                <MinifigureAvatar
                    character={charactersIndex[game.player1Character]}
                    scale={.325}
                    rotation={[0, Math.PI, 0]}
                    position={[0, -1.2, 0]}
                />
                <Stud type="gold" position={[.8, 0, 0]} />
                <Typography variant="hud" position={[1.1, -.13, 0]}>
                    {player1.displayScore}
                </Typography>
                <HealthDisplay health={player1.health} scale={0.4} position={[.85, -0.4, 0]} />
            </Center>
            <SinglePlayerDanceHud
                dance={player1}
                scale={hud.width / 20}
                rotation={[0, 0.2, 0]}
                position={[hud.w(8), hud.h(20), 0]}
            />

            {player2 &&
                <>
                    <Center bottom left position={[hud.w(98.5), hud.h(1), 0]}>
                        <group>
                            <Center top left position={[3, -.7, 0]}>
                                <MinifigureAvatar
                                    character={charactersIndex[game.player2Character]}
                                    ringColor="green"
                                    scale={.325}
                                    rotation={[0, Math.PI, 0]}
                                />
                            </Center>
                            <Stud type="gold" position={[1.77, .03, 0]} />
                            <Center top left cacheKey={player2.displayScore} position={[1.45, -.13, 0]}>
                                <Typography variant="hud">
                                    {player2.displayScore}
                                </Typography>
                            </Center>
                            <Center top left position={[2, -0.6, 0]} cacheKey={player2.health}>
                                <HealthDisplay health={player2.health} scale={0.4} position={[.85, -0.4, 0]} />
                            </Center>
                        </group>
                    </Center>
                    <SinglePlayerDanceHud
                        dance={player2}
                        scale={hud.width / 20}
                        rotation={[0, 0.2, 0]}
                        position={[hud.w(65), hud.h(20), 0]}
                    />
                </>
            }
        </>
    )
}