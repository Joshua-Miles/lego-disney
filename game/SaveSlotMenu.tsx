import { Center, Text3D } from "@react-three/drei/native";
import { useGame } from "./GameContext";
import { Menu, Player1, Typography, useHudUnits, useModelLoader } from "shared";
import { TextureLoader } from "three";
import { useLoader } from "@react-three/fiber";

export function SaveSlotMenu() {
    const hud = useHudUnits();
    const game = useGame();
    const modelLoader = useModelLoader();

    const options = game.slots.map((slot, i) => ({
        id: i,
        label: `Save Slot ${i + 1}`
    }))

    if (options.length < 6) {
        options.push({
            id: game.slots.length,
            label: `New Save Slot`
        })
    }

    return (
        <>
            <Menu
                inputSource={Player1}
                position={[hud.w(0) + 2, -(hud.dh(16) * options.length / 2), 1]}
                options={options}
                onSelect={i => {
                    modelLoader.flagLongLoad();
                    game.selectSaveSlot(i)
                }}
                listItemHeight={hud.dh(16)}
                listItemWidth={4}
            />
            <TitleCard />
        </>
    )
}

function TitleCard() {
    const hud = useHudUnits();
    const [lego, ts] = useLoader(TextureLoader, [
        require('./IntroDisplay/lego.png').uri,
        require('./IntroDisplay/ts.png').uri
    ])

    // lego.flipY = false

    return (
        <group>
            <Center top position={[hud.w(63), hud.h(90), 0]}>
                <mesh position={[-.2, 0, 0]} rotation={[0, 0, 0]} >
                    <boxGeometry args={[2, 2, .1]} />
                    <meshStandardMaterial map={lego} />
                </mesh>
                <Typography variant="title" position={[ 1, -0.5, 0]}>
                    Taylor Swift
                </Typography>
            </Center>
        </group>

    )
}