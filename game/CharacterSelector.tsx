import { MinifigureAvatar, Player1, Player2, Typography, useHudUnits, useInputListeners } from "shared"
import { useGame } from "./GameContext";
import { characters } from "characters";
import { useState } from "react";
import { GroupProps, MeshProps, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { Platform } from "react-native";
import { Center } from "@react-three/drei";

export function CharacterSelector() {
    const game = useGame();
    const hud = useHudUnits();

    const [player1Index, setPlayer1Index] = useState(characters.findIndex(character => character.id === game.player1Character))
    const [player2Index, setPlayer2Index] = useState(characters.findIndex(character => character.id === game.player2Character))

    const player1 = characters[player1Index];
    const player2 = characters[player2Index];

    function saveCharacters() {
        const player1 = game.isCharacterUnlocked(characters[player1Index].id) ? characters[player1Index].id : game.player1Character;
        const player2 = game.isCharacterUnlocked(characters[player2Index].id) ? characters[player2Index].id : game.player2Character;
        game.setCharacters(player1, player2);
    }

    useInputListeners(true, Player1, {
        onLeft() {
            if (player1Index > 0) setPlayer1Index(player1Index - 1)
        },
        onRight() {
            if (player1Index < characters.length - 1) setPlayer1Index(player1Index + 1)
        },
        onUp() {
            if (player1Index - ROW_LENGTH >= 0) setPlayer1Index(player1Index - ROW_LENGTH)
        },
        onDown() {
            if (player1Index + ROW_LENGTH < characters.length) setPlayer1Index(player1Index + ROW_LENGTH)
        },
        onCircle: saveCharacters

    })

    useInputListeners(game.isPlayer2Connected, Player2, {
        onLeft() {
            if (player2Index > 0) setPlayer2Index(player2Index - 1)
        },
        onRight() {
            if (player2Index < characters.length - 1) setPlayer2Index(player2Index + 1)
        },
        onUp() {
            if (player2Index - ROW_LENGTH >= 0) setPlayer2Index(player2Index - ROW_LENGTH)
        },
        onDown() {
            if (player2Index + ROW_LENGTH < characters.length - 1) setPlayer2Index(player2Index + ROW_LENGTH)
        },
        onCircle: saveCharacters
    })

    const ROW_LENGTH = 6;

    const characterSlots = characters.map((character, i) => ({
        id: character.id,
        model: character.model,
        y: Math.floor(i / ROW_LENGTH),
        x: i % ROW_LENGTH,
        ringColor: i === player1Index ? 'blue'
            : i === player2Index && game.isPlayer2Connected ? 'green'
                : 'black'
    }))

    return (
        <>
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[hud.dw(100), hud.dh(100)]} />
                <meshStandardMaterial color="white" opacity={0.5} transparent={true} />
            </mesh>
            <Center>
                {characterSlots.map((character, i) => {
                    const Component = game.isCharacterUnlocked(character.id) ? MinifigureAvatar : LockedMinifigureAvatar
                    return <Component
                        scale={0.5}
                        rotation={[0, Math.PI, 0]}
                        character={character.model}
                        ringColor={character.ringColor}
                        position={[
                            character.x * 14 * .11 + 2,
                            -character.y * 14 * .11 - 4,
                            0
                        ]}
                    />
                })}
            </Center>
            <Typography variant="hud.subtext" position={[hud.w(15), hud.h(95), 0]}>
                {game.isCharacterUnlocked(player1.id) ? player1.name : 'Locked'}
            </Typography>
            {game.isPlayer2Connected && <Typography variant="hud.subtext" position={[hud.w(75), hud.h(95), 0]}>
                {game.isCharacterUnlocked(player2.id) ? player2.name : 'Locked'}
            </Typography>}
        </>
    )
}

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}

function LockedMinifigureAvatar({ ringColor, ...props }: GroupProps & { ringColor: string }) {
    const [lock] = useLoader(TextureLoader, [
        asset(require('assets/lock.png')),
    ])
    return (
        <group {...props}>
            <mesh rotation={[0, Math.PI / 2, 0]} position={[0, 3.25, 0]}>
                <boxGeometry args={[
                    2, 2, 2
                ]} />
                <meshBasicMaterial attach="material-0" map={lock} transparent />
            </mesh>
            <mesh position={[0, 3.2, -1]} rotation={[Math.PI, 0, 0]}>
                <ringGeometry args={[1.3, 1.5, 40]} />
                <meshBasicMaterial color={ringColor} />
            </mesh>
            <mesh position={[0, 3.2, -1]} rotation={[Math.PI, 0, 0]}>
                <circleGeometry args={[1.3, 40]} />
                <meshBasicMaterial color={"black"} />
            </mesh>
        </group>
    )
}