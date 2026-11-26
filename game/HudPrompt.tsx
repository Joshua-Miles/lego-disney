import { Center } from "@react-three/drei";
import { useGame } from "./GameContext";
import { Typography, useHudUnits } from "shared";
import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { Platform } from "react-native";
import { Stud } from "shared/Stud";

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}

export function HudPrompt() {
    const game = useGame();
    const hud = useHudUnits();
    const [texture] = useLoader(TextureLoader, [
        asset(require('assets/gold-glitter.jpg'))
    ])

    if (!game.hudPrompt) {
        return null;
    }

    if (game.hudPrompt.type === 'song') {
        return (
            <>
                <Center position={[0, hud.h(90), 0]} cacheKey={game.hudPrompt.routine.title}>
                    <Typography variant="hud">
                        {game.hudPrompt.routine.title}
                    </Typography>
                </Center>
                <Center position={[0, hud.h(96), 0]}>
                    <Typography variant="hud.subtext" blinky>
                        Press "X" to Begin
                    </Typography>
                </Center>
            </>
        )
    }

    if (game.hudPrompt.type === 'teleport') {
        return (
            <>
                <Center position={[0, hud.h(90), 0]} cacheKey={game.hudPrompt.label}>
                    <Typography variant="hud">
                        {game.hudPrompt.label}
                    </Typography>
                </Center>
            </>
        )
    }

    if (game.hudPrompt.type === 'build') {
        return (
            <>
                <Center position={[0, hud.h(90), 0]} cacheKey={game.hudPrompt.room}>
                    <Typography variant="hud">
                        {game.hudPrompt.room}
                    </Typography>
                </Center>
                <Center position={[0, hud.h(96), 0]} cacheKey={`${game.hudPrompt.price}`}>
                    <Stud type="gold" position={[-0.3, .1, 0]} />
                    <Typography variant="hud.subtext">
                        {formatMoney(game.hudPrompt.price)} | Hold "X" to Build
                    </Typography>
                </Center>
            </>
        )
    }

    return null;
}

function formatMoney(money: number) {
    return Math.round(money).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}