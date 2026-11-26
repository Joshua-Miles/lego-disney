import { Center, Text3D } from "@react-three/drei"
import { Dance } from "./Dance/Dance"
import { Group, RepeatWrapping, TextureLoader } from "three"
import { ReactNode, useEffect, useMemo } from "react"
import { useHudUnits } from "./useHudUnits"
import { Player1, useInputListeners } from "./useInputListeners"
import { useGame } from "game/GameContext"
import { GroupProps, useLoader } from "@react-three/fiber"
import { Stud } from "./Stud"
import { Platform } from "react-native"
import { Materials } from "./Materials"
import { Typography } from "./Typography"
import { useSequence } from "./useSequence"
import { MinifigureAvatar } from "./Minifigure"
import { characters, charactersIndex } from "characters"

type DanceResultDisplayProps = {
    dance: Dance
}

const failureMessages = [
    'Well... NOW we have bad blood',
    '...Did an invisible string have you tied down?',
    'That dance is the reason for the tear drops on MY guitar...'
]

const successMessages = [
    'Long live that performance!',

]

export function DanceResultDisplay({ dance }: DanceResultDisplayProps) {
    const game = useGame();

    const hud = useHudUnits();

    const messages = dance.anyPlayerDied() ? failureMessages : successMessages;

    const message = useMemo(() => messages[Math.floor(Math.random() * messages.length)], []);

    const charactersDropped = game.selectedDance?.characterDrop ?? [];
    const charactersUnlockedByDance = dance.anyPlayerDied() ? [] : charactersDropped.filter(character => !game.isCharacterUnlocked(character))

    function onFinished() {
        game.finishSelectedDance(!dance.anyPlayerDied(), dance.totalScore())
    }

    const sequence = useSequence({ hasStarted: true, onFinished }, [
        ...charactersUnlockedByDance,
        'score'
    ])

    useInputListeners(!game.isPaused, Player1, {
        onSelect() {
            sequence.next()
        }
    })

    const dialogContent: Record<string, ReactNode> = {
        score: <ScoreDisplay dance={dance} />
    }

    for (let character of charactersUnlockedByDance) {
        dialogContent[character] = <CharacterUnlockedDisplay character={character} />
    }

    return (
        <>
            <Center bottom right position={[hud.w(10), hud.h(10), -1]} cacheKey={1}>
                <mesh>
                    <boxGeometry args={[hud.dw(80), hud.dh(80), 0.5]} />
                    <meshBasicMaterial color="#f5a9b5" transparent opacity={0.75} />
                </mesh>
            </Center>
            <Fade duration={1000}>
                <Center bottom position={[hud.w(50), hud.h(16), 3]} cacheKey={message}>
                    <Typography variant="dialog.supporting">
                        {message}
                    </Typography>
                </Center>
            </Fade>

            {sequence.select(dialogContent)}

            <Center top position={[hud.w(50), hud.h(83.5), 0]}>
                <Typography variant="dialog.button" blinky>
                    Press "X" to Continue
                </Typography>
            </Center>
        </>
    )
}

function ScoreDisplay({ dance }: DanceResultDisplayProps) {
    const game = useGame();
    const hud = useHudUnits();
    const player1 = dance.getPlayer(0);
    const player2 = dance.numberOfPlaysers > 1 ? dance.getPlayer(1) : null;

    return (
        <>
            <Center left position={[hud.w(50), hud.h(30), 3]} cacheKey={15}>
                <Typography variant="dialog.display">
                    {player1.displayScore}
                </Typography>
            </Center>
            <Center right position={[hud.w(51), hud.h(30), 3]} cacheKey={16}>
                <Typography variant="dialog.supporting">
                    Player 1 Score
                </Typography>
            </Center>

            {player2 &&
                <>
                    <Center left position={[hud.w(50), hud.h(40), 3]} cacheKey={15}>
                        <Typography variant="dialog.display">
                            + {player2.displayScore}
                        </Typography>
                    </Center>
                    <Center right position={[hud.w(51), hud.h(40), 3]} cacheKey={190}>
                        <Typography variant="dialog.supporting">
                            Player 2 Score
                        </Typography>
                    </Center>
                </>}

            {!player2 &&
                <>
                    <Center left position={[hud.w(50), hud.h(40), 3]} cacheKey={15}>
                        <Typography variant="dialog.display">
                            x2
                        </Typography>
                    </Center>
                    <Center right position={[hud.w(51), hud.h(40), 3]} cacheKey={15}>
                        <Typography variant="dialog.supporting">
                            Single-Player Bonus
                        </Typography>
                    </Center>
                </>}

            <Center position={[hud.w(50), hud.h(46), 0]}>
                <mesh>
                    <boxGeometry args={[hud.dw(30), 0.05, 2]} />
                    <meshBasicMaterial color="#145e60" />
                </mesh>
            </Center>

            <>
                <Center left position={[hud.w(50), hud.h(52), 3]} cacheKey={15}>
                    <Typography variant="dialog.display">
                        = {dance.totalScoreDisplay()}
                    </Typography>
                </Center>
                <Center right position={[hud.w(51), hud.h(52), 3]} cacheKey={15}>
                    <Typography variant="dialog.supporting">
                        Total
                    </Typography>
                </Center>
                <Center position={[hud.w(51), hud.h(65), 3]} cacheKey={15}>
                    <Typography variant="dialog.supporting">
                        High Score: {game.getHighScoreForSelectedDance().toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    </Typography>
                </Center>
            </>
        </>
    )
}

function CharacterUnlockedDisplay({ character: id }: { character: string }) {
    const hud = useHudUnits()
    const character = characters.find(character => character.id === id)
    if (!character) throw Error(`Could not find character ${character}`)
    return (
        <>
            <Center>
                <MinifigureAvatar
                    rotation={[0, Math.PI, 0]}
                    character={character.model}
                />
            </Center>
            <Center position={[0, hud.h(72), 0]} cacheKey={character.name}>
                <Typography variant="dialog.supporting">
                    {character.name} Unlocked
                </Typography>
            </Center>
        </>
    )
}

type StudDisplayProps = GroupProps & {
    value: number
    textColor: string
}

type FadeProps = {
    children: ReactNode
    duration: number;
}

function Fade({ children, duration }: FadeProps) {
    const group = useMemo(() => new Group(), []);

    useEffect(() => {
        fadeInGroup(group, duration)
    }, [])

    return <primitive object={group} >{children}</primitive>
}

function fadeInGroup(group: Group, duration: number) {
    const startTime = performance.now();

    function animateFade() {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(1, elapsed / duration);

        group.traverse(function (object) {
            /** @ts-ignore */
            if (object.isMesh && object.material) {
                // Ensure material is transparent
                /** @ts-ignore */
                if (!object.material.transparent) {
                    /** @ts-ignore */
                    object.material.transparent = true;
                }
                /** @ts-ignore */
                object.material.opacity = progress;
            }
        });

        if (progress < 1) {
            requestAnimationFrame(animateFade);
        }
    }

    animateFade();
}

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}
